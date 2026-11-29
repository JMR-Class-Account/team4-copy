# Code Runner

Our own Judge0-style service that compiles and runs student code. It runs as its own
Docker container next to the API and database.

Supported languages:

| `language` | Runs as | File name |
| --- | --- | --- |
| `python` | Python 3.11 | `main.py` |
| `javascript` | Node.js 22 | `main.js` |
| `java` | Java 17 | `Main.java` (the class must be called `Main`) |
| `c` | GCC, C17 | `main.c` |
| `cpp` | G++, C++17 | `main.cpp` |

## How it's kept safe

Student code is untrusted, so every run is boxed in:

- **Separate container.** Code never runs inside the API.
- **No internet.** The runner is only on a private Docker network (`internal: true`) that the API shares. It has no published port, so browsers can't reach it either.
- **Not root.** Each program runs as an unprivileged user (`run0`–`run3`, one per slot), so runs can't see each other's files.
- **Limits per program:**
  - Time: CPU time limit plus a wall-clock timer (default 2 s, max 10 s)
  - Memory: 256 MB
  - Processes: 64, so a fork bomb can't take over
  - Files: 10 MB max file size
  - Output: 64 KB
- **Locked-down container.** Read-only file system (only `/tmp` is writable), 1.5 GB memory, 2 CPUs, all Linux capabilities dropped except the five the runner needs (see `docker-compose.yml`).
- **Clean-up.** Each run gets a fresh folder in `/tmp/runs`. It's deleted afterwards, and any leftover processes are killed.

## API

The API talks to it with `Backend/src/services/runnerService.js`, and grades problems with
`Backend/src/services/gradingService.js` (see "Grading" in `Backend/README.md`). You shouldn't
need to call it directly.

### `POST /run`

```json
{
  "language": "python",
  "source": "a, b = map(int, input().split())\nprint(a + b)",
  "inputs": ["2 3", "10 20"],
  "timeLimitMs": 2000
}
```

- `inputs`: one string per test case, passed to the program's standard input (1–20 items; default `[""]`). The code is compiled once, then run once per input.
- `timeLimitMs`: optional, 100–10,000.

Response:

```json
{
  "language": "python",
  "compile": { "status": "ok", "output": "" },
  "results": [
    { "status": "ok", "stdout": "5\n", "stderr": "", "exitCode": 0, "timeMs": 31 },
    { "status": "ok", "stdout": "30\n", "stderr": "", "exitCode": 0, "timeMs": 29 }
  ]
}
```

If compiling fails, `compile.status` is `compile_error`, `compile.output` has the compiler's messages, and `results` is empty.

Each result's `status` is one of:

| Status | Meaning |
| --- | --- |
| `ok` | Finished normally. Grading compares `stdout` with the expected answer to decide `accepted` or `wrong_answer` |
| `time_limit_exceeded` | Ran too long |
| `memory_limit_exceeded` | Used too much memory |
| `runtime_error` | Crashed or exited with a non-zero code |
| `output_limit_exceeded` | Printed more than 64 KB |

These match the `status` values in the `submissions` table, except `ok` (graded by the API) and `output_limit_exceeded` (save it as `runtime_error`).

### `GET /languages`

Returns `{ "languages": [{ "id": "python", "name": "Python 3" }, ...] }`.

### `GET /health`

Returns `{ "status": "ok" }`.

## Adding a language

1. Install its compiler or interpreter in `Dockerfile`.
2. Add an entry to `languages.js` with its file name, `run` command, and `compile` command if it needs one.
3. Rebuild: `docker compose up --build`.
