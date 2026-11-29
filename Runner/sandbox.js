// Runs one program as an unprivileged user, with limits on CPU time, wall time,
// memory, number of processes, file size and output size.

const { spawn, spawnSync } = require('node:child_process');

const MAX_OUTPUT_BYTES = 64 * 1024;

// Bash sets the limits, then replaces itself with the program, so the program
// inherits them and can't raise them again (soft and hard limits are both set).
function limitScript({ cpuSeconds, memoryMb, limitAddressSpace, maxProcesses }) {
    // CPU time: at the soft limit the kernel sends SIGXCPU (reported as "too slow"); one second
    // later the hard limit sends SIGKILL in case the program ignores it.
    // (Soft first: the soft limit may never be above the hard one.)
    const cpu = `ulimit -S -t ${cpuSeconds} && ulimit -H -t ${cpuSeconds + 1}`;
    const limits = [
        '-f 10240', // largest file the program may write: 10 MB
        `-u ${maxProcesses}`, // processes and threads for this user (stops fork bombs)
        '-c 0', // no core dumps
        '-s 65536', // 64 MB stack, enough for deep recursion
    ];
    if (limitAddressSpace) limits.push(`-v ${memoryMb * 1024}`);
    return `${cpu} && ulimit -SH ${limits.join(' ')} && exec "$@"`;
}

function killUser(uid) {
    // Kill anything this user still has running, including processes that left the group.
    spawnSync('pkill', ['-KILL', '-u', String(uid)]);
}

/**
 * @returns {Promise<{exitCode: number|null, signal: string|null, stdout: string, stderr: string,
 *   timeMs: number, timedOut: boolean, outputExceeded: boolean}>}
 */
function runProcess({ uid, cwd, argv, stdin = '', wallMs, cpuSeconds, memoryMb, limitAddressSpace, maxProcesses = 64 }) {
    return new Promise((resolve) => {
        const started = process.hrtime.bigint();
        const script = limitScript({ cpuSeconds, memoryMb, limitAddressSpace, maxProcesses });
        const child = spawn('bash', ['-c', script, 'bash', ...argv], {
            cwd,
            uid,
            gid: uid,
            detached: true, // own process group, so the whole group can be killed at once
            env: {
                PATH: '/usr/local/bin:/usr/bin:/bin',
                HOME: cwd,
                TMPDIR: cwd,
                LANG: 'C.UTF-8',
            },
            stdio: ['pipe', 'pipe', 'pipe'],
        });

        const out = { stdout: [], stderr: [], size: 0 };
        let timedOut = false;
        let outputExceeded = false;
        let finished = false;

        const killGroup = () => {
            try {
                process.kill(-child.pid, 'SIGKILL');
            } catch {
                // Already gone.
            }
        };

        const timer = setTimeout(() => {
            timedOut = true;
            killGroup();
        }, wallMs);

        const collect = (stream) => (chunk) => {
            if (outputExceeded) return;
            out.size += chunk.length;
            if (out.size > MAX_OUTPUT_BYTES * 2) {
                outputExceeded = true;
                killGroup();
                return;
            }
            out[stream].push(chunk);
        };
        child.stdout.on('data', collect('stdout'));
        child.stderr.on('data', collect('stderr'));

        // The program may exit without reading its input; ignore the broken pipe.
        child.stdin.on('error', () => {});
        child.stdin.end(stdin);

        const finish = (exitCode, signal) => {
            if (finished) return;
            finished = true;
            clearTimeout(timer);
            killUser(uid);
            const trim = (chunks) => {
                const text = Buffer.concat(chunks).toString('utf8');
                return text.length > MAX_OUTPUT_BYTES ? `${text.slice(0, MAX_OUTPUT_BYTES)}\n[output cut off]` : text;
            };
            resolve({
                exitCode,
                signal,
                stdout: trim(out.stdout),
                stderr: trim(out.stderr),
                timeMs: Number((process.hrtime.bigint() - started) / 1_000_000n),
                timedOut,
                outputExceeded,
            });
        };

        child.on('close', finish);
        child.on('error', (error) => {
            out.stderr.push(Buffer.from(`Runner could not start the program: ${error.message}`));
            finish(null, null);
        });
    });
}

const MEMORY_ERRORS = [
    /MemoryError/, // Python
    /java\.lang\.OutOfMemoryError/, // Java
    /JavaScript heap out of memory/, // Node.js
    /std::bad_alloc/, // C++
];

// Turns a finished run into one status word, using the same names as `submissions.status`.
function statusOf(result) {
    const clean = result.exitCode === 0 && !result.signal && !result.timedOut;
    if (result.outputExceeded || result.signal === 'SIGXFSZ') return 'output_limit_exceeded';
    // Checked before time: a program near its memory limit often slows down (garbage
    // collection) and gets stopped by the timer just after reporting it ran out of memory.
    if (!clean && MEMORY_ERRORS.some((pattern) => pattern.test(result.stderr))) return 'memory_limit_exceeded';
    if (result.timedOut || result.signal === 'SIGXCPU') return 'time_limit_exceeded';
    if (clean) return 'ok';
    return 'runtime_error';
}

module.exports = { runProcess, statusOf, killUser };
