# Institutional Notice Board

A responsive, feature-rich web application built with **Next.js (Pages Router)**, **Prisma ORM**, **Neon PostgreSQL**, and **Tailwind CSS v4** to manage institutional notice boards.

## Features

- **Full CRUD Support**: Create, read, update, and delete notices seamlessly.
- **Urgent-first Database-level Ordering**: Notice list query automatically orders "Urgent" notices to the top using Prisma's `orderBy` capability, with secondary sorting by most recent publish date.
- **Server-side Validation**: All forms are validated server-side using **Zod** schema parser inside the API route handlers.
- **Responsive Dashboard UI**: Fully optimized layout featuring statistic widgets (Total notices, Urgent notices, Exams, Events, General notice counts), category filters, and live fuzzy search.
- **Delete Confirmation Modal**: Fully responsive confirm dialog preventing accidental deletion.
- **Notice Detail View**: Interactive popup dialog displaying the full description and image of any selected notice card.

## Stack Used
- **Frontend/Backend**: Next.js 16 (Pages Router)
- **Styling**: Tailwind CSS v4 & Base UI React Primitives
- **Database**: PostgreSQL (Neon)
- **Database client**: Prisma ORM
- **Validation**: Zod

---

## How to Run the Project Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- A hosted PostgreSQL database URL (a Neon connection URL is pre-configured in `.env`)

### Installation & Setup

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Environment Variables:**
   Create a `.env` file at the root of the project and add the database connection string:
   ```env
   DATABASE_URL="your-postgresql-connection-string"
   ```
   *(Note: The sandbox comes preloaded with a configured database URL in `.env`)*.

3. **Synchronize database schema and generate Prisma Client:**
   ```bash
   npx prisma db push
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`.

---

## One Thing to Improve (With More Time)

If given more time, I would implement **Real-time Updates using WebSockets or Server-Sent Events (SSE)**. In an institutional setting, notices are posted by administrators and must immediately reach all active clients (students/staff viewing dashboards in lobbies or classes) without page refreshes. Real-time synchronisation would guarantee that "Urgent" alerts flash on screens instantly.

---

## Where and How AI was Used

Google Gemini (via Antigravity AI Coding Assistant) was used throughout the development cycle to speed up design and code authoring:
1. **Database Schema Design**: Assisting in modeling the Prisma `Notice` table.
2. **API Route Formulation**: Developing typed GET/POST/PUT/DELETE handlers in Pages Router `/api/notices` alongside clean Zod error parsing.
3. **UI Styling**: Generating the layout grid, priority badges, stats computation logic, and integration of `@base-ui` Dialog primitives.
4. **Validation Logic**: Standardizing error feedback structure so both frontend forms and backend endpoints remain strictly validated.

