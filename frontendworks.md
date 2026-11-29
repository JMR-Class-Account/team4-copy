# Frontend works: Practice problems, code editor, and submissions

Branch: `feature/practice-problems` (made from `main` after PR #13, the code runner and grading).

## What's new for students

1. **Practice page in language sections.** `/problems` now groups problems into
   **Any language, Python, JavaScript, Java, C, and C++**, each with a short description.
   Buttons at the top jump to a section.
2. **15 new problems** (3 per language) written like *Sum of Two Numbers*: a short task, then
   Input, Output, an Example, and a tip. Each has 2 sample tests (shown to students) plus hidden
   tests.
3. **Two Sum is now gradable.** It used to be a one-line demo with no tests. It now has a full
   statement (input/output format) and 5 tests.
4. **A code editor on every problem page.** The page is split in two: description on the left, code
   on the right (stacked on phones).
   - It starts with **starter code** for the problem's language.
   - "Any language" problems have a **language dropdown**. Language-section problems are locked to
     their language.
   - **Tab** indents. Press **Esc** and then **Tab** to leave the editor with the keyboard.
   - Your code is **saved in your browser** as you type, so a refresh doesn't lose it.
     **Reset to starter code** starts over.
5. **Run button.** Checks your code against the **sample tests only**. For each test it shows the
   input, the expected output, your output, and any error output. Nothing is saved.
6. **Submit button.** Checks **every test** and **saves the result**: for example
   "Accepted 6 / 6" or "Wrong answer 3 / 6". Hidden tests show only pass/fail and time.
   Compile errors show the compiler's message.
7. **My submissions tab.** Lists every attempt on the problem with its date, result, tests passed,
   language, and time. **View code** opens the saved code (and error output), and
   **Load into editor** puts it back in the editor.
8. **Solved tracking.**
   - A green **Solved ✓** badge appears on the problem as soon as a submission is accepted.
   - On the Practice page, each problem shows **Solved ✓** or **Attempted**.
   - Each section shows "x / 3 solved", and the top shows "You've solved x of 17 problems" with a
     progress bar.
9. **Logged out?** Students can still read problems and type code. Run and Submit are replaced by
   "Log in to run your code", which brings them back to the same page after logging in.

### The problems

| Section | Problem | Difficulty | Teaches |
| --- | --- | --- | --- |
| Any language | Two Sum | easy | nested loops or a lookup table |
| Any language | Sum of Two Numbers | easy | input/output, 32-bit overflow |
| Python | Hello, World! | easy | `print` |
| Python | Even or Odd | easy | `%` and `if` |
| Python | Count the Vowels | easy | looping over a string |
| JavaScript | Reverse a String | easy | reading stdin in Node, strings |
| JavaScript | Largest of Three | easy | `split`, `map(Number)`, `Math.max` |
| JavaScript | FizzBuzz | easy | loops and `%` |
| Java | Sum of a List | easy | `Scanner`, `long` vs `int` |
| Java | Letter Grade | easy | `if` / `else if` |
| Java | Count Words | medium | `trim`, `split("\\s+")`, the empty line case |
| C | Rectangle Area and Perimeter | easy | `scanf` / `printf` |
| C | Factorial | medium | loops, `long long` overflow |
| C | Multiplication Table | easy | `for` loops, formatted output |
| C++ | Biggest Number in a List | easy | `cin`, negative numbers |
| C++ | Palindrome Check | easy | `string`, comparing from both ends |
| C++ | Sort the Numbers | medium | `vector` and `sort` |

## Every file changed

### Frontend

| File | Change |
| --- | --- |
| `Frontend/src/pages/ProblemsPage.jsx` | **Rewritten.** Language sections, Solved/Attempted badges, per-section and overall progress |
| `Frontend/src/pages/ProblemPage.jsx` | **Rewritten.** Two-column layout with the code panel, new **My submissions** tab, language badge, Solved badge. The Description and Discussions tabs work as before |
| `Frontend/src/practice/languages.js` | **New.** The language list, section titles and descriptions, starter code, verdict labels and colors, difficulty colors |
| `Frontend/src/practice/CodeEditor.jsx` | **New.** The code box (monospace, Tab indents, grows with the code). No new npm packages |
| `Frontend/src/practice/CodePanel.jsx` | **New.** Language picker, editor, Run/Submit buttons, saved drafts, results |
| `Frontend/src/practice/TestResults.jsx` | **New.** Shows the result of Run or Submit, test by test. Failed sample tests open automatically |
| `Frontend/src/practice/SubmissionsPanel.jsx` | **New.** The My submissions table and the View code popup with **Load into editor** |
| `Frontend/tests/setup.js` | Added a stand-in for `document.fonts`, which the test browser (jsdom) lacks and the editor's auto-growing text box uses |

### Backend (small changes the frontend needed)

| File | Change |
| --- | --- |
| `Backend/src/db/migrations/004_problem_languages.sql` | **New.** Adds `problems.language` (`python`, `javascript`, `java`, `c`, `cpp`, or empty for any language) and `problems.starter_code`, plus an index for the solved check. Safe to run again |
| `Backend/src/db/seed_language_problems.sql` | **New.** The 15 problems with their tests, and the Two Sum statement and tests. Safe to run again |
| `Backend/src/models/problemDirectoryModel.js` | The list and details now include `language`, plus `solved` and `attempted` for the logged-in user. Details also include `starter_code` and `time_limit_ms`. The list is sorted by section |
| `Backend/src/routes/problemsRoutes.js` | `GET /api/problems` and `GET /api/problems/:id` accept an optional login token (for `solved`/`attempted`) |
| `Backend/src/models/testCasesModel.js` | `findProblemLimits` also returns the problem's language |
| `Backend/src/controllers/submissionsController.js` | Run/Submit return `400` if the code's language doesn't match a language-section problem |
| `docker-compose.yml` | New databases also run `007-problem-languages.sql` and `008-language-problems.sql`. The runner gets `init: true` (see Notes) |
| `Backend/README.md` | Documents the new fields, the language rule, and the two new setup commands |

## How to try it yourself

1. Start everything from the `team4` folder:

   ```powershell
   docker compose up -d --build
   ```

2. **If you already had a database**, add the new columns and problems (safe to run more than
   once):

   ```powershell
   docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/007-problem-languages.sql'
   ```

   ```powershell
   docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/008-language-problems.sql'
   ```

   A brand-new database does this automatically.

3. Start the website:

   ```powershell
   npm run dev --prefix Frontend
   ```

4. Open http://localhost:5173/problems, sign up or log in, and pick a problem.
5. Things to try:
   - Write a wrong answer and press **Run**. You'll see which sample failed and what you printed.
   - Press **Submit** and see the hidden tests.
   - Fix it and **Submit** again. The **Solved ✓** badge appears.
   - Open **My submissions** and see both attempts. Use **View code**, then **Load into editor**.
   - Go back to **Practice** and see your progress bar and badges.

## What was tested

- **Every new problem was checked with a real solution:**
  - A correct solution in the problem's language is **accepted** on every test.
  - The **starter code alone is not accepted**.
  - Two Sum is accepted in Python.
  - Wrong-language code is rejected with `400`.
- **Solved tracking:** a logged-out list shows nothing solved. After solving, the list and the
  details both say solved.
- **In the browser, as a student would:**
  - On Even or Odd, a wrong answer shows Wrong answer 1/2 on Run and 3/6 on Submit (saved).
  - The fixed code is accepted 6/6, and the Solved ✓ badge appears straight away.
  - My submissions lists both attempts, View code and Load into editor work, and the draft
    survives a page refresh.
  - The Practice page shows "You've solved 1 of 17 problems" and "1 / 3 solved".
  - Switching Two Sum to C and running broken code shows the compiler's error.
  - At phone width, everything stacks and nothing scrolls sideways except the submissions table,
    which scrolls inside its own box.
  - The browser console showed no errors.
- **Fresh database:** a throwaway database ran all 8 setup scripts in order and ended with
  17 problems and 90 tests.
- **Frontend checks:**
  - `vite build` succeeds.
  - The discussions test passes. It broke at first because of the editor's auto-growing text
    box, and the `tests/setup.js` change fixed it.
  - The sign-in tests in `auth.test.jsx` (by others) still fail, as they already do on `main`:
    "validates signup" fails every time, and the two logout tests fail on some runs and pass on
    others. They look for the "Use 15–128 characters." message and a "Log out" menu item, from
    before the "Adding discussion + upvote" commit changed those pages. They need updating
    separately.

## Notes for the team

- **No new npm packages.** The editor is a Mantine `Textarea`. A full editor with syntax
  colors (CodeMirror or Monaco) could replace `CodeEditor.jsx` later without changing anything else.
- **Drafts are saved per browser.** They're kept in `localStorage` under `team4.draft.<problem>.<language>`,
  so they don't follow a student to another computer. Submissions do, since they're in the database.
- **Adding a problem:**
  1. Insert a row into `problems`, with `language` and `starter_code` if it belongs to a section.
  2. Insert its tests into `problem_test_cases`. Mark the ones students may see `is_sample`.
  3. Submit a real solution to make sure it's accepted.
- **Runner fix included:** `docker-compose.yml` now has `init: true` on the runner. Without it,
  processes left over from stopped student programs (for example a fork bomb) were never cleaned
  up and filled that slot's 64-process limit, so later programs on that slot failed with "out of
  system resources". With the fix, the runner tests pass 3 times in a row with nothing left over.
  (This came from the old `fix/runner-zombies` branch, which has been folded in here and deleted.)
