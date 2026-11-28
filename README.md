 <div align="center">

# 🔗 URL Shortener

### Shorten Links. Track Engagement. Manage Smarter.

A full-stack URL shortening and link management platform featuring secure authentication, instant URL redirection, custom aliases, and analytics.

Built with **React, Node.js, Express, PostgreSQL, and Redis**, the platform provides an efficient and responsive experience for creating, managing, and tracking shortened URLs.

<br/>

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-Caching%20%26%20Rate%20Limiting-DC382D?style=flat-square&logo=redis&logoColor=white)

<br/>

**One Link. Complete Control. Meaningful Analytics.**

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Key Highlights](#-key-highlights)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Overview](#-api-overview)
- [Security & Engineering Considerations](#-security--engineering-considerations)
- [Available Scripts](#-available-scripts)
- [Future Improvements](#-future-improvements)
- [What I Learned](#-what-i-learned)

---

## 🚀 Overview

**URL Shortener** is a full-stack web application that transforms long, complicated URLs into short, shareable links while providing centralized link management and engagement analytics.

The platform allows users to generate short URLs, manage their existing links, monitor click activity, and access analytics through an interactive dashboard.

Unlike a basic URL shortening service, this application combines authentication, premium custom aliases, PostgreSQL-backed persistence, and Redis-powered request management into a unified platform.

The backend follows a modular architecture with dedicated controllers, repositories, middleware, and database migrations to maintain separation of concerns and simplify future development.

---

## ✨ Key Highlights

<table>
<tr>
<td width="50%">

### 🔗 Smart URL Shortening

Convert long URLs into compact, shareable links with unique short identifiers.

</td>
<td width="50%">

### 📊 Link Analytics

Monitor click activity and explore link performance through an analytics dashboard.

</td>
</tr>
<tr>
<td width="50%">

### 🔐 Secure Authentication

JWT-based authentication with password hashing and protected application routes.

</td>
<td width="50%">

### ⚡ Redis Integration

Use Redis for rate limiting and logout-token revocation.

</td>
</tr>
<tr>
<td width="50%">

### 🗄️ PostgreSQL Persistence

Store user accounts, shortened URLs, and analytics using a relational database.

</td>
<td width="50%">

### 🎯 Custom URL Aliases

Allow eligible premium users to personalize their short URL identifiers.

</td>
</tr>
</table>

---

## 🎯 Features

### 1. 🔗 URL Shortening & Redirection

- **Automatic Short Code Generation:** Generate unique identifiers for submitted URLs.
- **Instant Redirection:** Redirect visitors to their original destination using a short URL.
- **Short Link Generation:** Create compact URLs that are easy to share.
- **Persistent Storage:** Store URL information in PostgreSQL.
- **Unique Identification:** Maintain unique short codes for generated links.

### 2. 🔐 Authentication & User Management

- **User Registration:** Create an account to access personalized functionality.
- **User Login:** Authenticate users through secure credentials.
- **JWT Authentication:** Generate and verify JSON Web Tokens.
- **Protected Routes:** Restrict private application functionality to authenticated users.
- **Password Hashing:** Securely hash passwords using bcrypt.
- **Profile Management:** Access and manage user profile information.
- **Logout Token Revocation:** Use Redis-backed token revocation where implemented.

### 3. 📊 Analytics Dashboard

- **Click Tracking:** Record engagement with shortened URLs.
- **Analytics Overview:** View link performance information.
- **Daily Analytics:** Maintain daily click analytics in PostgreSQL.
- **Visual Reports:** Explore available analytics through dashboard charts.
- **Performance Monitoring:** Identify how shortened links perform over time.

### 4. 🔗 Link Management

- **My Links:** View previously generated shortened URLs.
- **Link Organization:** Access existing links from a centralized interface.
- **URL Deletion:** Remove links that are no longer required.
- **Short Link Access:** Copy and share generated URLs.
- **Link Tracking:** Access analytics associated with managed links.

### 5. 🎯 Custom URL Aliases

- **Personalized Identifiers:** Create memorable short URL identifiers.
- **Premium Access:** Restrict custom alias functionality to eligible premium users.
- **Readable URLs:** Make short links easier to recognize and share.

### 6. 🚦 Rate Limiting & Request Management

- **Redis-Backed Rate Limiting:** Control excessive incoming requests.
- **User Rate Limiting:** Apply rate-limiting controls to user-related operations.
- **Token Revocation:** Support logout-token revocation using Redis.
- **Request Protection:** Help reduce abusive or excessive API requests.
---

## 🧰 Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| Vite 8 | Frontend development and build tooling |
| JavaScript | Application logic |
| Tailwind CSS 4 | Utility-first styling |
| React Router 7 | Client-side navigation |
| Axios | HTTP requests and API communication |
| Recharts | Analytics visualization |
| Lucide React | Interface icons |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | Backend framework and REST API |
| PostgreSQL | Relational database |
| node-postgres (`pg`) | PostgreSQL connection pooling and queries |
| JWT | Authentication |
| bcrypt | Password hashing |
| Redis | Rate limiting and token revocation |
| dotenv | Environment variable management |
| CORS | Cross-origin request configuration |

### Database & Infrastructure

| Component | Responsibility |
|---|---|
| PostgreSQL | Persistent users, URLs, and analytics data |
| Redis | Rate limiting and logout-token revocation |
| SQL Migrations | Versioned database schema management |
| Repository Layer | Database access and query separation |

---

## 🏗️ System Architecture

The application follows a modular client-server architecture. The React frontend communicates with the Express backend through HTTP APIs, while the backend interacts with PostgreSQL and Redis for persistent storage and request management.

<div align="center">

```mermaid
flowchart TB
    U["User / Browser"]

    subgraph FRONTEND["Frontend - React + Vite"]
        UI["React Application"]
        AUTH["Authentication"]
        DASH["Dashboard"]
        ANALYTICS["Analytics"]
        LINKS["Link Management"]
    end

    subgraph BACKEND["Backend - Node.js + Express"]
        API["Express REST API"]
        MW["Middleware"]
        CTRL["Controllers"]
        REPO["Repository Layer"]
        URL["URL Redirection"]
    end

    PG[("PostgreSQL")]
    REDIS[("Redis")]

    U --> UI
    UI --> AUTH
    UI --> DASH
    UI --> ANALYTICS
    UI --> LINKS

    UI <-->|"HTTP / JSON"| API

    API --> MW
    MW --> CTRL
    CTRL --> REPO
    CTRL --> URL

    REPO <-->|"SQL Queries"| PG
    CTRL <-->|"Redis Operations"| REDIS
    URL --> PG
    URL --> U
```

</div>

### Main Communication Flows

| Flow | Communication | Responsibility |
|---|---|---|
| Authentication | React → Express → PostgreSQL | User registration, login, and account operations |
| URL Creation | React → Express → PostgreSQL | Generate and persist shortened URLs |
| URL Redirection | Browser → Express → PostgreSQL | Resolve short codes and redirect visitors |
| Analytics | React → Express → PostgreSQL | Retrieve link performance information |
| Rate Limiting | Express → Redis | Manage request limits |
| Token Revocation | Express → Redis | Manage revoked authentication tokens |

---

## ⚙️ How It Works

### 1. User Authentication

Users register or log in through the frontend. The backend validates credentials, uses bcrypt for password verification, and issues JWT tokens for authenticated access.

### 2. URL Submission

The authenticated user submits a long URL through the URL shortening interface.

### 3. Short Code Generation

The backend processes the submitted URL and generates a unique short identifier.

### 4. Database Persistence

The URL information is stored in PostgreSQL through the repository layer using database queries.

### 5. Short URL Access

When a visitor opens the generated short URL, the backend extracts the short code and retrieves its corresponding original URL.

### 6. URL Redirection

The backend redirects the visitor to the original destination.

### 7. Analytics Collection

The application records available click activity and maintains analytics information in PostgreSQL for dashboard reporting.

### 8. Redis Request Management

Redis supports rate-limiting operations and logout-token revocation to help manage application security and request behavior.

---

## 🗄️ Database Design

The application uses PostgreSQL as its primary persistent database.

The database schema is managed through versioned SQL migration files.

### Database Components

| Component | Responsibility |
|---|---|
| Users | Stores user account and authentication information |
| URLs | Stores original URLs, short codes, and ownership information |
| Daily Analytics | Maintains aggregated click-tracking information |
| Redis | Supports rate limiting and revoked-token management |

### Database Migration

The initial PostgreSQL schema is maintained in:

```text
backend/
└── migrations/
    └── 001_initial_schema.sql
```

The migration runner is available at:

```text
backend/scripts/runMigrations.js
```

Execute migrations using:

```bash
npm run db:migrate
```

This initializes the database schema required by the application.

---

## 📁 Project Structure

```text
URL_Shortner/
│
├── backend/
│   │
│   ├── config/
│   │   ├── postgres.js          # PostgreSQL connection pool
│   │   └── redis.js             # Redis configuration
│   │
│   ├── controllers/
│   │   ├── analysisControllers.js
│   │   ├── urlControllers.js
│   │   └── userControllers.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js    # Authentication middleware
│   │
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   │
│   ├── repositories/
│   │   ├── analysisRepository.js
│   │   ├── urlRepository.js
│   │   └── userRepository.js
│   │
│   ├── rateLimiter/
│   │   └── userRateLimiter.js
│   │
│   ├── routes/
│   │   └── userRoutes.js
│   │
│   ├── scripts/
│   │   └── runMigrations.js
│   │
│   ├── utils/
│   │   └── ids.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   │   └── api.js
│   │   ├── pages/
│   │   │   ├── Analytics.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Faqs.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── MyLinks.jsx
│   │   │   ├── Pricing.jsx
│   │   │   └── Profile.jsx
│   │   ├── App.jsx
│   │   └── ...
│   │
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/)
- [PostgreSQL](https://www.postgresql.org/download/)
- [Redis](https://redis.io/)

You will also need a configured PostgreSQL database and a running or accessible Redis instance.

### 1. Clone the Repository

```bash
git clone https://github.com/iambadal/URL_Shortner.git

cd URL_Shortner
```

### 2. Configure PostgreSQL

Open pgAdmin or your PostgreSQL terminal.

Create the application database:

```sql
CREATE DATABASE url_shortener;
```

Ensure you know your PostgreSQL username, password, host, and port.

### 3. Configure the Backend

Open a terminal:

```powershell
cd backend

npm install

Copy-Item .env.example .env
```

Open `backend/.env` and configure the environment variables.

### 4. Configure Backend Environment Variables

```env
PORT=5000
NODE_ENV=development

FRONTEND_URL=http://localhost:5173

DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/url_shortener
PG_POOL_MAX=10

JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d

REDIS_USERNAME=default
REDIS_PASSWORD=your_redis_password
REDIS_HOST=your_redis_host
REDIS_PORT=6379
```

Replace the placeholder values with your actual PostgreSQL, Redis, and JWT configuration.

**JWT Secret Generation:**

Generate a secure random JWT secret using Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Use the generated value for `JWT_SECRET`.

### 5. Run Database Migrations

From the `backend` directory:

```bash
npm run db:migrate
```

This executes the configured SQL migration scripts and initializes the PostgreSQL schema.

### 6. Start the Backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 7. Configure the Frontend

Open another terminal from the project root:

```powershell
cd frontend

npm install

Copy-Item .env.example .env
```

Configure `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SHORT_URL_BASE=http://localhost:5000/api
```

### 8. Start the Frontend

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

### 9. Access the Application

Open your browser:

```text
http://localhost:5173
```

You can now register, log in, create shortened URLs, manage links, and explore the available analytics functionality.

---

## 🔌 API Overview

The backend exposes REST API route groups for different application modules.

| Endpoint | Purpose |
|---|---|
| `/api/user` | User authentication and profile management |
| `/api/url` | URL creation and management |
| `/api/analysis` | Analytics and click-tracking data |
| `/api/:shortCode` | Short URL redirection |
| `/health` | Backend health check |

**Local Backend Base URL:**

```text
http://localhost:5000
```

The exact HTTP methods, request payloads, and response structures are defined by the backend route and controller implementations.

---

## 🔐 Security & Engineering Considerations

The application incorporates several security and backend engineering practices.

### Authentication & Authorization

- JWT-based authentication.
- Protected backend routes.
- Password hashing using bcrypt.
- Token validation through authentication middleware.

### Database Security

- PostgreSQL connection pooling.
- Parameterized SQL queries through the repository layer.
- Environment-based database credentials.
- Version-controlled SQL migrations.

### Redis Integration

- Redis-backed rate limiting.
- Logout-token revocation support.
- Externalized Redis connection configuration.

### Environment Security

- Sensitive credentials stored in environment variables.
- Separate frontend and backend configuration.
- Private backend credentials excluded from Git.

**Important:** Never commit `.env` files, database passwords, Redis credentials, JWT secrets, or other sensitive configuration to GitHub.

Frontend environment variables prefixed with `VITE_` are exposed to the browser. Never place private credentials in them.

---

## 📜 Available Scripts

### Backend (`backend/`)

| Command | Description |
|---|---|
| `npm install` | Install backend dependencies |
| `npm run dev` | Start the backend development server |
| `npm run db:migrate` | Execute database migrations |

### Frontend (`frontend/`)

| Command | Description |
|---|---|
| `npm install` | Install frontend dependencies |
| `npm run dev` | Start Vite development server |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run frontend linting |

---

## ☁️ Deployment

The application supports separate frontend and backend deployments.

### Deployment Workflow

1. Deploy the backend to a Node.js-compatible hosting platform.
2. Provision a PostgreSQL database.
3. Configure a Redis instance accessible to the backend.
4. Configure backend environment variables.
5. Set `FRONTEND_URL` to the deployed frontend origin.
6. Deploy the frontend to a static hosting platform.
7. Update `VITE_API_BASE_URL` with the deployed backend API URL.
8. Update `VITE_SHORT_URL_BASE` with the deployed backend URL used for short-link redirection.
9. Verify CORS configuration and application connectivity.

### Production Configuration

Ensure that:

- PostgreSQL is accessible from the deployed backend.
- Redis connectivity is properly configured.
- JWT secrets are securely generated.
- Frontend and backend URLs are correctly configured.
- HTTPS is enabled for public application endpoints.

---

## 🔮 Future Improvements

Potential areas for further development:

- [ ] QR code generation for shortened URLs.
- [ ] URL expiration and scheduled deactivation.
- [ ] Advanced geographic and device analytics.
- [ ] Bulk URL generation.
- [ ] Link export functionality.
- [ ] Improved malicious URL detection.
- [ ] Advanced user subscription management.
- [ ] Custom domain support.
- [ ] Automated testing and CI/CD integration.
- [ ] Advanced analytics filtering and reporting.

---

## 🧠 What I Learned

Developing this project provided practical experience in:

- Building a full-stack application using React, Node.js, and Express.
- Designing and implementing RESTful APIs.
- Migrating application persistence from MongoDB to PostgreSQL.
- Working with relational database schemas and SQL migrations.
- Implementing a repository pattern for database access.
- Managing PostgreSQL connection pools using `pg`.
- Implementing JWT-based authentication.
- Securing user passwords using bcrypt.
- Integrating Redis for rate limiting and token revocation.
- Managing application configuration through environment variables.
- Building responsive dashboards and reusable React components.
- Connecting frontend applications with backend services.
- Structuring backend applications using controllers, repositories, middleware, and routes.

---

## 👨‍💻 Author

<div align="center">

### Badal Pujhari

B.Tech — Computer Science and Engineering

[![GitHub](https://img.shields.io/badge/GitHub-iambadal-181717?style=for-the-badge&logo=github)](https://github.com/iambadal)

[![Repository](https://img.shields.io/badge/Project-URL%20Shortener-4169E1?style=for-the-badge&logo=github)](https://github.com/iambadal/URL_Shortner)

</div>

---

<div align="center">

### 🔗 URL Shortener

**Shorten Links. Track Engagement. Manage Smarter.**

Built with ❤️ by Badal Pujhari.

⭐ If you find this project interesting, consider giving it a star!

</div>
