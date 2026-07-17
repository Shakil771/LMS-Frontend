# LMS Platform — Frontend

React single-page application for the LMS Platform, built with Vite, Redux Toolkit,
and Tailwind CSS.

## Tech Stack

React (Vite) · React Router DOM · Redux Toolkit · TanStack Query (React Query) ·
Axios · Tailwind CSS · React Hook Form · Framer Motion · React Hot Toast ·
React Player · Recharts · React Icons

## Folder Structure

```
frontend/
├── src/
│   ├── api/            # Axios API modules, one per backend resource
│   ├── components/
│   │   ├── ui/          # Button, Input, Modal, Spinner, Skeleton, Pagination, etc.
│   │   ├── layout/       # Navbar, Footer, DashboardSidebar, UserMenu
│   │   └── course/       # CourseCard, CourseFilters
│   ├── constants/         # ROLES, ROUTES path builders
│   ├── contexts/          # ThemeContext (dark mode)
│   ├── hooks/             # useAuth, useDebounce, useDisclosure, usePagination
│   ├── layouts/            # MainLayout, DashboardLayout, AuthLayout
│   ├── pages/
│   │   ├── auth/            # Login, Register, VerifyEmail, ForgotPassword, ResetPassword
│   │   ├── student/          # MyCourses, Wishlist, CourseLearn, QuizTake, Certificate
│   │   ├── instructor/        # Dashboard, Courses, CourseEditor, CurriculumBuilder, Students, Earnings
│   │   ├── admin/              # Dashboard, Users, Courses, Categories, Payments, Certificates
│   │   └── *.jsx                # Home, Courses (browse), CourseDetails, Payment success/cancel, Profile, Settings, Notifications, NotFound
│   ├── redux/
│   │   ├── slices/               # authSlice, uiSlice
│   │   └── store.js
│   ├── routes/                    # ProtectedRoute, RoleRoute guards
│   ├── styles/                     # Tailwind entry point + shared component classes
│   ├── utils/                       # formatters (currency/duration/date), cn()
│   ├── App.jsx                       # Route definitions
│   └── main.jsx                       # Entry point (providers: Redux, Query, Router, Theme, Toaster)
├── index.html
├── vite.config.js
├── tailwind.config.js
├── .env.example
└── package.json
```

## Prerequisites

- Node.js 18+
- The backend API running (see `../backend/README.md`)
- A Stripe **publishable** test key (for the checkout redirect flow)

## Setup

```bash
cd frontend
cp .env.example .env
```

Fill in `.env`:

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL, e.g. `http://localhost:5000/api/v1` |
| `VITE_STRIPE_PUBLISHABLE_KEY` | From the Stripe dashboard (test mode, `pk_test_...`) |

Then install and run:

```bash
npm install
npm run dev       # http://localhost:5173
```

Vite is configured to proxy `/api` requests to `http://localhost:5000` in dev
(see `vite.config.js`), so the frontend and backend can run on separate ports
without CORS friction during local development.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Key Architectural Notes

- **Auth persistence**: `axiosInstance.js` sends credentials (httpOnly cookies)
  on every request and automatically retries a request once after a silent
  `POST /auth/refresh-token` if it gets a 401 — so access-token expiry (15 min)
  is invisible to the user as long as their refresh token is valid.
- **Data fetching**: all server state goes through TanStack Query (caching,
  refetch-on-mutation via `queryClient.invalidateQueries`); Redux is reserved
  for client/auth state only (`authSlice`, `uiSlice`) — it does not duplicate
  server data.
- **Routing guards**: `ProtectedRoute` redirects unauthenticated users to
  `/login` (preserving the intended destination); `RoleRoute` further restricts
  a subtree to specific roles (student/instructor/admin), used to wrap the
  instructor and admin dashboard route groups in `App.jsx`.
- **Dark mode**: handled by `ThemeContext`, toggling a `dark` class on
  `<html>` that Tailwind's `darkMode: 'class'` config responds to; preference
  persists in `localStorage`.
- **Forms**: all forms use React Hook Form with inline validation; mutations
  use TanStack Query's `useMutation` with toast feedback via `react-hot-toast`.

## Pages Overview

| Area | Pages |
|---|---|
| Public | Landing, Browse/Search Courses, Course Details, Payment Success/Cancel |
| Auth | Login, Register, Verify Email, Forgot/Reset Password |
| Student | My Courses, Wishlist, Course Learn (video player + curriculum), Quiz Take, Certificate |
| Shared (any authenticated role) | Profile, Settings, Notifications |
| Instructor | Dashboard, My Courses, Course Editor (create/edit), Curriculum Builder, Course Students, Earnings |
| Admin | Dashboard (analytics + charts), Users, Courses, Categories, Payments, Certificates |

## Building for Production

```bash
npm run build
```

Outputs a static `dist/` folder — deploy it to any static host (Vercel, Netlify,
Cloudflare Pages, S3+CloudFront, etc.). Remember to set the production
environment variables (`VITE_API_BASE_URL` pointing at your deployed backend,
and the live/test Stripe publishable key) in your host's dashboard before
building, since Vite inlines `import.meta.env.VITE_*` values at build time.
