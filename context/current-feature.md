# Current Feature: Single Article Page

## Status

In Progress

## Goals

- Single article page at `/articles/{slug}` (auth-gated, only published articles)
- Full article body rendered from markdown using `react-markdown`
- Author name and published date displayed with newspaper styling
- Back link to articles listing
- ArticleCard title becomes clickable link to single article page
- Guests clicking a card title are redirected to login, then back to the article via `redirect()->intended()`
- LoginController updated to use `redirect()->intended()` with role-based fallback
- PHPUnit tests covering access control, 404 for non-published articles, and redirect-after-login

## Notes

- Bookmark button is NOT part of this feature (spec 11)
- Route model binding via `{article:slug}` — no `getRouteKeyName()` needed
- Only the title in ArticleCard is linked, not the entire card (future bookmark button needs separate click target)
- Markdown body styled with newspaper-aesthetic typography (serif fonts, generous line height)
- New files: `Pages/Articles/Show.tsx`, `tests/Feature/Article/ArticleShowTest.php`
- Modified files: `ArticleController.php`, `web.php`, `ArticleCard.tsx`, `LoginController.php`

## History

- **App Layout** (2026-03-31) — Tailwind @theme with newspaper color palette, Google Fonts (Playfair Display, Source Serif 4), GuestLayout component with navbar/footer placeholders, SectionDivider diamond ornament, Home page updated to use layout.
- **Navbar** (2026-04-01) — Newspaper-style masthead navbar with centered "The Daily Bugle", left/right nav links, lucide-react icons, responsive mobile hamburger menu, integrated into GuestLayout.
- **Footer** (2026-04-01) — Newspaper-style footer with three-column layout (brand/quick links/account), SectionDivider diamond ornament, copyright bar with dynamic year, responsive mobile stacking, integrated into GuestLayout.
- **Home Page** (2026-04-01) — Hero section with dynamic date, tagline, quote card, CTA buttons. Latest Headlines section with 6 dummy article cards in responsive 3-column grid. Reusable ArticleCard component.
- **Auth Phase 1** (2026-04-01) — Backend foundation: UserRole/UserStatus enums, migration adding role and status columns, User model helpers and enum casts, EnsureUserHasRole middleware with suspended user logout, factory states, AdminSeeder, PHPUnit tests (22 passing).
- **Auth Phase 2** (2026-04-05) — Login, register, logout with Inertia React pages. AuthLayout, LoginController (suspended blocking, role-based redirect), RegisterController (reader-only), form requests, Navbar auth state, HandleInertiaRequests shared auth/flash data. 17 new PHPUnit tests (39 total passing).
- **Auth Phase 3** (2026-04-05) — Forgot and reset password with Inertia React pages. ForgotPasswordController with generic success message (no email enumeration), ResetPasswordController with token validation via Laravel Password broker, AuthLayout-styled pages, login page link. 12 new PHPUnit tests (51 total passing).
- **Article Model & Migration** (2026-04-06) — ArticleStatus enum, articles migration with compound index, Article model with author() relationship, published/byStatus/byAuthor scopes, status helpers, ArticleFactory with 4 states, ArticleSeeder with 25 articles, home page queries real data. 16 new PHPUnit tests (67 total passing).
- **Articles Listing Page** (2026-04-06) — ArticleController with validated search/sort via ArticleIndexRequest, HomeController extracted from route closure, Articles/Index page with debounced search and sort dropdown, reusable Pagination component in Components/Articles/, shared TypeScript types (article, auth, pagination, shared), ArticleCard moved to Components/Articles/. 11 new PHPUnit tests (78 total passing).
