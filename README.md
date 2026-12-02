# Bairedla Pavan Kumar — Freelance Full-Stack Web Developer Portfolio (MERN)

A production-ready personal freelance developer portfolio and CMS built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js), **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, **JWT Authentication**, **Multer**, and **Nodemailer**.

## Project Architecture

```text
my website/
├── package.json              # Root scripts to run client & server concurrently
├── client/                   # React + Vite frontend
│   ├── index.html            # SEO & Open Graph metadata + Google Fonts
│   ├── vite.config.js        # Vite + Tailwind v4 + /api proxy
│   └── src/
│       ├── assets/           # Built-in fallback portfolio dataset
│       ├── components/       # Navbar, Footer, ResumeModal, Artwork, Admin panels
│       ├── context/          # PortfolioContext & AuthContext
│       ├── hooks/            # Scroll spy & document metadata hooks
│       ├── pages/            # HomePage, AdminLoginPage, AdminDashboardPage
│       ├── sections/         # Hero, About, Services, Skills, Projects, Timeline, Credentials, Contact
│       ├── services/         # Axios API client & asset URL resolver
│       └── styles/           # Design tokens & custom utility classes
└── server/                   # Express + Mongoose backend
    ├── config/db.js          # MongoDB connection with graceful fallback status
    ├── controllers/          # Auth, Portfolio CRUD, Contact + Nodemailer
    ├── middleware/           # JWT protection, Multer uploads, Error handling
    ├── models/               # Admin, Profile, Project, Service, Skill, Certification, ContactMessage
    ├── routes/               # Modular REST API endpoints
    ├── uploads/              # Uploaded project thumbnails, profile photo & resume PDF
    ├── utils/                # Seed script, Nodemailer helper, default portfolio data
    └── server.js             # Express entry point
```

## Setup & Installation

1. **Install dependencies** (already installed if generated in this workspace, otherwise run):
   ```bash
   npm run install:all
   ```

2. **Configure environment variables** in `server/.env`:
   - Set `MONGODB_URI` to your local MongoDB instance or MongoDB Atlas connection string.
   - Change `JWT_SECRET` and `ADMIN_PASSWORD` before deploying to production.
   - To send real emails from the contact form via Gmail:
     - Enable 2-Step Verification on your Google account.
     - Generate an **App Password** and set it as `SMTP_PASS`.

3. **Seed initial admin & portfolio data** (also runs automatically when the server connects to MongoDB on startup):
   ```bash
   npm --prefix server run seed
   ```

4. **Run in development mode** (starts Express on `:5000` and Vite on `:5173`):
   ```bash
   npm run dev
   ```

## Admin Dashboard

- Visit **`http://localhost:5173/admin`** (or click **Admin Portal** in the footer).
- Sign in using `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `server/.env`.
- From the dashboard you can:
  - Add, edit, and delete **Projects** and upload thumbnail images.
  - Manage **Services**, **Skills**, **Certifications**, and **Achievements**.
  - Review and manage **Contact Form Inquiries**.
  - Update **Personal Profile**, upload your **Profile Photo** and **Resume PDF**, and update **GitHub / LinkedIn** links.

## Production Build & Deployment

1. Build the frontend:
   ```bash
   npm run build
   ```
2. Set `NODE_ENV=production` in `server/.env` (or your hosting environment variables) and start the server:
   ```bash
   npm start
   ```
   When `NODE_ENV=production`, Express automatically serves `client/dist`.
