# Team 4 Frontend

The website for the Team 4 platform, built with [React](https://react.dev/), [Vite](https://vite.dev/), [Mantine](https://mantine.dev/) (UI components), and [React Router](https://reactrouter.com/) (page navigation).

## Requirements

- [Node.js](https://nodejs.org/) 20.19 or newer (includes npm)

Check your version with:

```bash
node -v
```

## Install

From the `Frontend` folder, run:

```bash
cd Frontend
npm install
```

You only need to do this once, and again whenever someone adds a new package.

## Start the server

From the `Frontend` folder:

```bash
npm run dev
```

You should see:

```
➜  Local:   http://localhost:5173/
```

Open http://localhost:5173 in your browser. When you save a file, the page updates automatically.

### Stop the server

Press `Ctrl + C` in the terminal where it is running.

### Other commands

| Command           | What it does                                           |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Starts the development server on port 5173             |
| `npm run build`   | Builds the finished app into the `dist` folder         |
| `npm run preview` | Runs the finished build on port 4173 to test it        |

## Running with the backend

The frontend and backend are two separate servers. Run each one in its own terminal:

| Part     | Folder     | Command       | Address                |
| -------- | ---------- | ------------- | ---------------------- |
| Backend  | `team4`    | `docker compose up --build` or `npm start` | http://localhost:3000  |
| Frontend | `Frontend` | `npm run dev` | http://localhost:5173  |

See `Backend/README.md` for backend setup.

## Pages

| Page         | URL             | File                          |
| ------------ | --------------- | ----------------------------- |
| Home         | `/`             | `src/pages/LandingPage.jsx`   |
| Courses      | `/courses`      | `src/pages/CoursesPage.jsx`   |
| Competitions | `/competitions` | `src/pages/CompetitionsPage.jsx` |
| Login        | `/login`        | `src/pages/LoginPage.jsx`     |

## Folder structure

```
Frontend/
├── index.html          The single HTML page React loads into
├── public/             Files served as-is (favicon)
├── vite.config.js      Vite settings
└── src/
    ├── main.jsx        Starts React and sets up Mantine and the router
    ├── App.jsx         Shows the navbar and picks the page for each URL
    ├── components/     Reusable pieces, like Navbar.jsx
    └── pages/          One file per page
```

## Adding a new page

1. Create the page in `src/pages/`, for example `ProfilePage.jsx`.
2. Add a route in `src/App.jsx`:
   ```jsx
   <Route path="/profile" element={<ProfilePage />} />
   ```
3. Add a link in `src/components/Navbar.jsx`:
   ```js
   { label: 'Profile', to: '/profile' },
   ```

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `'vite' is not recognized` | Run `npm install` in the `Frontend` folder |
| Opens on 5174 instead of 5173 | Another `npm run dev` is already running. Stop it with `Ctrl + C` there |
| Blank white page | Press `F12`, open the **Console** tab, and read the red error |
| "Invalid hook call" errors after installing a package | Refresh the page |

## Login and sign up (Ken)

- `/signup` creates an account, then opens `/login` with the email retained.
- `/login` authenticates and returns to the page the student came from when using navbar links.
- Password visibility, field validation, duplicate-account errors, incorrect-password errors,
  network errors, and submit loading states are supported.
- The navbar loads `/api/users/me` and shows the username menu with Log out.
- Sessions restore after refresh, synchronize across tabs, and clear when they expire or
  a protected API request returns 401. A failed logout is shown as an error and can be retried.
- No password is saved. The backend's opaque session token and expiration are stored in
  `localStorage` under `team4.session`. This is not a JWT. Tokens are accessible to JavaScript;
  keep future Markdown rendering sanitized. A production HttpOnly-cookie flow would require
  a separate backend change.

### Run locally

1. Start the existing backend and database from the repository root: `docker compose up --build`.
2. If using an existing database volume, follow the session migration in `Backend/README.md`.
3. In `Frontend`, run `npm ci`, then `npm run dev`.
4. Open `http://localhost:5173/signup`. Passwords must contain 15–128 characters,
   matching the existing backend validation.

The API defaults to `http://localhost:3000`. To change it, copy `Frontend/.env.example`
into `Frontend/.env`, set `VITE_API_URL` to the backend origin (without `/api`), and restart Vite.
The backend `CORS_ORIGIN` must match the frontend origin. Do not put secrets in `VITE_*` variables.

### Reuse authentication in future pages

`useAuth()` exposes `user`, `session`, `loading`, `error`, `login`, `logout`, and `retry`.
To call a protected endpoint, use:

```js
import { apiRequest } from '../lib/api'
const result = await apiRequest('/api/example', { authenticated: true })
```

To send a student to login and return them afterward:

```js
navigate('/login', { state: { from: location.pathname + location.search + location.hash } })
```

### Verification

```sh
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

The browser tests use mocked responses matching the existing API contract. They cover signup,
validation, password visibility, duplicate accounts, wrong passwords, returning to the previous
page, refresh, Bearer headers, logout, rejected/expired sessions, network failures, and mobile width.
They do not replace an end-to-end check against a running PostgreSQL backend.
To use an already installed Chromium, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable.

Manual backend check: create a new account, verify duplicate registration fails, try a wrong
password, log in from Courses, refresh, and log out. Confirm the old token no longer works
with `/api/users/me` after logout.

`npm test` runs the component/API-contract tests in jsdom without a browser.
