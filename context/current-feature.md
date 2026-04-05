# Current Feature: Auth Phase 2 — Login, Register & Logout

## Status

In Progress

## Goals

- AuthLayout component for centered auth pages (no navbar/footer, just a card on cream background)
- Login page with email/password, suspended user blocking, role-based redirect after login
- Register page with name/email/password/confirmation, creates reader accounts only
- Logout via POST with session invalidation
- Form requests for validation (LoginRequest, RegisterRequest)
- Auth routes with guest middleware on login/register, auth middleware on logout
- Share auth user + flash data via HandleInertiaRequests middleware
- Update Navbar to show user name + sign out when authenticated
- PHPUnit tests for login (9 tests) and registration (8 tests)

## Notes

- Suspended check must happen BEFORE Auth::attempt() to prevent logging in suspended users
- Use Inertia v3 `<Form>` component for auth forms
- Password must be hashed with Hash::make() when creating user
- Do NOT share full User model in Inertia shared props — pick specific safe fields
- Forgot/reset password link will 404 for now (Phase 3)
- Author/admin redirect destinations will 404 until those features are built
- Auth pages use AuthLayout (not GuestLayout) — minimal centered card, no navbar/footer
- Spec file: context/features/06-auth-phase-2-spec.md

## History

- **App Layout** (2026-03-31) — Tailwind @theme with newspaper color palette, Google Fonts (Playfair Display, Source Serif 4), GuestLayout component with navbar/footer placeholders, SectionDivider diamond ornament, Home page updated to use layout.
- **Navbar** (2026-04-01) — Newspaper-style masthead navbar with centered "The Daily Bugle", left/right nav links, lucide-react icons, responsive mobile hamburger menu, integrated into GuestLayout.
- **Footer** (2026-04-01) — Newspaper-style footer with three-column layout (brand/quick links/account), SectionDivider diamond ornament, copyright bar with dynamic year, responsive mobile stacking, integrated into GuestLayout.
- **Home Page** (2026-04-01) — Hero section with dynamic date, tagline, quote card, CTA buttons. Latest Headlines section with 6 dummy article cards in responsive 3-column grid. Reusable ArticleCard component.
- **Auth Phase 1** (2026-04-01) — Backend foundation: UserRole/UserStatus enums, migration adding role and status columns, User model helpers and enum casts, EnsureUserHasRole middleware with suspended user logout, factory states, AdminSeeder, PHPUnit tests (22 passing).
