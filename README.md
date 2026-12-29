# Tutoring System

A full-stack tutoring reservation platform with separate **Student** and **Tutor** workflows, built with **Java 21 / Spring Boot**, **PostgreSQL**, and **React / Vite**.

Users can register and sign in with JWT authentication, browse and filter tutors by subject, book lessons with automatic price calculation, track upcoming lessons on an interactive calendar, manage lesson statuses, view monthly statistics, and update their profile or password.

---

## Live Demo

- **Frontend (Vercel):** `https://tutoring-system-phi.vercel.app` 
- **Backend health check (Render):** `https://tutoring-system-vrz2.onrender.com/api/health` 
> **Note:** The backend runs on Render's free tier, so the first request after inactivity may take **30–60 seconds** while the service wakes up.

### Demo Accounts

The database is automatically seeded on first startup via `DataInitializer` with dynamic dates relative to the current day:

| Role | Email | Password |
| --- | --- | --- |
| Student | `student@test.pl` | `password123` |
| Tutor (Math & Physics) | `jan.matma@test.pl` | `password123` |
| Tutor (English & Polish) | `anna.english@test.pl` | `password123` |
| Tutor (Chemistry & Biology) | `piotr.chemia@test.pl` | `password123` |

---

## Screenshots


![Login Page](docs/login.png)

![Student Dashboard](docs/studentdashboard.png)

![Student Lessons Calendar](docs/mylessonspage.png)

![Tutor Dashboard](docs/tutordashboard.png)

![Settings Page](docs/settingspage.png)

![Profile Page](docs/profilepage.png)

![Register Page](docs/register.png)


---

## Key Features

### Authentication & Roles
- Role-based registration and login (`STUDENT`, `TUTOR`) with BCrypt password hashing and JWT authentication (`Authorization: Bearer <token>`).
- Protected frontend routes and automatic home redirect (`/`) based on authentication state and role.
- Role-aware navigation menu (`UserMenu`).

### Student Workflow
- Browse tutors and filter them by subject (`MATEMATYKA`, `JĘZYK_POLSKI`, `JĘZYK_ANGIELSKI`, `HISTORIA`, `BIOLOGIA`, `GEOGRAFIA`, `FIZYKA`, `CHEMIA`).
- Book lessons in a modal dialog with automatic price calculation based on duration and tutor's hourly rate.
- Sidebar calendar highlighting days with scheduled lessons and linking to `/my-lessons`.
- Dedicated **My Lessons** page (`/my-lessons`) with a calendar, daily lesson details, cancellation, upcoming lessons list, and monthly stats (upcoming count, hours, total cost).

### Tutor Workflow
- Dedicated **Tutor Dashboard** (`/tutor`) with a sticky calendar highlighting days with pending requests.
- Pending lessons section (**Do akceptacji**) with one-click accept (`CONFIRMED`) and cancel (`CANCELLED`) actions.
- Monthly summary stats: upcoming confirmed lessons, hours taught, monthly income, and pending request count.

### Profile & Settings
- **Profile page** (`/profile`) showing role-specific details (`educationLevel` for students; `subjects` and `hourlyRate` for tutors).
- **Settings page** (`/ustawienia`) for editing profile fields, toggling tutor subjects with chips, and changing password (empty password leaves the existing hash intact).
- Reusable animated **Toast** notifications for errors and confirmations.

---

## Tech Stack

**Backend**
- Java 21, Spring Boot 4
- Spring Security & JWT (`jjwt` 0.12.6)
- Spring Data JPA / Hibernate (`JOINED` inheritance: `User` → `Student`, `Tutor`)
- PostgreSQL 16
- Maven, Lombok, Docker (multi-stage build)

**Frontend**
- React 19, Vite 8
- React Router 7
- Axios (with JWT request interceptor)
- `react-calendar`, Radix UI Dropdown Menu, `lucide-react`

**Deployment**
- Frontend: **Vercel** (`vercel.json` SPA rewrites)
- Backend: **Render** (`backend/Dockerfile`)
- Database: **Neon** (managed PostgreSQL)

---

## Project Structure

```text
tutoring-system/
├── backend/
│   ├── src/main/java/com/classes/tutoring_system/
│   │   ├── controller/     # REST controllers (Auth, Student, Tutor, Lesson, Health)
│   │   ├── dto/            # Request/response DTOs & summaries
│   │   ├── entities/       # JPA entities (User, Student, Tutor, Lesson)
│   │   ├── enums/          # Role, Subject, Status
│   │   ├── Jwt/            # JWT service, auth filter, entry point, security beans
│   │   ├── repositories/   # Spring Data JPA repositories
│   │   ├── service/        # Business logic
│   │   ├── DataInitializer.java
│   │   └── SecurityConfig.java
│   ├── src/main/resources/application.properties
│   ├── docker-compose.yml  # Local PostgreSQL on port 5433
│   ├── Dockerfile          # Multi-stage production image
│   └── pom.xml
└── tutoring-frontend/
    ├── src/
    │   ├── components/     # Navbar, UserMenu, StudentDashboard, TutorDashboard, Toast, ProtectedRoute
    │   ├── pages/          # LoginPage, RegisterPage, StudentLessonsPage, ProfilePage, SettingsPage
    │   └── services/       # Axios client + auth, student, tutor, lesson API wrappers
    ├── vercel.json
    └── package.json
```

---

## REST API Overview

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Health check | Public |
| `POST` | `/api/auth/login` | Sign in and receive JWT + user info | Public |
| `POST` | `/api/students` | Register a student | Public |
| `GET` | `/api/students/{id}` | Get student by ID | JWT |
| `PUT` | `/api/students/{id}` | Update student profile / password | JWT |
| `DELETE` | `/api/students/{id}` | Delete student account | JWT |
| `POST` | `/api/tutors` | Register a tutor | Public |
| `GET` | `/api/tutors` | List all tutors | Public |
| `GET` | `/api/tutors/{id}` | Get tutor by ID | JWT |
| `PUT` | `/api/tutors/{id}` | Update tutor profile / password | JWT |
| `DELETE` | `/api/tutors/{id}` | Delete tutor account | JWT |
| `POST` | `/api/lesson` | Create a lesson booking | JWT |
| `GET` | `/api/lesson/{id}` | Get lesson by ID | JWT |
| `PUT` | `/api/lesson/{id}` | Update lesson | JWT |
| `DELETE` | `/api/lesson/{id}` | Delete lesson | JWT |
| `GET` | `/api/lesson/student/{studentId}` | List lessons for a student | JWT |
| `GET` | `/api/lesson/tutor/{tutorId}` | List lessons for a tutor | JWT |
| `PATCH` | `/api/lesson/{id}/status?status=` | Update lesson status (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`) | JWT |

---

## Running Locally

### Prerequisites
- Java 21
- Docker & Docker Compose
- Node.js 18+ and npm

### 1. Start PostgreSQL
```bash
cd backend
docker compose up -d
```
PostgreSQL starts on `localhost:5433` with database `tutoring` (`postgres` / `postgres`).

### 2. Start the Backend
From the repository root (or inside IntelliJ):
```bash
./mvnw -f backend/pom.xml spring-boot:run
```
*(On Windows: `.\mvnw.cmd -f backend\pom.xml spring-boot:run`)*

The API runs on `http://localhost:8080`.

### 3. Start the Frontend
```bash
cd tutoring-frontend
npm install
npm run dev
```
The app runs on `http://localhost:5173`.

---

## Environment Variables

### Backend (`backend/src/main/resources/application.properties`)
| Variable | Default (local) | Description |
| --- | --- | --- |
| `PORT` | `8080` | Server port |
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://localhost:5433/tutoring` | PostgreSQL JDBC URL |
| `SPRING_DATASOURCE_USERNAME` | `postgres` | Database username |
| `SPRING_DATASOURCE_PASSWORD` | `postgres` | Database password |
| `SHOW_SQL` | `true` | Enable Hibernate SQL logging (`false` in production) |
| `JWT_SECRET` | *(local dev fallback)* | Base64-encoded HMAC secret (use a newly generated key in production) |
| `JWT_EXPIRATION` | `86400000` | Token expiration in milliseconds (default: 24h) |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173` | Comma-separated allowed frontend origins |

### Frontend (`tutoring-frontend/src/services/api.js`)
| Variable | Default (local) | Description |
| --- | --- | --- |
| `VITE_API_URL` | `http://localhost:8080` | Backend base URL |

---

## Planned Improvements

- Enforce resource ownership and role checks on backend endpoints (e.g. users can only edit/delete their own account, and only tutors can confirm their lessons).
- Add bean validation (`@Valid`) and a global `@RestControllerAdvice` for structured `400` / `403` / `404` error responses.
- Separate password change into a dedicated endpoint requiring the current password.
- Add unit and integration tests (JUnit 5 + Mockito) for services and controllers.
- Add account deletion confirmation modal in Settings.
- Prevent double-booking overlapping lesson times.
- Improve mobile responsiveness and migrate global CSS to CSS Modules.
