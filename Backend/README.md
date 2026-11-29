# Team 4 Backend

The API server for the Team 4 platform, built with Node.js, Express, and PostgreSQL. It handles users, courses, and competitions.

## Requirements

- [Node.js](https://nodejs.org/) 20.19 or newer (includes npm)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (runs the PostgreSQL database)

Check your versions with:

```bash
node -v
docker -v
```

## Option 1: Run everything with Docker (recommended)

This starts both the API and the PostgreSQL database. The database tables are created automatically from `Backend/src/db/init.sql` the first time it starts.

All commands run from the main **`team4`** folder.

1. Create your `.env` file from the example (only needed once):

   ```powershell
   Copy-Item .env.example .env
   ```

2. Start the API and database:

   ```bash
   docker compose up --build
   ```

3. Check that it works by opening http://localhost:3000/health. You should see:

   ```json
   { "status": "ok", "database": "connected" }
   ```

4. Stop everything with `Ctrl + C`, then:

   ```bash
   docker compose down
   ```

   Your database data is kept in the `postgres_data` Docker volume, so it is still there next time.

## Option 2: Run the API with npm

Use this when you want the server to restart automatically while you code. You still need the database running, so start only the database with Docker:

```bash
docker compose up db
```

Then, in a second terminal in the `team4` folder:

1. Install packages (only needed once, and again whenever someone adds a package):

   ```bash
   npm install
   ```

2. Start the server:

   ```bash
   npm start
   ```

   or, to restart automatically every time you save a file:

   ```bash
   npm run dev
   ```

You should see:

```
API server listening on port 3000
```

Stop the server with `Ctrl + C`.

The server connects to PostgreSQL using the standard `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, and `PGPASSWORD` environment variables. If they are not set, `/health` returns `{"status":"error","database":"disconnected"}`, but the server still runs.

## Ports

| Service     | Port | Change it with                       |
| ----------- | ---- | ------------------------------------ |
| API         | 3000 | `APP_PORT` in `.env` (Docker), or `PORT` (npm) |
| PostgreSQL  | 5432 | `docker-compose.yml`                 |

## Folder structure

This project uses the MVC (Model-View-Controller) pattern. The "views" are the React frontend in the `Frontend` folder.

```
Backend/
├── Server.js              Starts the Express server and the /health check
└── src/
    ├── config/            Settings, such as the database connection (db.js)
    ├── db/                Database schema (init.sql)
    ├── models/            Reads and writes data in the database
    ├── controllers/       Handles each request and decides what to send back
    ├── routes/            Connects URLs (like /api/courses) to controllers
    ├── middleware/        Code that runs before controllers, like login checks (Auth.js)
    └── tests/             Tests for each feature
```

Each feature has one file in each folder:

| Feature      | Model                   | Controller                   | Routes                   | Tests                  |
| ------------ | ----------------------- | ---------------------------- | ------------------------ | ---------------------- |
| Users        | `usersModel.js`         | `usersController.js`         | `usersRoutes.js`         | `users.test.js`        |
| Courses      | `coursesModel.js`       | `coursesController.js`       | `coursesRoutes.js`       | `courses.test.js`      |
| Competitions | `competitionsModel.js`  | `competitionsController.js`  | `competitionsRoutes.js`  | `competitions.test.js` |

## User authentication

With a new database volume, Docker Compose initializes the `users` and
`user_sessions` tables automatically. If you already have a database volume,
start the containers with the updated Compose file, then apply the session
migration once from the repository root:

```sh
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/002-user-sessions.sql'
```

The migration can be run again safely and keeps existing user data.

| Method and route | Input | Success |
| --- | --- | --- |
| `POST /api/users/register` | JSON with `username`, `email`, and `password` | `201` with `{ user }` |
| `POST /api/users/login` | JSON with `email` and `password` | `200` with `{ token, expires_at }` |
| `GET /api/users/me` | `Authorization: Bearer <token>` | `200` with `{ user }` |
| `POST /api/users/logout` | `Authorization: Bearer <token>` | `204` |

For registration, use 3–50 ASCII letters, digits, or underscores for the
username and 15–128 characters for the password. Usernames and emails are
case-sensitive, matching the current database schema. Login uses the email
address supplied during registration. Registration returns `409` if the
username or email is taken. Login returns `401` for incorrect credentials.

Sessions expire after eight hours. Protected routes can use
`requireAuth` from `src/middleware/Auth.js` to read the signed-in account
from `req.user`. The returned `user.id` is a string because PostgreSQL
stores the ID as a `BIGINT`.

## Running code

Student code runs in the separate code runner container (see `Runner/README.md`), never in the API.
`docker compose up --build` starts it automatically. The API reaches it at `RUNNER_URL`
(`http://runner:2358` in Docker).

| Method and route | Input | Success |
| --- | --- | --- |
| `GET /api/run/languages` | — | `200` with `{ languages: [{ id, name }] }` |
| `POST /api/run` | `Authorization: Bearer <token>` and JSON with `language`, `source`, and optional `stdin` | `200` with `{ compile, result }` |

`POST /api/run` is for the editor's **Run** button: it runs the code once with the given
input and saves nothing. `compile.status` is `ok` or `compile_error` (with the compiler's
messages in `compile.output`). `result` has `status`, `stdout`, `stderr`, `exitCode`, and
`timeMs`, or is `null` when compiling failed. Each user can have one run going at a time
(`429` otherwise), and the API returns `503` if the runner is down or busy.

### Grading

Each problem has test cases in the `problem_test_cases` table, in order. Tests marked
`is_sample` are shown to students; the rest are hidden. A problem's `time_limit_ms` (default
2000) applies to each test. `src/services/gradingService.js` runs the code on every test and
compares the output line by line, ignoring Windows line endings, spaces at the end of a line,
and blank lines at the end.

| Method and route | Input | Success |
| --- | --- | --- |
| `GET /api/problems` | Optional token | `200` with `{ problems: [{ id, title, difficulty, language, solved, attempted }] }`, grouped by language |
| `GET /api/problems/:problemId` | Optional token | `200` with `{ problem }`, including `language`, `starter_code`, `solved`, `attempted`, and `samples: [{ input, expected_output }]` |
| `POST /api/problems/:problemId/run` | Token, and JSON with `language` and `source` | `200` with `{ status, tests_passed, tests_total, compile_output, tests }`. Runs the sample tests only and saves nothing |
| `POST /api/problems/:problemId/submissions` | Token, and JSON with `language` and `source` | `201` with `{ submission, compile_output, tests }`. Runs every test and saves the result |
| `GET /api/problems/:problemId/submissions/me` | Token | `200` with `{ submissions }`, newest first, without the code |
| `GET /api/submissions/:submissionId` | Token (owner or admin) | `200` with `{ submission }`, including `source_code` and `error_output` |

`status` is `accepted` only when every test passes. Otherwise it is the first failing test's
verdict: `wrong_answer`, `time_limit_exceeded`, `memory_limit_exceeded`, `runtime_error`, or
`compile_error`. Hidden tests only report `verdict` and `time_ms`, never their input, expected
output, or the program's output. A problem with no tests returns `409`. Accepted submissions
earn the First Solve badge automatically.

`solved` is `true` once the signed-in user has an accepted submission, and `attempted` once they
have any submission (both are `false` without a token).

Each problem has a `language` (`python`, `javascript`, `java`, `c`, or `cpp`), which puts it in
that section of the Practice page and is the only language it accepts (`400` otherwise). A problem
with no `language` is in the "Any language" section. `starter_code` is what the editor starts with.

To add a problem with tests, insert a row into `problems` and its rows into
`problem_test_cases`. `src/db/seed_practice_demo.sql` (the *Sum of Two Numbers* problem) and
`src/db/seed_language_problems.sql` (three problems per language) are examples.

New databases set this up automatically. For an existing database, run the discussions,
grading, and problem-language migrations and the sample problems once (each can be run again safely):

```sh
docker compose up -d --build
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/003-discussions.sql'
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/004-discussion-demo.sql'
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/005-grading.sql'
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/006-practice-demo.sql'
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/007-problem-languages.sql'
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/008-language-problems.sql'
```

If you run the API with `npm run dev` instead of Docker, the runner isn't reachable (it has no
published port), so `/api/run` returns `503`. Use `docker compose up --build` to try running code.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `Cannot find module 'express'` | Run `npm install` in the `team4` folder |
| `EADDRINUSE: address already in use` on port 3000 | The API is already running, either in another terminal or in Docker. Stop it there |
| `/health` says `"database": "disconnected"` | The database isn't running. Start it with `docker compose up db` |
| `docker: command not found` | Install Docker Desktop and make sure it is open |
| `npm start` says "Missing script" | Make sure you are in the `team4` folder, not `Backend` |
