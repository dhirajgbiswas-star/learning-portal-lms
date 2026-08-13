# Learning Portal LMS

A full-stack Learning Management System for **students**, **parents**, and **admins / teachers**, built with **Next.js (App Router) + TypeScript + Prisma + PostgreSQL + Tailwind CSS**.

Authentication uses **JWT** (httpOnly cookies) with **role-based access control (RBAC)**. Optional integrations (live chat, payments, email/SMS, file storage) can be enabled when needed.

---

## Features

| Role | Capabilities |
| --- | --- |
| **Student** | Register/login, browse & enroll in courses, study week-by-week materials, submit assignments, track progress, course chat |
| **Parent** | Read-only dashboard of linked children's progress and grades |
| **Admin / Teacher** | Manage users, link parents↔students, create courses/assignments, grade submissions, message learners |

**Optional integrations:**
- Live chat via polling (Socket.IO can be enabled in `backend/server/socket-server.ts`)
- Payments via Stripe Checkout (`backend/src/lib/stripe.ts`)
- Email (SMTP) / SMS (Twilio) (`backend/src/lib/mailer.ts`)
- File storage via S3 presigned uploads (`backend/src/lib/storage.ts`)

---

## Architecture

```
┌────────────────────────────┐
│  frontend/ (Next.js UI)    │  React Server Components + client forms
│  Tailwind CSS              │
└──────────────┬─────────────┘
               │  fetch / route handlers
┌──────────────▼─────────────┐
│  frontend/src/app/api      │  /api/auth, /courses, /assignments,
│  JWT (jose) + RBAC         │  /submissions, /progress, /chat,
└──────────────┬─────────────┘  /payments, /notifications, /users
               │
┌──────────────▼─────────────┐
│  backend/                  │  Prisma schema, seed data, auth/session,
│  PostgreSQL                │  validation, and service adapters
└────────────────────────────┘
```

### Data model (Prisma)
`User` (role: STUDENT / PARENT / ADMIN) · `StudentProfile` (links parent↔student) · `Course` → `Module` → `Lesson` · `Enrollment` · `Progress` · `Assignment` → `Submission` · `Message` (chat) · `Payment` · `Notification`.

See [`backend/prisma/schema.prisma`](backend/prisma/schema.prisma).

---

## Getting started

### 1. Prerequisites
- Node.js 18+
- PostgreSQL (local, or hosted on Supabase / Neon)

### 2. Configure environment
```bash
cp .env.example .env
```
Edit `.env` and set at minimum:
- `DATABASE_URL` — your Postgres connection string
- `JWT_SECRET` — a long random string (`openssl rand -base64 48`)

### 3. Install & set up the database
```bash
npm install
npm run db:push
npm run db:seed
```

### 4. Run
```bash
npm run dev
```
Open http://localhost:3000.

### Demo accounts (password: `password123`)
| Role | Email |
| --- | --- |
| Admin | `admin@lms.test` |
| Teacher | `teacher1@lms.test` … `teacher10@lms.test` |
| Parent | `parent@lms.test` |
| Student | `student@lms.test` |

---

## Scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Generate Prisma client + production build |
| `npm start` | Run the production build |
| `npm run db:push` | Push schema to the DB |
| `npm run db:migrate` | Create a migration |
| `npm run db:seed` | Seed demo data |
| `npm run db:studio` | Open Prisma Studio |

---

## Optional features

| Feature | Steps |
| --- | --- |
| **Payments (Stripe)** | `npm i stripe`, set `STRIPE_SECRET_KEY`, then enable the Stripe block in `backend/src/lib/stripe.ts`. |
| **Email** | `npm i nodemailer`, set `SMTP_*`, then enable the block in `backend/src/lib/mailer.ts`. |
| **SMS** | `npm i twilio`, set `TWILIO_*`, then enable the block in `backend/src/lib/mailer.ts`. |
| **File uploads (S3)** | `npm i @aws-sdk/client-s3 @aws-sdk/s3-request-presigner`, set `STORAGE_PROVIDER=s3` and AWS vars, then enable the block in `backend/src/lib/storage.ts`. |
| **Realtime chat** | `npm i socket.io socket.io-client`, run `npx tsx backend/server/socket-server.ts`, and wire the client in `frontend/src/components/ChatBox.tsx`. |

Adapters stay inactive until configured.

---

## Deployment
- **App:** [Vercel](https://vercel.com) — set the same env vars in project settings.
- **Database:** [Supabase](https://supabase.com) or [Neon](https://neon.tech) — copy the connection string into `DATABASE_URL` (append `?sslmode=require`).
- Run `npm run db:push` (or `db:migrate deploy`) against the hosted DB before first launch.

---

## Project structure
```
backend/
  prisma/           schema + seed + course materials
  src/lib/          prisma, auth, session, validation, adapters
  server/           optional Socket.IO chat server
frontend/
  src/app/          pages + API route handlers
  src/components/   UI components
  middleware.ts     protects /dashboard
```
