// Grades code against a problem's test cases using the code runner.

const runner = require('./runnerService');

const MAX_TESTS_PER_RUN = 20; // the runner takes at most 20 inputs per request
const MAX_ERROR_OUTPUT = 4096;

// Output is compared line by line, ignoring Windows line endings, spaces at the end of a
// line, and blank lines at the end, so "5\n" and "5" and "5 \r\n" all count as the same.
function normalize(text) {
    return text
        .replace(/\r\n?/g, '\n')
        .split('\n')
        .map((line) => line.trimEnd())
        .join('\n')
        .replace(/\n+$/, '');
}

// Runner statuses -> submission statuses (see `submissions.status`).
function verdictFor(result, expectedOutput) {
    if (result.status === 'ok') {
        return normalize(result.stdout) === normalize(expectedOutput) ? 'accepted' : 'wrong_answer';
    }
    if (result.status === 'output_limit_exceeded') return 'runtime_error';
    return result.status; // time_limit_exceeded, memory_limit_exceeded, runtime_error
}

/**
 * Runs `source` on every test and decides the overall status: `accepted` only if every
 * test passes, otherwise the verdict of the first test that failed.
 *
 * @param {{language: string, source: string, tests: {input: string, expected_output: string}[], timeLimitMs: number}} job
 * @returns {Promise<{status: string, passed: number, total: number, timeMs: number|null,
 *   compileOutput: string, tests: {verdict: string, stdout: string, stderr: string, timeMs: number}[]}>}
 */
async function grade({ language, source, tests, timeLimitMs }) {
    const results = [];
    let compileOutput = '';

    // Problems with more than 20 tests are run in batches (each batch compiles again).
    for (let start = 0; start < tests.length; start += MAX_TESTS_PER_RUN) {
        const batch = tests.slice(start, start + MAX_TESTS_PER_RUN);
        const { compile, results: batchResults } = await runner.run({
            language,
            source,
            inputs: batch.map((test) => test.input),
            timeLimitMs,
        });
        compileOutput = compile.output;
        if (compile.status === 'compile_error') {
            return { status: 'compile_error', passed: 0, total: tests.length, timeMs: null, compileOutput, tests: [] };
        }
        results.push(...batchResults);
    }

    const graded = results.map((result, i) => ({
        verdict: verdictFor(result, tests[i].expected_output),
        stdout: result.stdout,
        stderr: result.stderr.slice(0, MAX_ERROR_OUTPUT),
        timeMs: result.timeMs,
    }));
    const firstFailure = graded.find((test) => test.verdict !== 'accepted');

    return {
        status: firstFailure ? firstFailure.verdict : 'accepted',
        passed: graded.filter((test) => test.verdict === 'accepted').length,
        total: tests.length,
        timeMs: Math.max(...graded.map((test) => test.timeMs)),
        compileOutput,
        tests: graded,
    };
}

module.exports = { grade, normalize };
