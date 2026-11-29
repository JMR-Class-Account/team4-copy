// Talks to the code runner container (see Runner/README.md).
// Problems and course exercises will use run() too: pass every test input in `inputs`
// and compare each result's stdout with the expected output.

const RUNNER_URL = process.env.RUNNER_URL || 'http://localhost:2358';
const REQUEST_TIMEOUT_MS = 120000; // a full set of tests can take a while

class RunnerError extends Error {
    constructor(message, status) {
        super(message);
        this.status = status; // HTTP status to send back to the browser
    }
}

async function call(path, options = {}) {
    let response;
    try {
        response = await fetch(`${RUNNER_URL}${path}`, { ...options, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
    } catch (error) {
        console.error('Code runner is unreachable:', error.message);
        throw new RunnerError('The code runner is not available right now.', 503);
    }

    const body = await response.json().catch(() => ({}));
    if (response.ok) return body;
    if (response.status === 400) throw new RunnerError(body.error || 'The code could not be run.', 400);
    if (response.status === 503) throw new RunnerError(body.error || 'The code runner is busy.', 503);
    console.error('Code runner failed:', response.status, body);
    throw new RunnerError('The code runner failed. Try again.', 502);
}

/**
 * Compiles (if needed) and runs `source` once per input.
 * @param {{language: string, source: string, inputs?: string[], timeLimitMs?: number}} request
 * @returns {Promise<{language: string, compile: {status: string, output: string},
 *   results: {status: string, stdout: string, stderr: string, exitCode: number|null, timeMs: number}[]}>}
 */
function run(request) {
    return call('/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
    });
}

async function listLanguages() {
    const { languages } = await call('/languages');
    return languages;
}

module.exports = { run, listLanguages, RunnerError };
