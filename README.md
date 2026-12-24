# BlogSphere — Full-Stack Blogging Platform

🚀 **Live Demo:** https://blog-sphere-frontend-five.vercel.app/

A full-stack blogging platform built with React, FastAPI, and PostgreSQL.

## Live Application

Visit BlogSphere: https://blog-sphere-frontend-five.vercel.app/


# BlogSphere — Full-Stack Blogging Platform

BlogSphere is a full-stack blogging application where users can register, authenticate, create articles, manage their posts, and explore published content.

Built with React, FastAPI, and PostgreSQL, this project demonstrates practical full-stack software engineering concepts.

## Features

- User registration and login.
- JWT-based authentication.
- Secure password hashing using Argon2.
- Create, edit, and delete blog posts.
- Draft and published post management.
- Public blog listing and individual article pages.
- User-specific post management.
- Search and pagination support in the backend.
- Protected routes and authorization.
- Database migrations using Alembic.
- API documentation through Swagger UI.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| Authentication | JWT, OAuth2 Bearer |
| Password Security | Argon2 |
| Testing | Pytest |
| Version Control | Git, GitHub |

## Project Architecture

React Frontend → FastAPI REST API → SQLAlchemy ORM → PostgreSQL Database

## Project Structure

```text
BlogSphere/
├── backend/
│   ├── alembic/
│   ├── app/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── utils/
│   │   ├── config.py
│   │   ├── database.py
│   │   └── main.py
│   ├── conftest.py
│   ├── requirements.txt
│   └── alembic.ini
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd BlogSphere
```

### 2. Backend setup

```bash
cd backend

python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory.

```env
DB_USER=postgres
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5433
DB_NAME=blogsphere_db

JWT_SECRET_KEY=your_secure_random_secret
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Use your own credentials and a securely generated JWT secret. Never commit the real `.env` file.

### 4. Database migrations

Ensure PostgreSQL is running and the configured database exists.

Run:

```bash
alembic upgrade head
```

### 5. Start the backend

```bash
uvicorn app.main:app --reload
```

Backend: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### 6. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## Running Tests

From the backend directory:

```bash
pytest -v --tb=short --ignore=.venv
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Authenticate a user |
| GET | `/auth/me` | Get current user |
| POST | `/posts/` | Create a post |
| GET | `/posts/` | Get authenticated user's posts |
| GET | `/posts/public` | List published posts |
| GET | `/posts/public/{post_id}` | View a published article |
| GET | `/posts/{post_id}` | View an owned post |
| PUT | `/posts/{post_id}` | Update a post |
| DELETE | `/posts/{post_id}` | Delete a post |

## Learning Objectives

This project was developed to gain practical experience with:

- REST API development.
- Full-stack application architecture.
- Relational database design.
- Authentication and authorization.
- Dependency injection.
- Input validation and error handling.
- Database migrations.
- Automated testing.
- Git and GitHub workflows.

## Future Improvements

- Docker and Docker Compose.
- Automated CI/CD workflows.
- Production deployment.
- Login rate limiting.
- Improved automated API integration tests.

## Project Status

Core frontend and backend functionality implemented. Production deployment and additional infrastructure improvements are planned.

## License

This project is available for educational and portfolio purposes.