const runner = require('../services/runnerService');

const MAX_SOURCE_CHARS = 64 * 1024;
const MAX_STDIN_CHARS = 64 * 1024;

// One run at a time per user, so a single account can't fill up the runner.
const runningUsers = new Set();

async function languages(req, res) {
    try {
        res.json({ languages: await runner.listLanguages() });
    } catch (error) {
        if (!(error instanceof runner.RunnerError)) throw error;
        res.status(error.status).json({ error: error.message });
    }
}

// POST /api/run  { language, source, stdin? }  ->  { compile, result }
// Used by the Run button: runs the code once with the given input. Nothing is saved.
async function runCode(req, res) {
    const { language, source, stdin = '' } = req.body || {};
    if (typeof language !== 'string' || typeof source !== 'string' || !source.trim()) {
        return res.status(400).json({ error: 'Choose a language and enter some code.' });
    }
    if (source.length > MAX_SOURCE_CHARS || typeof stdin !== 'string' || stdin.length > MAX_STDIN_CHARS) {
        return res.status(400).json({ error: 'Code and input can each be at most 64 KB.' });
    }

    const userId = String(req.user.id);
    if (runningUsers.has(userId)) {
        return res.status(429).json({ error: 'Your previous run is still going. Wait for it to finish.' });
    }

    runningUsers.add(userId);
    try {
        const { compile, results } = await runner.run({ language, source, inputs: [stdin] });
        res.json({ compile, result: results[0] ?? null });
    } catch (error) {
        if (!(error instanceof runner.RunnerError)) throw error;
        res.status(error.status).json({ error: error.message });
    } finally {
        runningUsers.delete(userId);
    }
}

module.exports = { languages, runCode };
