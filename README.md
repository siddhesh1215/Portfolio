# Siddhesh Katale — 3D Developer Portfolio (Frontend + Spring Boot Backend)

A dark-themed, responsive 3D developer portfolio with a **React + TypeScript + Three.js** frontend and a **Java 21 + Spring Boot** backend for contact form handling, validation, rate limiting, CORS protection, and SMTP email notifications.

---

## Technology Stack

### Frontend
- **React 18**, **TypeScript**, **Vite**
- **Tailwind CSS**
- **Three.js**, **React Three Fiber**, **Drei** (lazy-loaded 3D hero scene)
- **Framer Motion** & **Lucide React**

### Backend (`backend/`)
- **Java 21** & **Spring Boot 3.4.10**
- **Spring Web**, **Spring Validation**, **Spring Boot Mail** (`JavaMailSender`)
- **Maven** (with `mvnw` / `mvnw.cmd` wrapper) & **Lombok**
- **JUnit 5** & **Spring MockMvc**

---

## Folder Structure

```text
d:\Portfolio\
├── public/
│   └── resume/
│       └── README.txt                     # Place Siddhesh-Katale-Resume.pdf here
├── src/
│   ├── components/
│   │   ├── icons/LeetCodeIcon.tsx         # Brand icon for LeetCode
│   │   ├── SocialIconBar.tsx              # Reusable social links (GitHub, LeetCode, LinkedIn, Email)
│   │   ├── Hero.tsx, About.tsx, Skills.tsx, Experience.tsx, Projects.tsx, ...
│   │   ├── Contact.tsx                    # Validated contact form wired to Spring Boot API
│   │   ├── Scene3D.tsx                    # Interactive 3D orbital centerpiece
│   │   └── Footer.tsx
│   ├── data/portfolio.ts                  # Centralized profile, project, repo, and resume config
│   ├── services/
│   │   ├── api.ts                         # Centralized HTTP client using VITE_API_BASE_URL
│   │   └── contactService.ts              # Contact & health API functions
│   ├── types/portfolio.ts
│   └── utils/actions.ts                   # Verified PDF download helper
├── backend/
│   ├── pom.xml
│   ├── mvnw / mvnw.cmd
│   ├── .env.example                       # Placeholder SMTP & CORS env vars
│   └── src/
│       ├── main/java/com/siddhesh/portfolio/
│       │   ├── PortfolioApplication.java
│       │   ├── config/ (CorsConfig, MailConfig, MailProperties)
│       │   ├── controller/ (ContactController, HealthController)
│       │   ├── dto/ (ContactRequest, ApiResponse)
│       │   ├── exception/ (GlobalExceptionHandler + custom exceptions)
│       │   └── service/ (ContactService, EmailService, RateLimitService)
│       ├── main/resources/application.yml
│       └── test/java/com/siddhesh/portfolio/
├── .env.example
├── .gitignore
└── README.md
```

---

## Running Locally

### 1. Run the Frontend

```powershell
cd d:\Portfolio
npm install
npm run dev
```

Frontend runs at **http://localhost:5173** (reads `VITE_API_BASE_URL` from `.env`; defaults locally to `http://localhost:8080`).

### 2. Run the Spring Boot Backend

First configure SMTP environment variables in PowerShell (see Gmail App Password section below), then start the backend:

```powershell
cd d:\Portfolio\backend
.\mvnw.cmd spring-boot:run
```

Backend runs at **http://localhost:8080**.

Or build and run the executable JAR:

```powershell
cd d:\Portfolio\backend
.\mvnw.cmd clean package
java -jar target\portfolio-backend-1.0.0.jar
```

---

## Resume PDF Setup

Place your actual resume PDF at:

```text
d:\Portfolio\public\resume\Siddhesh-Katale-Resume.pdf
```

All **Download Resume** buttons verify the file is a valid non-empty PDF and download it as `Siddhesh_Katale_Resume.pdf`. No fake or empty PDF is bundled in this repository.

---

## Environment Variables

### Frontend (`.env`)
Copy `.env.example` to `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080
```

### Backend (`backend/.env.example`)
Set these environment variables in your shell or hosting provider (never commit real secrets):

| Variable | Description | Example / Default |
|---|---|---|
| `PORT` | Backend server port | `8080` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed frontend origins | `http://localhost:5173,http://127.0.0.1:5173` |
| `MAIL_HOST` | SMTP host | `smtp.gmail.com` |
| `MAIL_PORT` | SMTP port (TLS/STARTTLS) | `587` |
| `MAIL_USERNAME` | SMTP username (your Gmail address) | `your-email@gmail.com` |
| `MAIL_PASSWORD` | 16-char **Gmail App Password** (NOT your regular password) | *(secret)* |
| `MAIL_FROM` | Sender address (matches Gmail account) | `your-email@gmail.com` |
| `PORTFOLIO_CONTACT_EMAIL` | Destination inbox for contact messages | `siddheshkatale1215@gmail.com` |
| `CONTACT_RATE_LIMIT_MAX` | Max requests per IP per window | `5` |
| `CONTACT_RATE_LIMIT_WINDOW_MINUTES` | Sliding-window duration in minutes | `15` |

### Gmail App Password Setup
1. Open your Google Account → **Security**.
2. Turn on **2-Step Verification** (required for App Passwords).
3. Go to **Security → App passwords**.
4. Create an App Password (e.g., named `Portfolio Backend`) and copy the generated 16-character password.
5. Set the environment variables in the PowerShell session where you run the backend:

```powershell
$env:MAIL_HOST="smtp.gmail.com"
$env:MAIL_PORT="587"
$env:MAIL_USERNAME="siddheshkatale1215@gmail.com"
$env:MAIL_PASSWORD="YOUR_16_CHAR_APP_PASSWORD"
$env:MAIL_FROM="siddheshkatale1215@gmail.com"
$env:PORTFOLIO_CONTACT_EMAIL="siddheshkatale1215@gmail.com"
cd d:\Portfolio\backend
.\mvnw.cmd spring-boot:run
```

---

## Backend API Documentation

### `GET /api/health`
Returns server and SMTP configuration status (never exposes credentials):

```json
{
  "status": "UP",
  "service": "portfolio-backend",
  "mailConfigured": true,
  "timestamp": "2026-12-20T11:30:00Z"
}
```

### `POST /api/contact`
Validates and forwards a contact message to `PORTFOLIO_CONTACT_EMAIL` with:
- Subject: `Portfolio Contact: <Visitor's Subject>`
- `Reply-To`: Visitor's email address
- Plain-text body containing Name, Email, Subject, Message, and IST timestamp

#### Request Body
```json
{
  "name": "John",
  "email": "john@example.com",
  "subject": "Job Opportunity",
  "message": "I would like to discuss a software engineering opportunity."
}
```

#### Validation Rules
- `name`: required, 2–100 chars
- `email`: required, valid email, max 150 chars
- `subject`: required, 3–150 chars
- `message`: required, 10–3000 chars

#### Responses
- `200 OK` — email delivered
- `400 Bad Request` — validation error (`errors` map) or malformed JSON
- `429 Too Many Requests` — rate limit exceeded (`Retry-After` header)
- `502 Bad Gateway` — SMTP delivery failure
- `503 Service Unavailable` — SMTP credentials not configured on server

---

## Running Tests

### Backend Tests
```powershell
cd d:\Portfolio\backend
.\mvnw.cmd test
```

### Frontend Type Check & Build
```powershell
cd d:\Portfolio
npm run lint
npm run build
```

### Quick Contact Endpoint Test (PowerShell)
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/contact" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"name":"John","email":"john@example.com","subject":"Job Opportunity","message":"I would like to discuss a software engineering opportunity."}'
```

---

## Deployment Notes
- **Frontend**: Deploy the root Vite app to **Vercel** or **Netlify**. Set `VITE_API_BASE_URL` to your deployed backend URL (e.g., `https://api.yourdomain.com`).
- **Backend**: Deploy `backend/` to **Render**, **Railway**, **Fly.io**, or **AWS EC2**. Configure all SMTP env vars and set `CORS_ALLOWED_ORIGINS` strictly to your deployed frontend origin (no wildcard `*`).
- **AssureFi Repository Link**: Update `projects[0].githubUrl` in `src/data/portfolio.ts` once the repository is ready (currently `null`, button disabled).
