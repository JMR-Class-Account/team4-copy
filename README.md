## Cloud Apps Semester Project Team 4

* Josh Reddy
* Ken Dinh
* Jordan Lawless
* Gerry Colindres

---

### Team Assignment

Build a comprehensive competitive programming, learning, and recruiting platform. You application should draw inspiration from industry leaders like LeetCode, HackerRank, and Codeforces while tailoring it to a the vision (Individual learners, Teachers, Curriculum Developers, and Corporate Recruiters).

### Solution Requirements

- NodeJS/Express/PostgreSQL
- Any JavaScript Framework
- Deployed as Cloud Native Application on Private Cloudstack cloud

### Feature Modules & Specifications

A. The Online Practice Arena & IDE

* Multi-Language Support: Support Python, Java, C++, C, JavaScript/TypeScript, etc..

B. Community & Discussion Forums
* Problem-Centric Discussions: Tabbed discussion sections directly attached to every programming problem (Solutions, Bugs, General).
* Rich Text & Code Embedding: Markdown support with syntax-highlighted code blocks so users can share and critique approaches.
* Reputation System: Upvoting, badges, and contributor levels to encourage helpful peer interaction and moderate toxic behavior.

C. Contest Engine
* Contest Formats:
* Fixed-Time Global Contests: Standard ACM-ICPC style or LeetCode Weekly style (e.g., 90 minutes, 4 problems, penalty time for wrong submissions).
*Dynamic & Custom Contests: Tools for community members or university professors to spin up private or public contests with custom start times, problem sets, and password protection.
* Anti-Cheat Measures: Plagiarism detection algorithms (similar to MOSS - Measure Of Software Similarity) that analyze abstract syntax trees (ASTs) of submissions, alongside webcam/tab-switch monitoring for strict assessment modes.

D. Corporate Recruiting & Technical Assessments
* Corporate Dashboard: A separate portal for hiring managers and recruiters to create candidate pipelines.
* Assessment Creation: Custom test builder pulling from your problem bank or allowing custom prompt insertion.
* Candidate Evaluation Reports: Detailed metrics including time-per-problem, memory/CPU efficiency of solutions, code replay (watching a timelapse of how the candidate wrote the code), and test-case pass rates.

E. LMS Integration Tools
* LTI (Learning Tools Interoperability) Compliance: Build LTI 1.3 integration standards to allow universities and online course providers to embed your programming problems and auto-graders directly into Canvas, Blackboard, Moodle, or Open edX.
* Embeddable Widgets: Lightweight JavaScript widgets enabling instructors to embed a live code execution box or single-problem challenge inside external blog posts or coursework pages.

### Local development with Docker

The Docker Compose setup runs the Express API and PostgreSQL database. PostgreSQL initializes the starter schema for users, problems, submissions, problem discussions, votes, and badges on the first database start.

1. Copy `.env.example` to `.env` and change the local database password if needed.
2. Start the services from the repository root:

   ```sh
   docker compose up --build
   ```

3. Check the API and its database connection at `http://localhost:3000/health`.
4. Stop the services with `docker compose down`. Database data is kept in the `postgres_data` volume.

The API is available on port `3000` by default; set `APP_PORT` in `.env` to change the host port. The starter password in `.env.example` is for local development only and should be replaced before deployment.
