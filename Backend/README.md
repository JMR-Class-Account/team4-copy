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

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `Cannot find module 'express'` | Run `npm install` in the `team4` folder |
| `EADDRINUSE: address already in use` on port 3000 | The API is already running, either in another terminal or in Docker. Stop it there |
| `/health` says `"database": "disconnected"` | The database isn't running. Start it with `docker compose up db` |
| `docker: command not found` | Install Docker Desktop and make sure it is open |
| `npm start` says "Missing script" | Make sure you are in the `team4` folder, not `Backend` |
