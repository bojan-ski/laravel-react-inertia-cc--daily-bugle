# Current Feature: Article Model & Migration

## Status

In Progress

## Goals

- Create ArticleStatus enum (draft, pending, approved, rejected)
- Create articles migration with proper indexes and foreign key
- Create Article model with relationships, casts, scopes, and helpers
- Add articles() hasMany relationship to User model
- Create ArticleFactory with status states (draft, pending, approved, rejected)
- Create ArticleSeeder with 25 dummy articles (20 approved, 3 draft, 2 pending)
- Replace hardcoded dummy data on Home page with real database query
- Handle empty state in LatestHeadlines component
- Write PHPUnit tests for model relationships, scopes, and helpers

## Notes

- No controllers or pages — just the data layer and home page integration
- Factory default creates approved articles with published_at set so seeded articles appear
- author() relationship named "author" not "user" — explicit foreign key needed
- Compound index on ['status', 'published_at'] for the published articles query
- cascadeOnDelete on user_id — deleting an author deletes their articles
- Route closure for home page is temporary — moves to a controller later
- Featured image is nullable and not used yet (Feature 23)

## History

- **App Layout** (2026-03-31) — Tailwind @theme with newspaper color palette, Google Fonts (Playfair Display, Source Serif 4), GuestLayout component with navbar/footer placeholders, SectionDivider diamond ornament, Home page updated to use layout.
- **Navbar** (2026-04-01) — Newspaper-style masthead navbar with centered "The Daily Bugle", left/right nav links, lucide-react icons, responsive mobile hamburger menu, integrated into GuestLayout.
- **Footer** (2026-04-01) — Newspaper-style footer with three-column layout (brand/quick links/account), SectionDivider diamond ornament, copyright bar with dynamic year, responsive mobile stacking, integrated into GuestLayout.
- **Home Page** (2026-04-01) — Hero section with dynamic date, tagline, quote card, CTA buttons. Latest Headlines section with 6 dummy article cards in responsive 3-column grid. Reusable ArticleCard component.
- **Auth Phase 1** (2026-04-01) — Backend foundation: UserRole/UserStatus enums, migration adding role and status columns, User model helpers and enum casts, EnsureUserHasRole middleware with suspended user logout, factory states, AdminSeeder, PHPUnit tests (22 passing).
- **Auth Phase 2** (2026-04-05) — Login, register, logout with Inertia React pages. AuthLayout, LoginController (suspended blocking, role-based redirect), RegisterController (reader-only), form requests, Navbar auth state, HandleInertiaRequests shared auth/flash data. 17 new PHPUnit tests (39 total passing).
- **Auth Phase 3** (2026-04-05) — Forgot and reset password with Inertia React pages. ForgotPasswordController with generic success message (no email enumeration), ResetPasswordController with token validation via Laravel Password broker, AuthLayout-styled pages, login page link. 12 new PHPUnit tests (51 total passing).
