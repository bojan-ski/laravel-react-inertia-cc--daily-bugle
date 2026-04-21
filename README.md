# 📰 The Daily Bugle

**The Daily Bugle** is a Laravel + React newsletter application styled as a vintage 1930s newspaper.
Readers browse and bookmark articles, authors publish stories pending editorial approval, and admins
oversee the newsroom — approving content and managing author accounts.

This application is built with **Laravel 13**, **Inertia.js v3**, **React 19**, and **Tailwind CSS v4**,
with TypeScript on the frontend.

---

## ✨ Features

### 👤 Guest
- 🏠 Browse the home page hero and latest headlines
- 📜 Browse the full articles listing with search and sort
- 🔐 Register a reader account or sign in

### 📖 Reader
- 🔐 Authentication: Sign up, Sign in, Forgot/Reset password
- 📰 Read full articles (auth-gated)
- 🔖 Bookmark and unbookmark articles
- 📑 View a personal bookmarks page

### ✍️ Author
- 🔐 Credentials emailed by admin on account creation
- 📋 Author dashboard listing own articles with status badges
- ➕ Create articles with markdown body and featured image
- 💾 Save as draft or submit for admin approval
- ✏️ Edit own articles (including resubmitting rejected ones)
- 🗑️ Delete own articles
- 🔄 Status workflow: draft → pending → approved/rejected (edits to approved articles require re-approval)

### 🛡️ Admin
- 📊 Admin dashboard with article and user stats
- ✅ Approve pending articles
- ❌ Reject pending articles with a required reason
- 👥 Create author accounts (credentials emailed automatically)
- ⏸️ Suspend or unsuspend author accounts (notification email)
- 🗑️ Delete author accounts (notification email, cascades articles and bookmarks)

---

## 🎨 Design

The UI is intentionally retro — a **1930s newspaper aesthetic** with warm cream backgrounds,
dark-brown ink text, serif typography (Playfair Display, Source Serif 4), diamond (◆) dividers,
and editorial layouts. Light mode only.

---

## 🛠️ Tech Stack

- **Backend**: [Laravel 13](https://laravel.com/) (PHP 8.4)
- **Frontend**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bridge**: [Inertia.js v3](https://inertiajs.com/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Database**: [SQLite](https://www.sqlite.org/) (development) / [PostgreSQL](https://www.postgresql.org/) (production)
- **Images**: [Intervention Image v4](https://image.intervention.io/) (resize + WebP conversion)
- **Markdown**: [react-markdown](https://github.com/remarkjs/react-markdown)
- **Testing**: [PHPUnit 12](https://phpunit.de/)
- **Formatting**: [Laravel Pint](https://laravel.com/docs/pint)
- **Dev Tooling**: [Laravel Boost](https://github.com/laravel/boost) + Claude Code

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/bojan-ski/laravel-react-inertia-cc--daily-bugle
cd daily-bugle
```

### 2. Install Dependencies
```bash
composer install
npm install
```

### 3. Environment Setup
```bash
cp .env.example .env
php artisan key:generate
```

Configure the key settings in `.env`:
```env
APP_NAME="The Daily Bugle"
APP_URL=http://localhost:8000

# Database (SQLite default)
DB_CONNECTION=sqlite

# Mail (author credentials, suspension, deletion notifications)
MAIL_MAILER=log
MAIL_FROM_ADDRESS="hello@dailybugle.test"
MAIL_FROM_NAME="${APP_NAME}"
```

### 4. Run Migrations & Seeders
```bash
php artisan migrate --seed
```

This creates the admin user and seeds sample articles.

### 5. Link Storage (for featured images)
```bash
php artisan storage:link
```

### 6. Start the Dev Servers
```bash
composer run dev
```

This runs the Laravel server, queue worker, logs, and Vite concurrently.
Alternatively, run them in separate terminals:
```bash
php artisan serve
npm run dev
```

### 7. Run Tests
```bash
php artisan test --compact
```

---

## 📂 Project Structure

- `app/Http/Controllers/` — Grouped by role: `Admin/`, `Author/`, `Auth/`
- `app/Services/` — CRUD business logic (`Admin/`, `Author/`)
- `app/Actions/` — Complex standalone operations (e.g. `CreateAuthorAccount`)
- `app/Policies/` — Authorization (e.g. `ArticlePolicy`)
- `app/Mail/` — Markdown mailables for author lifecycle emails
- `resources/js/Pages/` — Inertia React pages
- `resources/js/Components/` — Shared React components (`Article/`, `Form/`, `Global/`)
- `resources/js/Layouts/` — `GuestLayout`, `AuthLayout`, `AuthorLayout`, `AdminLayout`
- `context/` — Project overview and current-feature documentation
- `.ai/` — Custom skills and project rules for Claude Code

---

👨‍💻 Author

Developed with ❤️ by BPdevelopment (bojan-ski)
