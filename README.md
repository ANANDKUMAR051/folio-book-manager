# Folio — Personal Book Manager

Folio is a full-stack personal reading space for organizing books, tracking reading progress and managing a private collection through a responsive dashboard.



## Project links

- GitHub repository: **Pending — add repository URL**
- Live application: **Pending — add deployed frontend URL**

## Features

- User registration, login and logout with JWT authentication.
- Add, view, edit and delete books with title, author, tags and reading status.
- Reading statuses: Want to Read, Reading and Completed.
- Filter books by tag and reading status, including combined filters.
- Dashboard with total book count and personal book collection.
- User-specific data access, password hashing and server-side validation.
- Responsive handcrafted CSS, loading states and empty states.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 15 (App Router), React 19, JavaScript |
| Styling | Custom CSS, Lucide React icons |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs, HTTP-only cookies |
| Planned hosting | Vercel, Render, MongoDB Atlas |

## Project structure

```text
folio/
├── frontend/
│   ├── app/
│   │   ├── dashboard/page.js
│   │   ├── login/page.js
│   │   ├── register/page.js
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   ├── AuthForm.js
│   │   ├── BookCard.js
│   │   └── BookForm.js
│   ├── services/api.js
│   ├── next.config.mjs
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── controllers/
│   ├── middleware/auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Book.js
│   ├── routes/
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Local setup

### Prerequisites

- Node.js 22 LTS and npm
- MongoDB Community Server or MongoDB Atlas
- Git (for cloning the repository)
- MongoDB Compass (optional, for inspecting records)

Open a terminal in the project root after cloning or extracting the project.

### 1. Start MongoDB

For a local MongoDB installation, run the following in a separate terminal:

```bash
mkdir -p ~/mongodb/folio-data
mongod --dbpath ~/mongodb/folio-data --bind_ip 127.0.0.1 --port 27017
```

Keep this terminal running. If MongoDB is already running, reuse the existing instance. The `folio` database is created automatically when needed.

### 2. Configure and start the backend

```bash
cd backend
npm install
cp .env.example .env
openssl rand -hex 32
```

Set the following values in `backend/.env`, replacing the JWT placeholder with the generated secret:

```dotenv
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/folio
JWT_SECRET=replace-with-your-generated-secret
FRONTEND_URL=http://localhost:3000
```

```bash
npm run dev
```

The Express API runs at `http://127.0.0.1:5000`.

### 3. Configure and start the frontend

In a separate terminal, from the project root:

```bash
cd frontend
npm install
cp .env.example .env.local
```

Set `frontend/.env.local` to:

```dotenv
API_URL=http://127.0.0.1:5000
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), register an account and start adding books.

Never commit real `.env` or `.env.local` files. Use the provided `.env.example` files as templates.

## Architecture

```text
Browser → Next.js frontend → /api proxy → Express API → MongoDB
```

Next.js rewrites API requests to the Express backend, allowing the browser to use same-origin authentication cookies. Express handles authentication, validation and database operations. Mongoose models define the stored data.

## Database models

| Collection | Main fields |
| --- | --- |
| users | `_id`, `name`, `email`, `password` (bcrypt hash), timestamps |
| books | `_id`, `title`, `author`, `tags` (array), `status`, `user` (ObjectId reference), timestamps |

A user can own multiple books. Each book references its owner through the `user` field. Book listing, updates and deletion are scoped to the authenticated user.

## API endpoints

| Method | Endpoint | Purpose | Authentication |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Register user | No |
| POST | `/api/auth/login` | Sign in | No |
| POST | `/api/auth/logout` | Clear session cookie | No |
| GET | `/api/auth/me` | Current user | Yes |
| GET | `/api/books` | List own books | Yes |
| POST | `/api/books` | Create book | Yes |
| PUT | `/api/books/:id` | Update own book | Yes |
| DELETE | `/api/books/:id` | Delete own book | Yes |

## Authentication and security

Passwords are hashed using bcrypt with cost factor 12. JWT sessions expire after one day and are stored in HTTP-only cookies with SameSite=Lax and Secure enabled in production. Protected book routes require authentication; update and delete operations constrain both book ID and owner ID. The backend validates inputs and checks the origin of browser mutation requests.

## Testing and production build

Local manual testing was reported complete across 28 checklist items covering authentication, book CRUD, filters, database and security, and responsive UI. MongoDB user and book records, bcrypt password storage and ownership references were inspected. An unauthenticated request to `/api/auth/me` returned HTTP 401. These are manual checks, not an automated test suite or independent security audit.

The Next.js production build completed successfully, including compilation, linting, type checks and static page generation.

To reproduce the build, run inside `frontend/`:

```bash
npm run build
npm start
```

Keep the backend and database running when testing the production frontend.

## Deployment plan

1. Create a MongoDB Atlas database and configure database access for the backend.
2. Deploy the `backend` directory as a Render web service using `npm install` and `npm start`.
3. Configure Render environment variables: `MONGODB_URI`, a fresh `JWT_SECRET`, `FRONTEND_URL` (the exact deployed frontend origin) and `NODE_ENV=production`. Use the hosting service's assigned port.
4. Deploy the `frontend` directory to Vercel with `API_URL` set to the deployed backend HTTPS URL.
5. Verify registration, login, logout, book operations, filters and user isolation on the live application.
6. Update the project links above with the actual repository and deployed URL.

Deployment and live verification are pending.

## Limitations and future improvements

- No automated integration test suite is documented.
- Production hardening could include authentication rate limiting, monitoring and token revocation. Logout clears the cookie but does not revoke an already copied JWT.
- Future enhancements could include reading goals, reading history and collection export.