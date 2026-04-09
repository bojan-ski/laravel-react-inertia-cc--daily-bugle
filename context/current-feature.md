# Current Feature: Article Status Workflow

## Status

In Progress

## Goals

- Add `transition()` method to ArticleService as single source of truth for valid status changes
- Create `InvalidStatusTransitionException` for invalid transitions (renders properly in Inertia)
- Refactor existing `approve()` and `reject()` methods to delegate to `transition()`
- Enforce valid transition rules (draft→pending, pending→approved/rejected, rejected→pending/draft, approved stays approved on edit)
- Guard against invalid transitions (draft→approved, pending→draft, etc.)
- Manage side effects: `published_at` set on approval, cleared on rejection/draft; `rejection_reason` cleared on pending/draft
- Block authors from editing pending articles (policy + Edit page fallback notice)
- PHPUnit tests for all transition paths, side effects, and policy changes

## Notes

- This is a hardening pass — no new UI features, makes existing flows more robust
- Option B chosen: edits to approved articles revert to pending (re-approval needed)
- Don't break existing tests — refactored methods must behave identically
- Exception should render as Inertia redirect with error flash, not JSON
- Files to create: `InvalidStatusTransitionException`, `StatusWorkflowTest`
- Files to modify: `ArticleService`, `ArticlePolicy`, `Edit.tsx`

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
- **Author Dashboard** (2026-04-07) — AuthorLayout with sidebar navigation (My Articles, Write New), StatusBadge reusable component, Author/ArticleController index action, Author/Articles/Index page with table-like article list, status badges, rejection reasons, empty state. Protected by role:author middleware. 9 new PHPUnit tests (105 total passing).
- **Create Article** (2026-04-07) — ArticleService with unique slug generation, StoreArticleRequest validation, Author/ArticleController create/store methods, MarkdownEditor component with write/preview toggle (textarea + react-markdown), Create.tsx page with useForm and draft/submit workflow. 22 new PHPUnit tests (127 total passing).
- **Edit Article** (2026-04-07) — ArticlePolicy with update/delete authorization, ArticleService update() with slug regeneration and resubmit logic, UpdateArticleRequest validation, Edit.tsx page with status-aware buttons (draft/rejected show save+submit, pending/approved show update), rejection reason display, author dashboard titles linked to edit page. 13 new PHPUnit tests (140 total passing).
- **Delete Article** (2026-04-08) — ArticleService delete(), Author/ArticleController destroy() with policy authorization, DELETE route, reusable ConfirmDialog component with modal overlay, Trash2 delete button on dashboard rows, fixed draft-to-submit status transition bug, extracted ArticleStatus/EditArticle types, moved ConfirmDialog+MarkdownEditor to Components/Article/. 8 new PHPUnit tests (148 total passing).
- **Admin Dashboard** (2026-04-08) — AdminLayout with sidebar navigation, StatCard reusable component, Admin/DashboardController with 2-query conditional aggregation for article/user stats, Dashboard page with stat cards grid (pending highlighted+clickable), admin route group with role:admin middleware, DashboardStats type. 7 new PHPUnit tests (155 total passing).
- **Approve & Reject Articles** (2026-04-08) — Admin/ArticleController with pending/approve/reject actions, Admin/ArticleService (approve, reject) and Author/ArticleService (create, update, delete) split from monolithic service, Pending.tsx page with approve/reject buttons and empty state, RejectArticleDialog modal with required reason textarea, PendingArticle type, 3 admin routes. 14 new PHPUnit tests (169 total passing).
- **Create Author Account** (2026-04-08) — Admin/AuthorController with index/create/store, CreateAuthorAccount action class (generates password + sends email), AuthorCredentialsMail mailable with markdown template, CreateAuthorRequest validation, Authors/Index.tsx and Authors/Create.tsx pages, StatusBadge extended with active/suspended variants, form interfaces extracted to types/form.ts. 14 new PHPUnit tests (183 total passing).
- **Suspend Author Account** (2026-04-08) — Admin/AuthorController suspend/unsuspend methods with role and status guards, AuthorSuspendedMail mailable with markdown template, suspend/unsuspend routes, Authors/Index.tsx with suspend button (ConfirmDialog) and unsuspend button (direct action), ShieldOff/ShieldCheck icons. 14 new PHPUnit tests (197 total passing).
- **Delete Author Account** (2026-04-08) — Admin/AuthorController destroy method with role guard, AuthorDeletedMail sent before deletion, cascade deletes articles and bookmarks via FK constraints, Trash2 delete button with ConfirmDialog on Authors/Index.tsx, DELETE route. 11 new PHPUnit tests (208 total passing).
