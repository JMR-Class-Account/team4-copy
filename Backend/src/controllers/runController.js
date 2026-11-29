const runner = require('../services/runnerService');
const limiter = require('../services/runLimiter');

const MAX_SOURCE_CHARS = 64 * 1024;
const MAX_STDIN_CHARS = 64 * 1024;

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

    if (!limiter.tryStart(req.user.id)) return res.status(429).json({ error: limiter.BUSY_MESSAGE });
    try {
        const { compile, results } = await runner.run({ language, source, inputs: [stdin] });
        res.json({ compile, result: results[0] ?? null });
    } catch (error) {
        if (!(error instanceof runner.RunnerError)) throw error;
        res.status(error.status).json({ error: error.message });
    } finally {
        limiter.finish(req.user.id);
    }
}

module.exports = { languages, runCode };
