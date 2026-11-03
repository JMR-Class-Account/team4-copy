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
