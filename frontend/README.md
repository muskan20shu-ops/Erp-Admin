# ERP Admin Frontend

## Overview
This is the frontend for the **ERP Admin Portal**, built with **React 18 and Vite**. It's a modern, responsive single-page application (SPA) that manages Organizations, Users, Roles, Sites, Departments, and displays real-time dashboard analytics.

---

## Technology Stack

| Technology | Purpose |
|-----------|---------|
| **React 18.3.1** | UI library with functional components |
| **React Router 6.16** | Client-side routing and navigation |
| **Vite 5.4.1** | Build tool and dev server (ultra-fast) |
| **Context API** | Global state management (authentication) |
| **localStorage** | Persistent token and user storage |
| **CSS3** | Responsive styling with media queries |

---

## Project Structure

### `/src/` - Main Source Code

#### **App.jsx** - Main App Component
- Wraps entire app with `AuthProvider` (for global auth state)
- Defines all routes with `<Routes>`
- Sets up `ProtectedRoute` component to guard authenticated pages
- Routes:
  - `/login` (public - no auth required)
  - `/` → Dashboard (protected)
  - `/organizations` (protected)
  - `/users` (protected)
  - `/roles` (protected)
  - `/sites` (protected)
  - `/departments` (protected)
  - `/activity-logs` (protected)

#### **main.jsx** - Entry Point
- Renders React app into `#root` div in HTML
- Imports CSS for global styling

### `/src/contexts/` - Global State Management

#### **AuthContext.jsx** - Authentication State
Provides global authentication state using React Context:

```javascript
const { user, token, isAuthenticated, login, logout } = useContext(AuthContext)
```

**What it does:**
- Stores user object (name, email, role, permissions)
- Stores JWT token (authorization header)
- Provides `login()` function (calls backend login API)
- Provides `logout()` function (clears storage, redirects)
- Persists token and user in `localStorage` (survives page refresh)
- Auto-redirects to login if not authenticated

**localStorage keys:**
- `erp_token` - JWT token
- `erp_user` - User object (JSON stringified)

---

### `/src/components/` - Reusable Components

#### **layout/Navbar.jsx** - Top Navigation Bar
```
┌─────────────────────────────────────────┐
│ ERP Admin    [User Name]           │
│                   [user@email.com]      │
│                   [Logout Button]       │
└─────────────────────────────────────────┘
```
- Shows "ERP Admin" branding
- Displays current logged-in user name and email
- Logout button to clear auth and redirect to login

#### **layout/Sidebar.jsx** - Left Navigation Menu
```
┌──────────────────┐
│ Dashboard        │ ← Links to each module
│ Organizations    │
│ Users            │
│ Roles            │
│ Sites            │
│ Departments      │
│ Activity Logs    │
└──────────────────┘
```
- Dark theme background
- Active link highlighted
- Links to all 7 main pages
- Responsive (scrolls on mobile, collapses to horizontal)

#### **layout/AdminLayout.jsx** - Layout Wrapper
```
┌──────────────────────────────────────┐
│ Sidebar         │  Navbar             │
│                 │  ─────────────────  │
│                 │  Main Content Area  │
│                 │  {children}         │
└──────────────────────────────────────┘
```
- Two-column layout (sidebar + main)
- Wraps all protected pages
- Provides consistent layout structure

#### **ProtectedRoute.jsx** - Route Guard
- Checks if user is authenticated
- If no token in localStorage → redirects to login
- If authenticated → renders page component

---

### `/src/pages/` - Page Components

#### **LoginPage.jsx** - Authentication Entry Point
```jsx
<form>
  <input placeholder="Email" />
  <input type="password" placeholder="Password" />
  <button>Login</button>
</form>
```
- Email/password form
- Calls `authService.login()` on submit
- Shows error message if login fails
- Redirects to dashboard on successful login
- **Seed credentials**: `admin@default.com / admin123`

#### **DashboardPage.jsx** - Admin Dashboard (NEW - Recently Updated)
```
┌─────────────────────────────────────────────┐
│ Dashboard                                    │
├─────────────────────────────────────────────┤
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐│
│ │ Org  │ │Users │ │Active│ │Roles │ │Sites ││
│ │  15  │ │  42  │ │  38  │ │   4  │ │   8  ││
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘│
│ ┌────────────────────┐  ┌─────────────────┐ │
│ │ Recent Users       │  │ Recent Activity │ │
│ │ • John Doe         │  │ • User created  │ │
│ │ • Jane Smith       │  │ • Role updated  │ │
│ └────────────────────┘  └─────────────────┘ │
└─────────────────────────────────────────────┘
```

**Structure (Recently Redesigned):**
- `page-header`: Shows "Dashboard" title
- `dashboard-grid`: 6 stat cards in responsive grid
  - Total Organizations
  - Total Users
  - Active Users
  - Total Roles
  - Total Sites
  - Total Departments
- `dashboard-panels`: 2 activity panels
  - Recent Users (shows name and email)
  - Recent Activity (shows action and timestamp)

**Features:**
- Calls `dashboardService.getDashboard()` on mount
- Auto-refreshes every 30 seconds
- Shows "Loading..." while fetching
- Responsive grid (wraps on mobile)

#### **OrganizationsPage.jsx** - Organization Management
**List Section:**
- Table with: Name, Industry, Email, Phone, Actions
- Search bar (filters by name)
- Pagination (10 per page)

**Create Section:**
- Form with: Name, Industry, Email, Phone, Timezone, Subscription Plan
- Submit creates new organization
- Shows success/error message

#### **UsersPage.jsx** - User Management
**List Section:**
- Table with: Name, Email, Phone, Employee Code, Status, Actions
- Search bar
- "Deactivate" button (soft delete - can be reactivated)

**Create Section:**
- Form with: Name, Email, Phone, Password, Role (dropdown), Department (dropdown), Site (dropdown)
- Creates user and assigns to organization

#### **RolesPage.jsx** - Role Management
**List Section:**
- Table with: Name, Description, Permissions, Actions

**Create Section:**
- Form with: Name, Description, Permissions (comma-separated)
- Example: "create:user,edit:user,delete:user"

#### **SitesPage.jsx** - Site/Location Management
**List Section:**
- Table with: Name, Code, Location, City, State, Country, Actions

**Create Section:**
- Form with all fields + timezone

#### **DepartmentsPage.jsx** - Department Management
**List Section:**
- Table with: Name, Status, Actions

**Create Section:**
- Simple form (Name only)

#### **ActivityLogsPage.jsx** - Audit Trail (Read-Only)
**List Section:**
- Table with: User, Action, Entity, Timestamp, Details
- Shows all CRUD operations on all modules
- Pagination for viewing history

---

### `/src/services/` - API Communication Layer

Each service file contains functions that call the backend API:

#### **api.js** - Centralized HTTP Client
```javascript
const response = await request('GET', '/users', { page: 1 })
```
- `request(method, endpoint, data)` wrapper
- Automatically adds `Authorization: Bearer token` header
- Handles JSON parsing
- Returns error if request fails
- **Base URL**: `http://localhost:5000/api` (from .env)

#### **authService.js**
```javascript
login(email, password) → { token, user }
```

#### **dashboardService.js**
```javascript
getDashboard() → { totalOrganizations, totalUsers, activeUsers, ... }
```

#### **organizationService.js**
```javascript
getOrganizations(page, limit, search) → { data: [...], total }
createOrganization(orgData) → { id, name, ... }
```

#### **userService.js**
```javascript
getUsers(page, limit, search) → { data: [...], total }
createUser(userData) → { id, name, email, ... }
deactivateUser(userId) → { success: true }
```

#### **roleService.js**
```javascript
getRoles() → [{ id, name, permissions, ... }]
createRole(roleData) → { id, name, ... }
```

#### **siteService.js**
```javascript
getSites() → [{ id, name, code, ... }]
createSite(siteData) → { id, name, ... }
```

#### **departmentService.js**
```javascript
getDepartments() → [{ id, name, ... }]
createDepartment(deptData) → { id, name, ... }
```

#### **activityLogService.js**
```javascript
getActivityLogs(page, limit) → { data: [...], total }
```

---

### `/src/styles.css` - Global Styling (Recently Updated)

**Responsive Design with 3 Breakpoints:**

1. **Desktop (>1200px)**
   - Full sidebar (240px width)
   - Dashboard grid: 6 columns for stat cards
   - Dashboard panels: 2 columns (recent users + activity side-by-side)
   - User email visible in navbar

2. **Tablet (768px - 1200px)**
   - Sidebar 240px (normal)
   - Dashboard grid: 3-4 columns
   - Dashboard panels: 1 column (stacked)
   - User email visible

3. **Mobile (<768px)**
   - Sidebar switches to horizontal (flex-direction: row)
   - Navigation becomes pill-shaped buttons at top
   - Dashboard grid: 1-2 columns max
   - User email HIDDEN (save space)
   - Reduced padding/font sizes

4. **Small Phone (<480px)**
   - Dashboard grid: 1 column only
   - All panels stack vertically
   - Minimal padding and margins

**Key CSS Classes:**
- `.dashboard-grid` - Responsive stat cards layout
- `.card` - Individual stat card styling
- `.card-label` - Gray label text
- `.card-value` - Blue large number
- `.activity-panel` - Activity section styling
- `.user-info` - User name/email container
- `.user-name` - User name text
- `.user-email` - User email text (hidden on mobile)
- `.logout-btn` - Red logout button
- `.empty-state` - Message when no data
- `.list-card` - Table container
- `.form-card` - Form container

---

## Installation & Setup

### Prerequisites
- Node.js 18+ installed
- Backend running on `http://localhost:5000`
- npm or yarn

### Steps

1. **Navigate to frontend folder**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** with:
   ```
   VITE_API_BASE=http://localhost:5000/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:5174`

5. **Open in browser**
   - Go to `http://localhost:5174`
   - Login with: `admin@default.com / admin123`

---

## How It Works: Data Flow Example

### Logging In
```
1. User enters email/password on LoginPage
   ↓
2. Click "Login" button
   ↓
3. LoginPage calls authService.login(email, password)
   ↓
4. authService calls api.request('POST', '/auth/login', {email, password})
   ↓
5. api.js sends request to backend: http://localhost:5000/api/auth/login
   ↓
6. Backend validates credentials, returns JWT token + user object
   ↓
7. authService receives response
   ↓
8. AuthContext saves token and user to:
   - localStorage.erp_token = "jwt_token_here"
   - localStorage.erp_user = JSON.stringify(user)
   ↓
9. React Router redirects to Dashboard
   ↓
10. All subsequent API calls include: Authorization: Bearer jwt_token_here
```

### Viewing Dashboard
```
1. User navigates to /dashboard
   ↓
2. ProtectedRoute checks: Is token in localStorage?
   ↓
3. If yes → Render DashboardPage + AdminLayout
   ↓
4. DashboardPage loads with useEffect:
   - Calls dashboardService.getDashboard()
   - Shows "Loading..." message
   ↓
5. dashboardService makes API request:
   - GET /api/dashboard
   - Includes Authorization header
   ↓
6. Backend processes request, returns stats
   ↓
7. Frontend receives data, renders 6 stat cards + 2 activity panels
   ↓
8. Every 30 seconds, auto-refresh data
```

### Creating New User
```
1. User navigates to /users
   ↓
2. UsersPage loads:
   - Shows list of existing users
   - Shows "Create User" form
   ↓
3. User fills form and clicks "Create"
   ↓
4. UsersPage calls userService.createUser(userData)
   ↓
5. userService makes POST request to /api/users
   - Includes Authorization header
   - Includes form data in body
   ↓
6. Backend:
   - Checks if user has "create:user" permission
   - Validates input (email unique, etc.)
   - Hashes password
   - Saves to MongoDB
   - Logs activity
   ↓
7. Backend returns success response
   ↓
8. Frontend:
   - Shows success message
   - Refreshes user list
   - Clears form
```

---

## Component Hierarchy

```
App.jsx
├── AuthProvider (from AuthContext)
├── Routes
│   ├── LoginPage (public)
│   ├── ProtectedRoute
│   │   └── AdminLayout
│   │       ├── Sidebar
│   │       ├── Navbar
│   │       └── MainContent
│   │           ├── DashboardPage
│   │           ├── OrganizationsPage
│   │           ├── UsersPage
│   │           ├── RolesPage
│   │           ├── SitesPage
│   │           ├── DepartmentsPage
│   │           └── ActivityLogsPage
```

---

## Environment Variables

Create a `.env` file in the `/frontend` folder:

```
VITE_API_BASE=http://localhost:5000/api
```

This tells the frontend where the backend API is running.

---

## Features

### 1. **Authentication**
- Login with email/password
- JWT token stored in localStorage
- Token persists across page refreshes
- Auto-logout on token expiration

### 2. **Role-Based Access Control (RBAC)**
- Different pages based on user permissions
- All API requests checked on backend
- Frontend shows appropriate UI based on role

### 3. **Real-Time Dashboard**
- Shows organization metrics
- Auto-refreshes every 30 seconds
- Displays recent users and activity

### 4. **Responsive Design**
- Works on desktop, tablet, mobile
- Cards wrap and reflow based on screen size
- Touch-friendly buttons and forms
- User email hidden on small screens to save space

### 5. **Multi-Tenant Support**
- Users only see data from their organization
- Organization field on all data
- Tenant isolation enforced on backend

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot reach backend" | Check VITE_API_BASE in .env, backend running on 5000 |
| "Login fails" | Check credentials (admin@default.com / admin123), backend running |
| "Blank page after login" | Check browser console for errors, verify token in localStorage |
| "API token invalid" | Token expired (7 days) or backend JWT_SECRET changed |
| "Port 5174 already in use" | Kill process or use different port with `npm run dev -- --port 3000` |

---

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start dev server (http://localhost:5174)
npm run build    # Build for production (creates dist/ folder)
npm run preview  # Preview production build locally
```

---

## Production Build

To build for production:

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready to deploy to Vercel or other hosting services.

---

## Summary

This frontend is a **modern, responsive, enterprise-grade** admin portal that:
- ✅ Uses **functional React components** (no class components)
- ✅ Manages **global state** with Context API
- ✅ Implements **protected routes** for authentication
- ✅ Provides **responsive design** for all devices
- ✅ Communicates with **modular backend API**
- ✅ Shows **real-time dashboard analytics**
- ✅ Manages **multiple resources** (orgs, users, roles, sites, depts)
- ✅ Logs all **activities** for audit trail

**Tech highlights:**
- Vite for ultra-fast development
- React 18 with hooks
- Responsive CSS with mobile-first approach
- localStorage for persistence
- Centralized API layer for maintainability 🚀
