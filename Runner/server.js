// Code runner: compiles and runs student code, like a small Judge0.
// Only the API talks to it, over a private Docker network; it is never exposed to browsers.
//
//   GET  /health     -> { status: 'ok' }
//   GET  /languages  -> { languages: [{ id, name }] }
//   POST /run        -> see README.md

const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const languages = require('./languages');
const { runProcess, statusOf, killUser } = require('./sandbox');

const PORT = Number(process.env.PORT || 2358);
const WORK_ROOT = process.env.RUNNER_WORK_DIR || '/tmp/runs';
const SLOTS = Number(process.env.RUNNER_SLOTS || 4); // programs that may run at once
const FIRST_UID = 2000; // slot n runs as user 2000 + n (created in the Dockerfile)
const MAX_QUEUE = 32;

const MAX_BODY_BYTES = 512 * 1024;
const MAX_SOURCE_CHARS = 64 * 1024;
const MAX_INPUTS = 20;
const MAX_INPUT_CHARS = 64 * 1024;
const DEFAULT_TIME_LIMIT_MS = 2000;
const MAX_TIME_LIMIT_MS = 10000;
const MEMORY_LIMIT_MB = 256;
const COMPILE_TIME_LIMIT_MS = 15000;
const MAX_COMPILE_OUTPUT = 16 * 1024;

// ---- Slots: each running program gets its own Linux user, so runs can't see each other.

const freeSlots = Array.from({ length: SLOTS }, (_, i) => i);
const waiting = [];

function takeSlot() {
    if (freeSlots.length) return Promise.resolve(freeSlots.pop());
    if (waiting.length >= MAX_QUEUE) return Promise.resolve(null);
    return new Promise((resolve) => waiting.push(resolve));
}

function giveBack(slot) {
    const next = waiting.shift();
    if (next) next(slot);
    else freeSlots.push(slot);
}

// ---- Running a request.

class BadRequest extends Error {}

function readRequest(body) {
    if (!body || typeof body !== 'object') throw new BadRequest('Send a JSON object.');
    const { language, source } = body;
    if (!Object.hasOwn(languages, language)) {
        throw new BadRequest(`Unknown language. Use one of: ${Object.keys(languages).join(', ')}.`);
    }
    if (typeof source !== 'string' || !source.trim()) throw new BadRequest('source must be non-empty text.');
    if (source.length > MAX_SOURCE_CHARS) throw new BadRequest(`source can be at most ${MAX_SOURCE_CHARS} characters.`);

    const inputs = body.inputs === undefined ? [''] : body.inputs;
    if (!Array.isArray(inputs) || inputs.length < 1 || inputs.length > MAX_INPUTS) {
        throw new BadRequest(`inputs must be a list of 1 to ${MAX_INPUTS} strings.`);
    }
    if (inputs.some((input) => typeof input !== 'string' || input.length > MAX_INPUT_CHARS)) {
        throw new BadRequest(`Each input must be text of at most ${MAX_INPUT_CHARS} characters.`);
    }

    const timeLimitMs = body.timeLimitMs === undefined ? DEFAULT_TIME_LIMIT_MS : body.timeLimitMs;
    if (!Number.isInteger(timeLimitMs) || timeLimitMs < 100 || timeLimitMs > MAX_TIME_LIMIT_MS) {
        throw new BadRequest(`timeLimitMs must be a whole number from 100 to ${MAX_TIME_LIMIT_MS}.`);
    }

    return { language, source, inputs, timeLimitMs };
}

async function execute({ language, source, inputs, timeLimitMs }, slot) {
    const lang = languages[language];
    const uid = FIRST_UID + slot;
    const dir = path.join(WORK_ROOT, crypto.randomUUID());

    await fs.mkdir(dir, { mode: 0o700 });
    try {
        await fs.writeFile(path.join(dir, lang.file), source, { mode: 0o600 });
        await fs.chown(path.join(dir, lang.file), uid, uid);
        await fs.chown(dir, uid, uid);

        const compile = { status: 'ok', output: '' };
        if (lang.compile) {
            const result = await runProcess({
                uid,
                cwd: dir,
                argv: lang.compile,
                wallMs: COMPILE_TIME_LIMIT_MS,
                cpuSeconds: Math.ceil(COMPILE_TIME_LIMIT_MS / 1000),
                memoryMb: 1024,
                limitAddressSpace: lang.limitAddressSpace,
            });
            compile.output = `${result.stdout}${result.stderr}`.slice(0, MAX_COMPILE_OUTPUT);
            if (statusOf(result) !== 'ok') {
                compile.status = 'compile_error';
                if (result.timedOut) compile.output += '\nCompiling took too long.';
                return { language, compile, results: [] };
            }
        }

        const results = [];
        for (const input of inputs) {
            const result = await runProcess({
                uid,
                cwd: dir,
                argv: lang.run,
                stdin: input,
                wallMs: timeLimitMs + 1000, // a little room for program start-up
                cpuSeconds: Math.ceil(timeLimitMs / 1000),
                memoryMb: MEMORY_LIMIT_MB,
                limitAddressSpace: lang.limitAddressSpace,
            });
            results.push({
                status: statusOf(result),
                stdout: result.stdout,
                stderr: result.stderr,
                exitCode: result.exitCode,
                timeMs: result.timeMs,
            });
        }
        return { language, compile, results };
    } finally {
        killUser(uid);
        await fs.rm(dir, { recursive: true, force: true });
    }
}

// ---- HTTP.

function send(res, status, body) {
    const text = JSON.stringify(body);
    res.writeHead(status, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(text) });
    res.end(text);
}

function readJson(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        let size = 0;
        req.on('data', (chunk) => {
            size += chunk.length;
            if (size > MAX_BODY_BYTES) {
                reject(new BadRequest('Request is too large.'));
                req.destroy();
                return;
            }
            chunks.push(chunk);
        });
        req.on('end', () => {
            try {
                resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
            } catch {
                reject(new BadRequest('Invalid JSON.'));
            }
        });
        req.on('error', reject);
    });
}

const server = http.createServer(async (req, res) => {
    try {
        if (req.method === 'GET' && req.url === '/health') return send(res, 200, { status: 'ok' });
        if (req.method === 'GET' && req.url === '/languages') {
            return send(res, 200, {
                languages: Object.entries(languages).map(([id, lang]) => ({ id, name: lang.name })),
            });
        }
        if (req.method !== 'POST' || req.url !== '/run') return send(res, 404, { error: 'Not found.' });

        const request = readRequest(await readJson(req));
        const slot = await takeSlot();
        if (slot === null) return send(res, 503, { error: 'The runner is busy. Try again in a moment.' });
        try {
            return send(res, 200, await execute(request, slot));
        } finally {
            giveBack(slot);
        }
    } catch (error) {
        if (error instanceof BadRequest) return send(res, 400, { error: error.message });
        console.error('Run failed:', error);
        return send(res, 500, { error: 'The runner failed. Try again.' });
    }
});

fs.mkdir(WORK_ROOT, { recursive: true, mode: 0o711 }).then(() => {
    server.listen(PORT, '0.0.0.0', () => console.log(`Code runner listening on port ${PORT} with ${SLOTS} slots`));
});

const shutdown = () => server.close(() => process.exit(0));
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
