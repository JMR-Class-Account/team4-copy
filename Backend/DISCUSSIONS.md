# Discussions and profiles

From the repository root, start PostgreSQL and the API:

```powershell
docker compose up --build -d
```

A new database volume initializes the discussion schema and a sample Two Sum problem automatically. For an existing volume, keep your data and run the two scripts after starting Compose:

```powershell
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/003-discussions.sql'
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/004-discussion-demo.sql'
```

Both commands can be run again. The second adds the sample problem if it is absent.

Start the frontend in a second terminal:

```powershell
cd Frontend
npm ci
npm run dev
```

Open http://localhost:5173/problems. Open Two Sum, select Discussions, log in, and publish a General post. Refresh and confirm it is still visible. Use a second account to reply, vote up, switch the vote to down, then clear it. Open the author's profile to check the reputation and First Post badge.

## API

| Method | Path | Access |
| --- | --- | --- |
| GET | /api/problems/:problemId/discussions?category=general&sort=newest | Public |
| POST | /api/problems/:problemId/discussions | Signed in |
| GET | /api/discussions/:discussionId | Public |
| PATCH | /api/discussions/:discussionId | Author |
| DELETE | /api/discussions/:discussionId | Author or admin |
| POST | /api/discussions/:discussionId/replies | Signed in |
| PUT | /api/discussions/:discussionId/vote | Signed in, another author's post |
| GET | /api/users/:userId/profile | Public |
| PATCH | /api/users/:userId/profile | Profile owner |

New posts take `title`, `content_md`, and `category` (general, solutions, bugs). Edits take `title` and/or `content_md`. Replies take `content_md`. Votes take `{"vote":1}`, `{"vote":-1}` or `{"vote":0}` (clear). Signed-in reads can send the existing bearer token to get the viewer's vote. The list accepts `sort=top` and `offset`. Profile edits take `username`.

Reputation changes by the difference between the old and new vote. Levels are Newcomer below 5, Contributor from 5, Mentor from 25, and Expert from 100. The UI collapses post bodies at a score of -3 or lower and allows readers to reveal them. First Post is awarded when a post is saved. First Solve is awarded when a submission is saved or updated with the `accepted` status. Existing qualifying activity is backfilled during migration. Profile activity exposes submission status and language, without source code or email.

## Integration with Practice Arena and Courses

The read-only problem list and description are entry points for Discussions. When integrating the Practice Arena, retain the discussion routes in `Backend/src/routes/problemsRoutes.js`. Import `Frontend/src/discussions/DiscussionsPanel.jsx` into the full Problem page and render it inside the Discussions tab with the database problem ID as a string.

The profile counts distinct accepted problems and lists recent submissions and posts. The source snapshot has no course completion table or service. When the Courses implementation is available, return that service's count as `courses_finished` from `profilesController.js`. The UI already displays a numeric count as soon as the API provides one.
