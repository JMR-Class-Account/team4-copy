const testCases = require('../models/testCasesModel');
const submissions = require('../models/submissionsModel');
const grading = require('../services/gradingService');
const runner = require('../services/runnerService');
const limiter = require('../services/runLimiter');

const MAX_SOURCE_CHARS = 64 * 1024;
const MAX_ERROR_OUTPUT = 4096;

function readCode(body) {
    const { language, source } = body || {};
    if (typeof language !== 'string' || typeof source !== 'string' || !source.trim()) return null;
    if (source.length > MAX_SOURCE_CHARS) return null;
    return { language, source };
}

// Shared steps for Run samples and Submit: check the input, load the problem and its tests,
// and make sure the user has no other run going. Sends the error response itself and returns
// null if something is wrong.
async function prepare(req, res, { samplesOnly }) {
    const code = readCode(req.body);
    if (!code) {
        res.status(400).json({ error: 'Choose a language and enter some code (at most 64 KB).' });
        return null;
    }
    const problem = await testCases.findProblemLimits(req.params.problemId);
    if (!problem) {
        res.status(404).json({ error: 'Problem not found.' });
        return null;
    }
    if (problem.language && problem.language !== code.language) {
        res.status(400).json({ error: `This problem is in the ${problem.language} section, so it only accepts ${problem.language} code.` });
        return null;
    }
    const tests = await testCases.list(problem.id, { samplesOnly });
    if (tests.length === 0) {
        res.status(409).json({ error: samplesOnly ? 'This problem has no sample tests yet.' : 'This problem has no tests yet.' });
        return null;
    }
    if (!limiter.tryStart(req.user.id)) {
        res.status(429).json({ error: limiter.BUSY_MESSAGE });
        return null;
    }
    return { ...code, problem, tests };
}

function sendRunnerError(res, error) {
    if (!(error instanceof runner.RunnerError)) throw error;
    res.status(error.status).json({ error: error.message });
}

// POST /api/problems/:problemId/run  { language, source }
// The "Run" button on a problem: runs the sample tests only and shows everything. Nothing is saved.
async function runSamples(req, res) {
    const job = await prepare(req, res, { samplesOnly: true });
    if (!job) return;
    try {
        const result = await grading.grade({ ...job, timeLimitMs: job.problem.time_limit_ms });
        res.json({
            status: result.status,
            tests_passed: result.passed,
            tests_total: result.total,
            compile_output: result.compileOutput,
            tests: result.tests.map((test, i) => ({
                input: job.tests[i].input,
                expected_output: job.tests[i].expected_output,
                stdout: test.stdout,
                stderr: test.stderr,
                verdict: test.verdict,
                time_ms: test.timeMs,
            })),
        });
    } catch (error) {
        sendRunnerError(res, error);
    } finally {
        limiter.finish(req.user.id);
    }
}

// POST /api/problems/:problemId/submissions  { language, source }
// The "Submit" button: runs every test, saves the result, and returns it. Hidden tests only
// show their verdict and time, so their input and expected output stay secret.
async function submit(req, res) {
    const job = await prepare(req, res, { samplesOnly: false });
    if (!job) return;
    try {
        const result = await grading.grade({ ...job, timeLimitMs: job.problem.time_limit_ms });

        // Saved error text: compiler messages, or the first failing *sample* test's error output.
        // A hidden test's output is never saved, since a program could print its secret input there.
        const failedSample = result.tests.findIndex((test, i) => test.verdict !== 'accepted' && job.tests[i].is_sample);
        const errorOutput = result.status === 'compile_error'
            ? result.compileOutput
            : failedSample >= 0 ? result.tests[failedSample].stderr : null;

        const submission = await submissions.create({
            userId: req.user.id,
            problemId: job.problem.id,
            language: job.language,
            source: job.source,
            status: result.status,
            testsPassed: result.passed,
            testsTotal: result.total,
            timeMs: result.timeMs,
            errorOutput: errorOutput ? errorOutput.slice(0, MAX_ERROR_OUTPUT) : null,
        });

        res.status(201).json({
            submission,
            compile_output: result.compileOutput,
            tests: result.tests.map((test, i) => {
                const { position, is_sample: isSample, input, expected_output: expected } = job.tests[i];
                const shared = { position, is_sample: isSample, verdict: test.verdict, time_ms: test.timeMs };
                return isSample ? { ...shared, input, expected_output: expected, stdout: test.stdout, stderr: test.stderr } : shared;
            }),
        });
    } catch (error) {
        sendRunnerError(res, error);
    } finally {
        limiter.finish(req.user.id);
    }
}

// GET /api/problems/:problemId/submissions/me
async function listMine(req, res) {
    res.json({ submissions: await submissions.listForUser(req.user.id, req.params.problemId) });
}

// GET /api/submissions/:submissionId  (the owner or an admin; includes the code)
async function get(req, res) {
    const submission = await submissions.find(req.params.submissionId);
    const allowed = submission && (String(submission.user_id) === String(req.user.id) || req.user.role === 'admin');
    if (!allowed) return res.status(404).json({ error: 'Submission not found.' });
    const { user_id: userId, ...rest } = submission;
    res.json({ submission: rest });
}

module.exports = { runSamples, submit, listMine, get };
