# Mittified Feature Manifest

Atomic breakdown of the Mittified platform for verification and audit.

## Domain 1: Public Content Engine (User-Facing)

### 1.1 Global Infrastructure
- [ ] **Navigation Bar**
    - [ ] Dynamic category links (fetching from API).
    - [ ] Mobile responsive toggle.
    - [ ] Search pill trigger.
    - [ ] Logo routing to home.
- [ ] **Footer**
    - [ ] Newsletter subscription (Front-end validation).
    - [ ] Social media links validity.
    - [ ] Quick links routing.
- [ ] **Scroll Logic**
    - [ ] ScrollReset behavior on route change.

### 1.2 Home Page (`/`)
- [ ] **Hero Section**
    - [ ] Fetching 'breaking' article (limit 1).
    - [ ] Cover image rendering (Unsplash fallback logic check).
    - [ ] "READ MORE" slug routing.
- [ ] **Trending Now**
    - [ ] Fetching 'trending' articles (limit 3).
    - [ ] Category-based accent colors (Logic in Home.jsx).
    - [ ] Relative time formatting (Intl.RelativeTimeFormat).
- [ ] **Latest Drop**
    - [ ] Fetching latest published articles (limit 3).
    - [ ] Badge rendering (Category labels).
    - [ ] View count vs. Read time display logic.
    - [ ] Native Share API integration.
- [ ] **Newsletter Band**
    - [ ] Visual polish & responsive layout.

### 1.3 Article Page (`/article/:slug`)
- [ ] **Core Article Rendering**
    - [ ] Breadcrumb hierarchy (Home > Category > Title).
    - [ ] Meta block: Author, Date (formatted), Read time, Views.
    - [ ] AI Summary block (conditional rendering).
    - [ ] Body paragraph splitting logic (`paragraphsFrom`).
    - [ ] Blockquote rendering style.
    - [ ] Image caption rendering.
- [ ] **Interactive Elements**
    - [ ] Share rail (Sticky behavior & icon triggers).
    - [ ] Tag list (Prefixing with '#').
- [ ] **Sidebar**
    - [ ] Trending Now list (Mini cards).
    - [ ] Sponsorships/Socials CTA.

### 1.4 Category Page (`/category/:slug`)
- [ ] **Category Header**
    - [ ] Fetching name and description.
    - [ ] Feature image (First article in list).
- [ ] **Article Grid**
    - [ ] Feature card rendering (Large).
    - [ ] List cards rendering (Small).
    - [ ] "Read Full Story" routing.
- [ ] **Search/Filter**
    - [ ] Local list filtering by title.
- [ ] **Empty States**
    - [ ] "No articles found" messaging.

### 1.5 Search Page (`/search?q=...`)
- [ ] **Results Engine**
    - [ ] URL param parsing.
    - [ ] Fetching articles by query `q`.
    - [ ] Loading state during fetch.
- [ ] **Results UI**
    - [ ] Grid rendering with view/read-time labels.
    - [ ] "No headlines found" empty state with "Return Home" CTA.

---

## Domain 2: Admin Management Hub (Authenticated)

### 2.1 Authentication & Auth Flow
- [ ] **Admin Login (`/admin/login`)**
    - [ ] Email/Password inputs.
    - [ ] Error handling for invalid credentials.
    - [ ] JWT storage in localStorage.
- [ ] **Guards & Persistence**
    - [ ] `RequireAdmin` wrapper (Redirect to login if unauth).
    - [ ] `AuthContext` state (Persisting user data on refresh).
    - [ ] Sign-out clearing tokens.

### 2.2 Dashboard (`/admin`)
- [ ] **KPI Metrics**
    - [ ] Total Views calculation (Backend aggregation).
    - [ ] Articles count (Published vs. Drafts).
    - [ ] Scheduled posts count.
- [ ] **Recent Activity**
    - [ ] List of latest edited articles.
    - [ ] Fast routing to editor from list.

### 2.3 Content Manager (`/admin/content`)
- [ ] **Articles Table**
    - [ ] Fetching articles with pagination (10 per page).
    - [ ] Loading state/overlay.
    - [ ] Status pills (Published, Draft, Scheduled).
- [ ] **Filtering & Actions**
    - [ ] Filter by Status.
    - [ ] Filter by Category.
    - [ ] Search by Title.
    - [ ] Pagination controls (Next/Prev/Numbers).
    - [ ] Delete action (Confirmation dialog & API call).

### 2.4 Article Editor (`/admin/editor` & `/admin/editor/:id`)
- [ ] **Editor Core**
    - [ ] Loading existing article data by ID.
    - [ ] State initialization for new articles.
    - [ ] Title/Body input handling.
- [ ] **Publishing Settings**
    - [ ] Status selector.
    - [ ] Author field.
    - [ ] Schedule date input (Logic check).
- [ ] **Metadata & Assets**
    - [ ] Featured Image URL + Preview rendering.
    - [ ] Category/Tag selection (Pill management).
- [ ] **AI Assistant**
    - [ ] "AI Expand" logic (Appending structure to body).
- [ ] **Persistence**
    - [ ] "Save Draft" vs. "Publish" logic.
    - [ ] Redirect to Content Manager on publish.

---

## Domain 3: Backend API & Data (Server)

### 3.1 Articles API (`/api/articles`)
- [ ] `GET /`: Status, category, search, trending, breaking filters.
- [ ] `GET /slug/:slug`: Fetch by slug + increment views.
- [ ] `GET /:id`: Fetch by ID.

### 3.2 Admin API (`/api/admin`)
- [ ] `GET /overview`: KPI aggregation.
- [ ] `GET /articles`: Paginated management list.
- [ ] `POST /articles`: Create new record.
- [ ] `PUT /articles/:id`: Update record.
- [ ] `DELETE /articles/:id`: Remove record.

### 3.3 Auth & Category APIs
- [ ] `POST /api/auth/login`: Credential verification & JWT issuance.
- [ ] `GET /api/categories`: List all.
- [ ] `GET /api/categories/:slug`: Fetch category details + associated articles.

---

## Domain 4: Data & Infrastructure
- [ ] **MongoDB Models**
    - [ ] Article Schema validation.
    - [ ] Category Schema validation.
    - [ ] User Schema & Hashing logic.
- [ ] **CORS & Environment**
    - [ ] Origin white-listing.
    - [ ] Process env variable propagation.
