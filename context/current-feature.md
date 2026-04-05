# Current Feature: Auth Phase 3 — Forgot & Reset Password

## Status

In Progress

## Goals

- Forgot password page with email input that sends a reset link via Laravel's Password broker
- Reset password page with token, email, password, and confirmation fields
- Success feedback after requesting reset and after resetting password
- "Forgot your password?" link on login page
- Generic success messages to prevent email enumeration
- Both pages use AuthLayout with newspaper aesthetic
- PHPUnit tests covering happy paths, failure paths, and edge cases

## Notes

- Uses Laravel's built-in password reset system (`Password::sendResetLink()`, `Password::reset()`)
- Password reset token comes from URL path, email from query string — both passed as Inertia props
- Email field on reset page should be pre-filled and readonly
- Uses `password_reset_tokens` table (already exists from default Laravel migration)
- Development: `log` mail driver — check `storage/logs/laravel.log` for reset emails
- No custom email template — Laravel's default reset notification is fine for now
- Use `search-docs` to verify Laravel 13 Password broker API before implementing

## History

- **App Layout** (2026-03-31) — Tailwind @theme with newspaper color palette, Google Fonts (Playfair Display, Source Serif 4), GuestLayout component with navbar/footer placeholders, SectionDivider diamond ornament, Home page updated to use layout.
- **Navbar** (2026-04-01) — Newspaper-style masthead navbar with centered "The Daily Bugle", left/right nav links, lucide-react icons, responsive mobile hamburger menu, integrated into GuestLayout.
- **Footer** (2026-04-01) — Newspaper-style footer with three-column layout (brand/quick links/account), SectionDivider diamond ornament, copyright bar with dynamic year, responsive mobile stacking, integrated into GuestLayout.
- **Home Page** (2026-04-01) — Hero section with dynamic date, tagline, quote card, CTA buttons. Latest Headlines section with 6 dummy article cards in responsive 3-column grid. Reusable ArticleCard component.
- **Auth Phase 1** (2026-04-01) — Backend foundation: UserRole/UserStatus enums, migration adding role and status columns, User model helpers and enum casts, EnsureUserHasRole middleware with suspended user logout, factory states, AdminSeeder, PHPUnit tests (22 passing).
- **Auth Phase 2** (2026-04-05) — Login, register, logout with Inertia React pages. AuthLayout, LoginController (suspended blocking, role-based redirect), RegisterController (reader-only), form requests, Navbar auth state, HandleInertiaRequests shared auth/flash data. 17 new PHPUnit tests (39 total passing).
