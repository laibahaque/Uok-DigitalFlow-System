# UOK Digital System - Pre-Deployment Investigation

Investigation date: 2026-12-13

**No service was deployed, no cloud project or database was created, and no production records were changed.** The two original local database folders were only read to make and verify separate inspection copies. The inspection copies and local MariaDB processes have since been removed.

## Live deployment progress - 2026-12-13

- **GitHub:** latest source pushed to `laibahaque/Uok-DigitalFlow-System`, branch `main`, commit `6ba5b51`.
- **Supabase organization:** `Laiba UOK Digital System`, organization ref `jwahmxtlfylbeoyyxstc`, Free plan.
- **Supabase project:** `UOK-Digital-System`, project ref `uwmdrkmgiiyrbmpyzlqp`, region `ap-southeast-1` (Southeast Asia / Singapore), database healthy.
- **Migration:** successful one-transaction PostgreSQL migration with RLS enabled. The original DPAPI backups and local originals were not modified.

| PostgreSQL table | Migrated rows |
|---|---:|
| `attendence` | 68 |
| `courses` | 68 |
| `departments_sci` | 3 |
| `notifications` | 109 |
| `request_logs` | 16 |
| `requests` | 5 |
| `roles` | 3 |
| `semester_payments` | 44 |
| `semester_results` | 34 |
| `students` | 11 |
| `users` | 4 |
| **Total** | **365** |

All 11 table counts match the isolated MariaDB restore and the preserved XAMPP source copy. No record count differs.

### Provider deployment blockers

- Railway is signed in, but the account shows `Trial Ended`. The existing `react-mysql-connect` service is offline and its one-year-old deployment failed during build. No Railway project or service was changed.
- Render is signed in and has no existing services. A free `uok-digital-backend` web service was prepared, but Render paused creation at its card-verification dialog. No card or payment method was entered. No paid plan or paid instance was selected.
- Vercel remains authenticated, but no UOK frontend project has been created yet.
- The remaining deployment host will be Vercel Hobby: the Express backend is being prepared as a serverless function, avoiding Railway paid capacity and Render card verification.
- Vercel Hobby project `uok-digital-flow-system` was created for the backend and connected to `main/backend`. A production deployment attempt is not currently serving: Vercel reports no Production Deployment / build error status. The Supabase environment variables were configured in the import form, but build/runtime verification did not complete.
- The Vercel frontend project has not been created or deployed, and no frontend or backend live URL can be confirmed yet.

## Resume investigation status

### PostgreSQL / MariaDB compatibility

The deployment target is resolved in favor of Supabase PostgreSQL: the backend already uses `pg`, PostgreSQL `$1` placeholders, `RETURNING`, and PostgreSQL result shapes, so no backend driver rewrite is required for Supabase. The recovered database is MariaDB, so it cannot be attached directly to PostgreSQL. The migration will require a one-time schema/data conversion:

1. Restore only an isolated copy of the MariaDB export.
2. Create the PostgreSQL schema under a new Supabase project.
3. Convert MariaDB types and constraints to PostgreSQL equivalents.
4. Migrate all 11 tables and 365 source rows.
5. Preserve the encrypted original backups and do not modify or delete them.
6. Compare exact source and target counts and integrity constraints after migration.

`AUTO_INCREMENT`, MySQL/MariaDB boolean/default syntax, and the `attendence`/InnoDB foreign-key schema must be converted explicitly. The PostgreSQL backend should not be pointed at MariaDB.

### Logical backup restore verification

The Windows-DPAPI logical export was decrypted only into a session-only temporary folder and imported into a newly initialized isolated MariaDB 10.4.32 server on local port 3309. The restore completed successfully. Exact counts in the restored copy matched the original XAMPP copy:

| Table | Restored rows |
|---|---:|
| `attendence` | 68 |
| `courses` | 68 |
| `departments_sci` | 3 |
| `notifications` | 109 |
| `request_logs` | 16 |
| `requests` | 5 |
| `roles` | 3 |
| `semester_payments` | 44 |
| `semester_results` | 34 |
| `students` | 11 |
| `users` | 4 |
| **Total** | **365** |

The isolated server and decrypted temporary SQL were removed after verification. The original folders and three DPAPI backup files were not changed.

### Access-control hardening added locally

- Attendance, results, semester-payments, and courses routes now require authentication and approved roles.
- The courses route prevents a student from requesting another user's courses.
- Request-log retrieval now verifies that the request belongs to the logged-in student or is being viewed by an administrator.
- Regular, transcript, and G1 duplicate-check routes now require the `student` role.
- CORS now supports an allow-list through `FRONTEND_URL`; the template includes a local default.
- The frontend sends bearer tokens for department records, payments, results, and G1 course loading.

These changes are local only and have not been deployed. Frontend production build and backend JavaScript syntax checks pass after these changes.

## 1. Project architecture

- `frontend/`: React 19 and Vite 7 single-page app, React Router, Tailwind CSS, browser-side PDF generation.
- `backend/`: Express 5 API, JWT authentication, bcryptjs password hashing, route/controller/model layers.
- Active backend database driver: PostgreSQL `pg`.
- Local database candidate found: MariaDB 10.4.32 data files from XAMPP.
- No migration, schema creation, seed, Docker, Railway, or Render deployment file is included.
- During the original inspection, the project folder had no `.git` directory, so repository history and deployment commits could not be examined. A local Git repository has now been initialized on the `main` branch, but it has no commits or remote. Git is available at version 2.50.1. A remote repository and commit/push step are still required before Git-based Railway or Vercel setup can use this source.

## 2. Original database provider

**The original cloud database provider is not yet established.** A PostgreSQL configuration and comments referring to cloud PostgreSQL/Supabase are in the code, but no live database host or provider ID is present. The local computer contains a database named `uok_dfs` in XAMPP MariaDB files. This is strong evidence of a local MariaDB instance, not proof that it was the production database.

The local XAMPP server was not running. No process or listener was found for the usual MySQL or PostgreSQL ports. No database connection values were present in local environment variables or `.env` files.

Provider dashboard check:

- Railway: the official site opened to a sign-in dialog; no project details were inspected.
- Render: the official dashboard showed its sign-in page; no project details were inspected.
- Vercel: an authenticated team overview was available, but no UOK project or UOK domain was identified in the visible listing. No environment-variable values were opened.

## 3. Database recovery status

Two local `uok_dfs` copies were found:

1. `C:\xampp\mysql\data\uok_dfs` - part of a complete MariaDB data directory. Its database files have timestamps up to 2025-12-18 and all 11 tables loaded in an isolated working copy.
2. `C:\Users\Laiba Haq\Desktop\data\uok_dfs` - a table-folder snapshot with older file timestamps, around 2025-09-26 to 2025-09-27. It does not include the MariaDB system tablespace files (`ibdata1`, redo logs, etc.) needed to use it as a complete data directory.

The XAMPP copy is the **newest fully queryable candidate**, but it cannot yet be certified as containing every record from the older snapshot. The older `users.ibd` file is larger than the XAMPP `users.ibd` file, so file age/size alone is not enough to prove which has the most user records.

Both original folders were unchanged: SHA-256 hashes for all 23 files in each original matched their separate inspection copies after inspection.

### XAMPP copy: exact row counts

| Table | Rows |
|---|---:|
| `attendence` | 68 |
| `courses` | 68 |
| `departments_sci` | 3 |
| `notifications` | 109 |
| `request_logs` | 16 |
| `requests` | 5 |
| `roles` | 3 |
| `semester_payments` | 44 |
| `semester_results` | 34 |
| `students` | 11 |
| `users` | 4 |
| **Total rows across tables** | **365** |

### Table structures observed in the XAMPP copy

- `attendence`: `id`, `student_id`, `course_id`, `percentage`
- `courses`: `id`, `student_id`, `sem_no`, `course_code`, `course_name`
- `departments_sci`: `id`, `depart_name`
- `notifications`: `id`, `user_id`, `title`, `message`, `created_at`, `is_read`
- `request_logs`: `id`, `request_id`, `status`, `updated_by`, `created_at`
- `requests`: `id`, `form_type`, `student_id`, `sem_num`, `exam_type`, `course_id`, `status`, `updated_at`, `created_at`
- `roles`: `id`, `name`, `slug`, `created_at`, `updated_at`
- `semester_payments`: `id`, `student_id`, `sem_no`, `payment_status`
- `semester_results`: `id`, `student_id`, `sem_no`, `result_status`
- `students`: `id`, `user_id`, `seat_no`, `name`, `program`, `depart_id`, `current_sem_no`
- `users`: `id`, `role_id`, `email`, `password`, `created_at`, `updated_at`

The `password` column contains stored password values/hashes; no row values were included in this report.

### Snapshot comparison limits

- MariaDB `CHECKSUM TABLE` values matched between the two inspection copies for `attendence`, `departments_sci`, and `roles`.
- The older snapshot could not return counts for `courses`, `notifications`, `request_logs`, `requests`, `semester_payments`, `semester_results`, `students`, or `users` when loaded against the available XAMPP system files. Those tables are therefore **not confirmed equal or complete**.
- The raw `.ibd` files for those tables differ between the snapshots. A file-hash difference does not itself prove a row difference.
- The older snapshot's `users.ibd` is 131,072 bytes versus 98,304 bytes in XAMPP. Because its records could not be queried, do not assume the XAMPP copy is more complete for users.

## 4. Backup status and location

An encrypted backup set was created outside the project folder:

`C:\Users\Laiba Haq\Documents\UOK_DFS_Recovery_Backup_20261213`

It contains:

- `uok_dfs-xampp-logical-nondestructive.sql.dpapi` - SQL schema/data export from the newest queryable XAMPP copy. Verified to contain 11 table definitions and 11 insert statements, with no `DROP`, `TRUNCATE`, or `DELETE` statements. The export was not imported or executed.
- `uok_dfs-xampp-raw.zip.dpapi` - encrypted raw copy of the XAMPP `uok_dfs` table folder.
- `uok_dfs-desktop-raw.zip.dpapi` - encrypted raw copy of the older Desktop snapshot.

The backup files were encrypted with Windows DPAPI for the current Windows user and verified by decrypting in memory and matching their SHA-256 round-trip hashes. The folder ACL is restricted to that user, Windows SYSTEM, and local Administrators. **These DPAPI files are tied to this Windows user/profile and are not portable backups by themselves.** Keep the originals and arrange a separately managed off-machine backup before a device/profile change.

No SQL dump was found in the inspected project/archive and likely local backup locations. The two discovered raw snapshots are preserved in the encrypted backup set. A restore test was intentionally not performed because it would require loading data into a target database.

## 5. Required environment variable names

### Backend

- `PORT` - optional; defaults to `5000`.
- `JWT_SECRET` - required for token creation/verification.
- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DB_PORT` - defaults to `5432` in the active PostgreSQL configuration.
- `DB_SSL` - only the exact value `true` enables SSL in the active configuration.
- `FRONTEND_URL` - one approved Vercel origin, or a comma-separated allow-list of approved origins.
- `NODE_ENV` - set to `production` on Railway.

### Frontend

- `VITE_API_URL` - backend origin, without an `/api` suffix.

Templates were added at `backend/.env.example` and `frontend/.env.example`. No actual secret values are included. Never place backend database credentials or `JWT_SECRET` in Vercel/frontend variables.

## 6. Backend deployment requirements

- Service root: `backend/`.
- Start command: `npm start` (`node server.js`).
- No separate build step or database migration command is defined.
- `PORT` is honored and the server binds to `0.0.0.0`.
- Database setup is currently PostgreSQL: `pg.Pool`, port 5432, PostgreSQL `$1` placeholders, `RETURNING`, and PostgreSQL result shapes.
- `DB_SSL=true` currently sets `rejectUnauthorized: false`; confirm the provider's recommended certificate validation settings before production.
- CORS currently uses unrestricted `cors()`. Before production, restrict allowed origins to the approved frontend domain.
- The active backend uses `pg`, but the local candidate database is MariaDB. Do not connect this PostgreSQL code to the local MariaDB files. Decide whether the future database is PostgreSQL or MariaDB and make the driver/schema compatible before deployment.
- The backend package includes both `pg` and `mysql2`, along with unused or duplicate dependencies (`npm`, `install`, `bcrypt`, `nodemailer`); active code uses `pg` and `bcryptjs`.
- Node version is not pinned. The local validation runtime was Node 22.17.1.

## 7. API routes

Mounted from `backend/app.js`:

- `/api/auth`: `POST /register`, `POST /login` (public).
- `/api/users`: `GET /student/me` (student), `GET /admin/me` (admins), `PUT /password` (student).
- `/api/attendance/:departmentName`: `GET` (currently public).
- `/api/results/:departmentName`: `GET` (currently public).
- `/api/semester_payments/:departmentName`: `GET` (currently public).
- `/api/courses/:userId/:semester`: `GET` (currently public).
- `/api/requests`: student request submission and lookup; faculty/university request review; duplicate checks. `POST /auto-complete` is now restricted to authenticated university admins.
- `/api/notifications`: authenticated `GET /` and `PUT /:id/read`.
- `/`: backend text response, intended as a simple availability check.

Authorization items to resolve before exposing student data:

- Attendance, results, payments, and course endpoints currently have no authentication middleware.
- `GET /api/requests/:requestId/logs` requires a token but does not verify that the request belongs to that user or that the role is allowed.
- Duplicate-check request routes verify a token but do not constrain the role to student.
- `frontend/src/components/UsersList.jsx` requests `GET /api/users`, but no such backend route exists. The component is imported by `App.jsx` but is not mounted in the current route tree.

## 8. Frontend deployment requirements

- Vercel project root should be `frontend/`.
- Build command: `npm run build`.
- Output directory: `dist`.
- `frontend/vercel.json` rewrites application paths to `/` for the React single-page router.
- Active frontend API calls now use `frontend/src/api.js`. In development it defaults to `http://localhost:5000`; in production it requires `VITE_API_URL` and reports a clear configuration error when missing.
- Set the future backend origin in Vercel as `VITE_API_URL`, then ensure backend CORS allows the Vercel domain.
- No UOK Vercel project/domain was identified in the authenticated team overview. Confirm the correct Vercel team/account before future work.

## 9. Application URLs found

These were the old runtime URLs before local preparation:

- `https://uokdigitalsystem-production-7da8.up.railway.app` - hardcoded throughout most frontend API calls.
- `https://spm-ygru.onrender.com` - hardcoded for the student profile call in the dashboard.
- `http://localhost:5000` - local-development API origin.

Runtime API calls were consolidated to `VITE_API_URL`. Old Railway/localhost URLs remain in some commented-out historical code and do not execute. No deployed frontend URL or database hostname was found.

The old Railway and Render backend roots returned HTTP 404 in the earlier endpoint check. This does not establish whether the underlying services or databases still exist; authenticated account inspection is still needed.

## 10. Issues and verification findings

### Local fixes made

- Centralized active frontend API URL construction and added local/production env examples.
- Fixed `checkExistingRegularRequest`, which referenced undefined variables and had no active query.
- Updated request-status handling to use PostgreSQL `rowCount` instead of MySQL `affectedRows`.
- Removed login debug logs that printed user records/JWT secret and the registration debug log that printed the submitted password.
- Removed a temporary `/api/users/register` test route that logged request bodies and returned success without registering an account.
- Restricted the data-mutating auto-completion route to university-admin authentication.
- Updated `README.md` to reflect the active PostgreSQL driver and warn against replacing existing data.

These are local code/documentation changes only; none were deployed.

### Validation

- Frontend `npm run build`: passed.
- Backend `node --check` across JavaScript files: passed.
- Frontend `npm run lint`: failed on 8 existing errors and 1 warning in `authContext.jsx`, `StudentDashboard/Dashboard.jsx`, `Forms/G1.jsx`, `Forms/Proforma.jsx`, `Forms/Transcript.jsx`, and `Profile.jsx`.
- Vite build warns that generated JS includes a chunk larger than 500 kB and that Browserslist/Baseline data is stale.
- `npm audit`: frontend has 26 findings total (1 low, 5 moderate, 16 high, 4 critical); production-only frontend dependencies have 9 (2 moderate, 5 high, 2 critical).
- Backend production dependency audit has 22 findings (1 low, 3 moderate, 15 high, 3 critical). No dependency upgrades were made during this preparation.
- The backend has no test script in `package.json`.

## 11. Information needed later

Provide these through official provider dashboards or provider secret stores; do not send passwords, tokens, or database secrets in chat:

- Existing project/account access for Railway, Render, and Vercel; confirm the correct account/team and existing projects.
- New or retained Railway/Render service, project, and environment IDs, plus the eventual public backend origin.
- Vercel project/team ID and eventual frontend domain.
- Database provider/project/instance ID, engine (PostgreSQL or MariaDB/MySQL), database name, host, port, username, SSL requirements, and a secure route for storing the password.
- Confirmation of the authoritative data source after the older snapshot is compared with any cloud database/backups.
- The approved frontend origin for backend CORS.
- Explicit approval before any deployment or data restore. `JWT_SECRET` should be generated and stored directly in the backend provider's secret settings.

## 12. Future deployment plan (not executed)

1. Sign in to the official Railway/Render/Vercel dashboards and identify existing services, domains, environment variables, and provider backups. Do not delete or replace old services.
2. Inspect the cloud database read-only. Compare its schema, counts, and backups with both preserved local snapshots; resolve the older `users` discrepancy.
3. Confirm the target database engine. Reconcile the PostgreSQL backend with the chosen database before connecting any service. Do not create an empty replacement database or run a destructive migration.
4. Take and verify a pre-change backup of the selected existing database; retain a separate protected copy.
5. Set backend secrets/connection variables in Railway or Render. Restrict CORS and verify database SSL settings.
6. With explicit approval, deploy the backend and check its health route, logs, database connectivity, authentication, and role-based API access.
7. Set Vercel's project root to `frontend/`, build to `npm run build`, output to `dist`, and `VITE_API_URL` to the verified backend origin.
8. With explicit approval, deploy the frontend and smoke-test login, student requests, dashboards, data views, and CORS. Compare post-deployment row counts with the pre-deployment backup and monitor logs.

**Current stop condition:** local data is backed up and preserved, but cloud project access and the authoritative production database remain unverified. No deployment should begin until those points and the PostgreSQL/MariaDB mismatch are resolved.
