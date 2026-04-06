# Current Feature: Articles Listing Page

## Status

In Progress

## Goals

- Articles page at `/articles` showing all published articles in a card grid
- 12 articles per page with pagination controls (prev/next + page numbers)
- Search input filtering by title (debounced 300ms)
- Sort dropdown: newest first (default) / oldest first
- Search and sort preserve each other via URL query parameters
- Empty state when no results match
- Reusable Pagination component matching newspaper aesthetic
- ArticleController with index method (search, sort, paginate)
- PHPUnit tests covering all listing scenarios

## Notes

- Reuse existing ArticleCard component from home page
- Use `router.get()` with `preserveState: true, replace: true` for search/sort
- `withQueryString()` on paginator to preserve params across pages
- ArticleCard not clickable yet (that's spec 10)
- Search uses LIKE — case-insensitive in SQLite, fine for MVP
- Files to create: ArticleController, Articles/Index.tsx, Pagination.tsx, ArticleListingTest.php
- Files to modify: routes/web.php

## History

- **App Layout** (2026-03-31) — Tailwind @theme with newspaper color palette, Google Fonts (Playfair Display, Source Serif 4), GuestLayout component with navbar/footer placeholders, SectionDivider diamond ornament, Home page updated to use layout.
- **Navbar** (2026-04-01) — Newspaper-style masthead navbar with centered "The Daily Bugle", left/right nav links, lucide-react icons, responsive mobile hamburger menu, integrated into GuestLayout.
- **Footer** (2026-04-01) — Newspaper-style footer with three-column layout (brand/quick links/account), SectionDivider diamond ornament, copyright bar with dynamic year, responsive mobile stacking, integrated into GuestLayout.
- **Home Page** (2026-04-01) — Hero section with dynamic date, tagline, quote card, CTA buttons. Latest Headlines section with 6 dummy article cards in responsive 3-column grid. Reusable ArticleCard component.
- **Auth Phase 1** (2026-04-01) — Backend foundation: UserRole/UserStatus enums, migration adding role and status columns, User model helpers and enum casts, EnsureUserHasRole middleware with suspended user logout, factory states, AdminSeeder, PHPUnit tests (22 passing).
- **Auth Phase 2** (2026-04-05) — Login, register, logout with Inertia React pages. AuthLayout, LoginController (suspended blocking, role-based redirect), RegisterController (reader-only), form requests, Navbar auth state, HandleInertiaRequests shared auth/flash data. 17 new PHPUnit tests (39 total passing).
- **Auth Phase 3** (2026-04-05) — Forgot and reset password with Inertia React pages. ForgotPasswordController with generic success message (no email enumeration), ResetPasswordController with token validation via Laravel Password broker, AuthLayout-styled pages, login page link. 12 new PHPUnit tests (51 total passing).
- **Article Model & Migration** (2026-04-06) — ArticleStatus enum, articles migration with compound index, Article model with author() relationship, published/byStatus/byAuthor scopes, status helpers, ArticleFactory with 4 states, ArticleSeeder with 25 articles, home page queries real data. 16 new PHPUnit tests (67 total passing).
