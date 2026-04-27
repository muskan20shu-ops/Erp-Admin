# ERP Lite Admin Backend API

## Overview
This is the backend server for the **ERP Lite Admin Portal**, built with **Node.js, Express, and MongoDB**. It provides RESTful APIs for managing Organizations, Users, Roles, Sites, Departments, and Dashboard analytics with Role-Based Access Control (RBAC).

## ✅ Modular Architecture Confirmed

**YES, the backend uses a MODULAR ARCHITECTURE** - specifically the **MVC (Model-View-Controller) pattern** with clear separation of concerns:

```
src/
├── models/           → Database schemas (Data layer)
├── services/         → Business logic layer
├── controllers/      → Request handlers (API layer)
├── routes/           → Route definitions
├── middlewares/      → Authentication, validation, error handling
├── config/           → Database connection
├── utils/            → Seed data, helper functions
└── index.js          → Server entry point
```

### Why Modular?
- **Separation of Concerns**: Each layer has a single responsibility
- **Reusability**: Services can be used by multiple controllers
- **Maintainability**: Easy to locate and update specific features
- **Testability**: Each module can be tested independently
- **Scalability**: Simple to add new features without affecting existing code

---

## Technology Stack

| Technology | Purpose |
|-----------|---------|
| **Node.js 18+** | JavaScript runtime |
| **Express.js 4.18** | Web framework |
| **MongoDB Atlas** | Cloud database |
| **Mongoose 7.0+** | MongoDB ODM (Object Document Mapper) |
| **JWT (jsonwebtoken)** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **morgan** | HTTP request logging |
| **cors** | Cross-origin request handling |
| **dotenv** | Environment variable management |

---

## Project Structure

### `/src/models/` - Database Schemas
Each file defines a MongoDB schema using Mongoose:

- **User.js** - Stores user data (name, email, password, phone, role, organization, department, site)
- **Organization.js** - Stores organization/company info (name, industry, subscription, timezone)
- **Role.js** - Stores role definitions with permissions array (e.g., "admin", "manager", "employee")
- **Site.js** - Stores physical site/location info (name, code, city, country, timezone)
- **Department.js** - Stores department info (name, organization reference)
- **ActivityLog.js** - Stores audit trail of all CRUD operations

**Key Pattern**: All data models include `organization` field for **tenant isolation** (multi-organization support)

### `/src/services/` - Business Logic Layer
Each file contains the actual business logic and database operations:

- **authService.js**
  - `login()` - Authenticates user with email/password
  - `createInitialAdmin()` - Seeds first admin user on startup
  
- **organizationService.js**
  - CRUD operations: `getOrganizations()`, `getOrganizationById()`, `createOrganization()`, `updateOrganization()`, `deleteOrganization()`
  - Search/filter/pagination support

- **userService.js**
  - `getUsers()`, `getUserById()`, `createUser()`, `updateUser()`, `deleteUser()`, `deactivateUser()`
  - Password hashing with bcryptjs
  - Validation of role, department, site references

- **roleService.js**
  - CRUD operations for roles
  - `deleteRole()` prevents deletion if role is assigned to users

- **siteService.js**
  - CRUD operations for sites
  - Validation prevents duplicate site codes

- **departmentService.js**
  - CRUD operations for departments
  - Unique department names per organization

- **dashboardService.js**
  - `getDashboard()` - Returns analytics (total counts, recent users, recent activities)

- **activityLogService.js**
  - `getActivityLogs()` - Retrieves audit logs
  - `captureActivity()` - Records every CRUD operation

### `/src/controllers/` - Request Handlers
Each controller receives HTTP requests, calls appropriate service, and returns JSON response:

- **authController.js** - `login()` endpoint
- **organizationController.js** - All organization CRUD endpoints
- **userController.js** - All user CRUD endpoints + deactivate
- **roleController.js** - All role CRUD endpoints
- **siteController.js** - All site CRUD endpoints
- **departmentController.js** - All department CRUD endpoints
- **dashboardController.js** - Dashboard data endpoint
- **activityLogController.js** - Activity logs retrieval

**Key Pattern**: All controllers use `asyncHandler()` middleware to catch errors automatically

### `/src/middlewares/` - Middleware Functions

- **auth.js** - `auth()` middleware
  - Extracts JWT token from Authorization header
  - Verifies token with JWT_SECRET
  - Populates `req.user` with user data and role
  - Blocks requests without valid token

- **permissions.js** - `checkPermission()` middleware factory
  - Checks if user's role has required permission
  - Example: `checkPermission("create:user")` blocks non-admin users
  - Used on every protected route

- **errorHandler.js** - Global error handler
  - Catches all errors from controllers/services
  - Returns consistent JSON error response with status and message

- **asyncHandler.js** - Wrapper for async route handlers
  - Catches promise rejections automatically
  - Prevents "unhandled promise rejection" crashes

- **validateRequest.js** - Schema validation (prepared for future use)

### `/src/routes/` - API Route Definitions

Each file defines REST endpoints for a resource:

- **authRoutes.js**
  ```
  POST /api/auth/login
  ```

- **organizationRoutes.js**
  ```
  GET    /api/organizations
  GET    /api/organizations/:id
  POST   /api/organizations
  PUT    /api/organizations/:id
  DELETE /api/organizations/:id
  ```

- **userRoutes.js**
  ```
  GET    /api/users
  GET    /api/users/:id
  POST   /api/users
  PUT    /api/users/:id
  DELETE /api/users/:id
  PATCH  /api/users/:id/deactivate
  ```

Similar patterns for roles, sites, departments, plus:
- **dashboardRoutes.js**: `GET /api/dashboard`
- **activityLogRoutes.js**: `GET /api/activity-logs`

**All endpoints are protected with `auth` middleware + permission checks**

### `/src/config/` - Configuration

- **db.js** - MongoDB connection setup
  - Connects to MongoDB Atlas using `MONGODB_URI` from .env
  - Handles connection errors

### `/src/utils/` - Utilities

- **seedData.js** - Initial data seeding
  - Creates admin user on first server startup
  - Default credentials: `admin@default.com / admin123`
  - Checks if admin already exists to prevent duplicates

### `/src/index.js` - Server Entry Point

- Connects to MongoDB
- Seeds initial data if needed
- Starts Express server on port from `PORT` env variable (5000)
- Mounts all route groups

---

## Installation & Setup

### Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account (free tier available)
- npm or yarn

### Steps

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** with:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name
   JWT_SECRET=your_super_secret_key_here_minimum_32_chars
   PORT=5000
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

---

## API Endpoints

### Authentication
```
POST /api/auth/login
Body: { email: "admin@default.com", password: "admin123" }
Response: { token: "jwt_token_here", user: {...} }
```

### Organizations (All require JWT token)
```
GET    /api/organizations?page=1&limit=10&search=name
GET    /api/organizations/:id
POST   /api/organizations (requires "create:organization" permission)
PUT    /api/organizations/:id (requires "edit:organization" permission)
DELETE /api/organizations/:id (requires "delete:organization" permission)
```

### Users
```
GET    /api/users?page=1&limit=10
GET    /api/users/:id
POST   /api/users (requires "create:user" permission)
PUT    /api/users/:id (requires "edit:user" permission)
DELETE /api/users/:id (requires "delete:user" permission)
PATCH  /api/users/:id/deactivate (requires "edit:user" permission)
```

### Roles
```
GET    /api/roles
GET    /api/roles/:id
POST   /api/roles (requires "create:role" permission)
PUT    /api/roles/:id (requires "edit:role" permission)
DELETE /api/roles/:id (requires "delete:role" permission)
```

### Sites
```
GET    /api/sites
POST   /api/sites (requires "create:site" permission)
PUT    /api/sites/:id (requires "edit:site" permission)
DELETE /api/sites/:id (requires "delete:site" permission)
```

### Departments
```
GET    /api/departments
POST   /api/departments (requires "create:department" permission)
PUT    /api/departments/:id (requires "edit:department" permission)
DELETE /api/departments/:id (requires "delete:department" permission)
```

### Dashboard
```
GET /api/dashboard
Response: { totalOrganizations, totalUsers, activeUsers, totalRoles, totalSites, totalDepartments, recentUsers, recentActivities }
```

### Activity Logs
```
GET /api/activity-logs?page=1&limit=20
Response: List of all CRUD operations with timestamps and user info
```

---

## Key Features

### 1. **JWT Authentication**
- User logs in with email/password
- Server returns JWT token valid for 7 days
- Token sent in all subsequent requests: `Authorization: Bearer token_here`
- Server verifies token before allowing access

### 2. **Role-Based Access Control (RBAC)**
- Each role has `permissions` array (e.g., ["create:user", "edit:user", "delete:user"])
- Every protected route checks if user's role has required permission
- Example: Only "admin" role can delete users

### 3. **Multi-Tenant Architecture**
- All data models include `organization` field
- Users can only see/modify data from their organization
- Prevents data leakage between organizations

### 4. **Activity Logging (Audit Trail)**
- Every CREATE, UPDATE, DELETE operation is logged
- Log includes: user, action, entity, timestamp, details
- Helps with compliance and debugging

### 5. **Password Security**
- Passwords hashed with bcryptjs (10 salt rounds)
- Never stored in plain text
- When user logs in, password is compared with hash

---

## Environment Variables

Create a `.env` file in the `/backend` folder:

```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/database
JWT_SECRET=your_secret_key_at_least_32_chars_long
PORT=5000
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

**IMPORTANT**: Never commit `.env` to version control - it contains secrets!

---

## Seeding Initial Data

On first server startup:
1. Server checks if admin user exists
2. If not, creates: `admin@default.com` with password `admin123`
3. Creates default organization "Default Org"
4. Creates default role "Admin" with all permissions

This allows you to log in immediately without setup.

---

## Data Flow Example: Creating a User

```
1. Frontend sends: POST /api/users with { name, email, phone, password, roleId, organizationId }

2. Express router → userRoutes.js receives request

3. Middleware checks:
   - auth.js verifies JWT token
   - permissions.js checks "create:user" permission

4. Controller → userController.js
   - Extracts data from request body
   - Calls userService.createUser()

5. Service → userService.js
   - Validates input (email unique, role/org exist)
   - Hashes password with bcryptjs
   - Saves user to MongoDB

6. After success:
   - activityLogService.captureActivity() logs the create action
   - Controller returns response to frontend

7. On error:
   - errorHandler catches it
   - Returns JSON error to frontend
```

---

## Development Tips

### Viewing Logs
```bash
# Server logs request method, path, and response time
# Example: POST /api/users 201 45.234 ms
```

### Debugging
- All errors go through `errorHandler.js` middleware
- Check console for clear error messages
- MongoDB errors indicate schema/validation issues

### Adding a New Feature
1. Create model in `/models` (schema)
2. Create service in `/services` (business logic)
3. Create controller in `/controllers` (request handlers)
4. Create routes in `/routes` (API endpoints)
5. Mount route in `/src/app.js`

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "MongoDB connection failed" | Check MONGODB_URI in .env and MongoDB Atlas IP whitelist |
| "Invalid token" | Token expired (7 days) or wrong JWT_SECRET |
| "Permission denied" | User's role doesn't have required permission |
| "Port already in use" | Kill process: `lsof -ti:5000 \| xargs kill -9` |

---

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start with nodemon (auto-reload on changes)
npm start        # Start without nodemon
```

---

## Summary

This backend demonstrates **enterprise-grade modular architecture** with clear separation between:
- **Data Layer** (models)
- **Business Layer** (services)
- **API Layer** (controllers)
- **Security Layer** (middlewares)
- **Routing Layer** (routes)

Each component has a single responsibility, making it easy to maintain, test, and scale. 🚀
