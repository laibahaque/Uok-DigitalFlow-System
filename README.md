# UoK DigitalFlow System

Digital workflow application for University of Karachi student requests and administration.

## Architecture

- Frontend: React 19, Vite, React Router, Tailwind CSS
- Backend: Node.js, Express 5, JWT authentication
- Database driver in the active backend code: PostgreSQL (`pg`)

The backend expects an existing PostgreSQL database with the application's schema and records. No schema migration or seed script is included. Do not initialize a new empty database in place of the existing data.

## Local development

### Backend

1. Copy `backend/.env.example` to `backend/.env`.
2. Set the database connection values and a private `JWT_SECRET` in `backend/.env`.
3. From `backend`, run:

   ```sh
   npm install
   npm start
   ```

The API listens on port `5000` by default. `PORT` can override it.

### Frontend

1. Copy `frontend/.env.example` to `frontend/.env`.
2. Set `VITE_API_URL` to the backend origin (for local development, `http://localhost:5000`).
3. From `frontend`, run:

   ```sh
   npm install
   npm run dev
   ```

For a frontend build, run `npm run build`; Vite writes the output to `frontend/dist`.

## Deployment preparation

The frontend's API origin is read from `VITE_API_URL`. Backend configuration names are listed in `backend/.env.example`; do not put backend secrets in Vercel or frontend variables.

Before deploying, confirm the original database provider, verify and back up the existing database, reconcile the local MySQL/MariaDB data files with the PostgreSQL driver used by the active code, and set CORS to the approved frontend origin.

See [DEPLOYMENT_PREPARATION.md](./DEPLOYMENT_PREPARATION.md) for the current investigation, blockers, and a non-destructive deployment checklist.
