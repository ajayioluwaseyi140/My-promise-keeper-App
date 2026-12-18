# My Promise Keeper API

My Promise Keeper is a RESTful backend for creating and tracking personal promises. It supports local and Google authentication, profile and category management, one-time and recurring promises, occurrence tracking, deadlines, grace periods, missed promises, and password recovery.

## Features

- User registration, login, and JWT authentication
- Google sign-in with verified email addresses
- Password reset through one-time email codes
- User profiles and profile images
- Promise categories
- One-time and continuous promises
- Daily, weekly, and monthly promise occurrences
- Timezone-aware deadlines and grace periods
- Promise fulfillment, missed-status tracking, and corrections
- Automatic missed-occurrence reconciliation every 60 seconds
- Role-based access for administrator-only user operations

## Technology Stack

- Node.js
- Express 5
- PostgreSQL
- Prisma 7
- JSON Web Tokens
- Argon2 password hashing
- Google OAuth
- Nodemailer
- Joi
- Luxon

## Project Structure

```text
routes/       Express route handlers
helper/       Prisma and promise lifecycle helpers
middleware/   Authentication and error middleware
services/     Email delivery
joischema/    Request validation schemas
prisma/       Prisma schema and database migrations
generated/    Generated Prisma client
config/       Environment-specific application configuration
server.js     Application entry point
```

## Requirements

- Node.js 18 or later
- npm
- PostgreSQL
- A Google OAuth client ID
- An SMTP email account for password reset emails

## Environment Configuration

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@HOST:5432/DATABASE_NAME?schema=public"
GOOGLE_CLIENT_ID="your-google-oauth-client-id"
EMAIL_HOST="your-smtp-host"
EMAIL_PORT=587
EMAIL_USER="your-smtp-user"
EMAIL_PASSWORD="your-smtp-password"
EMAIL_SECURE=false
```

Application settings such as the server port, JWT secret, and frontend URL are loaded from `config/development.json` or `config/production.json`. Set `NODE_ENV` before running the application to select the appropriate configuration.

For example, on Windows PowerShell:

```powershell
$env:NODE_ENV = "development"
```

> Security: keep secrets out of source control and rotate any credentials that have previously been committed to a repository.

## Installation

```powershell
npm install
npx prisma generate
npx prisma migrate deploy
npm start
```

For local development with automatic restarts:

```powershell
npm run dev
```

The development server listens on `http://localhost:3000` by default.

## Database Commands

Create a migration after changing `prisma/schema.prisma`:

```powershell
npx prisma migrate dev --name your_migration_name
```

Apply migrations:

```powershell
npx prisma migrate deploy
```

Open Prisma Studio:

```powershell
npx prisma studio
```

## Authentication

Most protected endpoints require a Bearer token:

```text
Authorization: Bearer <token>
```

Tokens are issued by the login and Google login endpoints and expire after one hour.

## API Overview

| Area | Base route | Main operations |
| --- | --- | --- |
| Authentication | `/auth` | Google login and email/password login |
| Users | `/user` | Registration, retrieval, updates, and deletion |
| Profiles | `/profile` | Retrieve and update the authenticated user's profile |
| Categories | `/categories` | Create and manage promise categories |
| Promises | `/promise` | Create, retrieve, update, complete, miss, correct, and delete promises |
| Password reset | `/reset` | Request a reset code and set a new password |

Examples:

- `POST /auth/login`
- `POST /auth/google-login`
- `POST /user/register`
- `GET /promise/allPromises`
- `POST /promise/create`
- `GET /profile/single`
- `POST /reset/request`
- `PUT /reset/password-reset`

## Promise Recurrence

Continuous promises can use `DAILY`, `WEEKLY`, or `MONTHLY` recurrence. Each occurrence is stored independently with:

- A due date
- An optional deadline
- A grace deadline
- A promise status
- Completion details
- Optional correction information

Dates should use `YYYY-MM-DD` format. Promise times are handled using the configured IANA timezone, with `Africa/Lagos` used as the default.

## Error Handling

Application errors are passed through the central error middleware. Invalid requests return appropriate HTTP status codes and JSON response messages. Authentication failures return `401` or `403` responses where applicable.

## Testing

The project does not currently include an automated test suite. The `npm test` script is a placeholder and will exit with an error until tests are added.

## License

License information has not been defined for this project.