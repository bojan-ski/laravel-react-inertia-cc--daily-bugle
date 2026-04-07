# Current Feature: Author Dashboard

## Status

In Progress

## Goals

- AuthorLayout with sidebar navigation (My Articles + Write New) wrapping inside GuestLayout
- StatusBadge reusable component for article statuses (draft, pending, approved, rejected)
- Author/ArticleController with index action showing author's own articles
- Author Articles Index page at `/author/articles` with table-like list, status badges, empty state
- Routes protected by `role:author` middleware
- Rejected articles display rejection reason
- Mobile responsive (sidebar becomes horizontal nav)
- PHPUnit tests (access control, data scoping, sorting, empty state, rejection reason)

## Notes

- Controller in `App\Http\Controllers\Author\` namespace
- "Write New" sidebar link → `/author/articles/create` (will 404 until spec 13)
- Article title links → `#` for now (edit page comes in spec 14)
- StatusBadge will be reused in admin pages later
- No create/edit/delete — those are specs 13, 14, 15
- No pagination needed initially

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
- **Single Article Page** (2026-04-07) — Auth-gated `/articles/{slug}` route with ArticleController show method, Articles/Show.tsx page with react-markdown rendering, ArticleCard title linked to article, LoginController uses redirect()->intended() with role-based fallback, ArticleDetail TypeScript type. 8 new PHPUnit tests (86 total passing).
- **Bookmarks** (2026-04-07) — Bookmark model with unique user_id+article_id constraint, toggle endpoint (POST /articles/{slug}/bookmark), bookmark button on article show page, Bookmarks/Index page with ArticleCard grid and empty state, auth-gated navbar BOOKMARKS link, FlashMessage component added to GuestLayout and AuthLayout. 10 new PHPUnit tests (96 total passing).
