# QnA Forum API
a RESTful API for a Simple Q&A Forum application that helps users ask questions and participate in discussions. This system requires authentication and must ensure that users are only authorized to update or delete the threads (questions) they created themselves.

## Features
- registry/login
- user profile
- Threads CRUD
- Authentication bearer 
- Jwt auth guard
- one to many user relation with threads

## Tech Stack
- Framework         : NestJS
- Database          : PostgreSQL, Prisma ORM
- Deploy            : Neon (DB)
- API Documentation : Swagger (/api-docs)

## Setup
1. git clone
2. npm install
3. copy .env.example to .env, then fill DATABASE_URL, JWT_SECRET, and its port
4. npx prisma migrate dev -> npx prisma db seed
5. npm run start:dev

## API Endpoints
Base URL: `http://localhost:3000/api` (Swagger UI: `/api-docs`). Endpoints marked "Yes" in the Auth column require the header `Authorization: Bearer <access_token>`.

| Method | Endpoint | Auth | Description | Status codes |
|--------|----------|------|-------------|--------------|
| POST | `/auth/register` | No | Register a new user | 201, 400, 409 |
| POST | `/auth/login` | No | Log in and receive an `access_token` | 200, 400, 401 |
| GET | `/users/:id` | Yes | View a user profile | 200, 401, 404 |
| GET | `/threads` | No | List all threads | 200 |
| GET | `/threads/my-threads` | Yes | List threads of the logged-in user | 200, 401 |
| GET | `/threads/:id` | No | Get thread details by id | 200, 404 |
| POST | `/threads` | Yes | Create a new thread | 201, 400, 401 |
| PUT | `/threads/:id` | Yes (owner only) | Update a thread | 200, 400, 401, 403, 404 |
| DELETE | `/threads/:id` | Yes (owner only) | Delete a thread | 200, 401, 403, 404 |

## API Documentation (Swagger Screenshots)
Screenshots are stored in `docs/screenshots/`. Each endpoint shows the URL and method, the required request body / headers / parameters, and the expected success and error responses.

### 1. Register: `POST /api/auth/register`
| Item | Detail |
|------|--------|
| Auth | None |
| Body | `username` (string), `email` (valid email), `password` (min 8 chars) |

| Response | Screenshot |
|----------|------------|
| 201 Created | ![register 201](docs/screenshots/01-register-201.png) |
| 400 Bad Request (empty input / invalid email) | ![register 400](docs/screenshots/01-register-400.png) |
| 409 Conflict (email already registered) | ![register 409](docs/screenshots/01-register-409.png) |

### 2. Login: `POST /api/auth/login`
| Item | Detail |
|------|--------|
| Auth | None |
| Body | `email` (valid email), `password` (string) |

| Response | Screenshot |
|----------|------------|
| 200 OK (returns `access_token`) | ![login 200](docs/screenshots/02-login-200.png) |
| 400 Bad Request (empty input / invalid email) | ![login 400](docs/screenshots/02-login-400.png) |
| 401 Unauthorized (invalid credentials) | ![login 401](docs/screenshots/02-login-401.png) |

### 3. Get User Profile: `GET /api/users/:id`
| Item | Detail |
|------|--------|
| Auth | Bearer token |
| Path param | `id` (user id) |

| Response | Screenshot |
|----------|------------|
| 200 OK | ![user 200](docs/screenshots/03-user-200.png) |
| 401 Unauthorized (missing / invalid token) | ![user 401](docs/screenshots/03-user-401.png) |
| 404 Not Found | ![user 404](docs/screenshots/03-user-404.png) |

### 4. List All Threads: `GET /api/threads`
| Item | Detail |
|------|--------|
| Auth | None |

| Response | Screenshot |
|----------|------------|
| 200 OK | ![threads 200](docs/screenshots/04-threads-200.png) |

### 5. List My Threads: `GET /api/threads/my-threads`
| Item | Detail |
|------|--------|
| Auth | Bearer token |

| Response | Screenshot |
|----------|------------|
| 200 OK | ![my-threads 200](docs/screenshots/05-my-threads-200.png) |
| 401 Unauthorized | ![my-threads 401](docs/screenshots/05-my-threads-401.png) |

### 6. Get Thread Detail: `GET /api/threads/:id`
| Item | Detail |
|------|--------|
| Auth | None |
| Path param | `id` (thread id) |

| Response | Screenshot |
|----------|------------|
| 200 OK | ![thread detail 200](docs/screenshots/06-thread-detail-200.png) |
| 404 Not Found | ![thread detail 404](docs/screenshots/06-thread-detail-404.png) |

### 7. Create Thread: `POST /api/threads`
| Item | Detail |
|------|--------|
| Auth | Bearer token |
| Body | `title` (string, not empty), `content` (string, not empty) |

| Response | Screenshot |
|----------|------------|
| 201 Created | ![create thread 201](docs/screenshots/07-create-thread-201.png) |
| 400 Bad Request (empty input) | ![create thread 400](docs/screenshots/07-create-thread-400.png) |
| 401 Unauthorized | ![create thread 401](docs/screenshots/07-create-thread-401.png) |

### 8. Update Thread: `PUT /api/threads/:id`
| Item | Detail |
|------|--------|
| Auth | Bearer token (thread owner only) |
| Path param | `id` (thread id) |
| Body | `title` (optional), `content` (optional) |

| Response | Screenshot |
|----------|------------|
| 200 OK (by the owner) | ![update thread 200](docs/screenshots/08-update-thread-200.png) |
| 401 Unauthorized | ![update thread 401](docs/screenshots/08-update-thread-401.png) |
| 403 Forbidden (not the owner) | ![update thread 403](docs/screenshots/08-update-thread-403.png) |
| 404 Not Found | ![update thread 404](docs/screenshots/08-update-thread-404.png) |

### 9. Delete Thread: `DELETE /api/threads/:id`
| Item | Detail |
|------|--------|
| Auth | Bearer token (thread owner only) |
| Path param | `id` (thread id) |

| Response | Screenshot |
|----------|------------|
| 200 OK (by the owner) | ![delete thread 200](docs/screenshots/09-delete-thread-200.png) |
| 401 Unauthorized | ![delete thread 401](docs/screenshots/09-delete-thread-401.png) |
| 403 Forbidden (not the owner) | ![delete thread 403](docs/screenshots/09-delete-thread-403.png) |
| 404 Not Found | ![delete thread 404](docs/screenshots/09-delete-thread-404.png) |

## ERD Diagram
![erd](docs/screenshots/erd.png)
