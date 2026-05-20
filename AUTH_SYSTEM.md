# Authentication & Authorization System

## Overview

This ERP starter template implements a scalable, backend-agnostic authentication and Role-Based Access Control (RBAC) authorization system. The architecture is designed to work seamlessly with Firebase, NestJS, Django, or any JWT-based backend.

## Architecture Philosophy

### Backend Abstraction

The system is intentionally **decoupled from any specific backend implementation**. This allows you to:

- Swap between Firebase, NestJS, Django, or any other backend without rewriting core logic
- Practice different backend technologies using the same frontend
- Migrate from one backend to another with minimal changes
- Test with mock APIs during development

### Permission-Based Authorization

Instead of hardcoded role checks like `role === "admin"`, the system uses **granular permission-based checks**:

```javascript
// ❌ BAD: Hardcoded role checks
if (user.role === 'admin') {
  // show admin features
}

// ✅ GOOD: Permission-based checks
if (hasPermission(userPermissions, 'product.create')) {
  // show create product button
}
```

This approach provides:
- Fine-grained access control
- Easier role customization
- Better scalability as requirements grow
- Clearer separation of concerns

---

## Authentication Flow

### 1. Login Process

```
User enters credentials
    ↓
LoginPage calls authService.login()
    ↓
API returns { user, token, refreshToken }
    ↓
authStore.setAuth() saves tokens and user
    ↓
Navigate to /dashboard
```

**Implementation:**
- `authService.login()` in `common/services/index.js` sends credentials to backend
- Response tokens stored in localStorage via `tokenStorage`
- User data stored in authStore (Zustand)
- JWT token automatically attached to all API requests via axios interceptor

### 2. Session Persistence

```
App loads
    ↓
AuthProvider checks if token exists
    ↓
If exists: fetch current user data
    ↓
Update authStore with fresh user data
    ↓
Render app
```

**Implementation:**
- `AuthProvider` component wraps the entire app
- On mount, checks localStorage for existing token
- If found, calls `authService.getCurrentUser()` to refresh user data
- Handles token expiration and session restoration

### 3. Token Refresh

```
API call returns 401 Unauthorized
    ↓
Axios interceptor catches error
    ↓
Attempt token refresh with refreshToken
    ↓
If successful: retry original request
    ↓
If failed: clear auth and redirect to /login
```

**Implementation:**
- Response interceptor in `apiClient.js`
- Automatically refreshes expired tokens
- Transparent to the rest of the application
- Prevents unnecessary logouts

### 4. Logout Process

```
User clicks logout
    ↓
Call authStore.clearAuth()
    ↓
Clear tokens from localStorage
    ↓
Clear user from store
    ↓
Navigate to /login
```

---

## Authorization Flow

### RBAC Structure

#### Permissions (Granular Actions)

Permissions represent **specific actions** in the system:

```javascript
PERMISSIONS = {
  DASHBOARD_VIEW: 'dashboard.view',
  
  PRODUCT_VIEW: 'product.view',
  PRODUCT_CREATE: 'product.create',
  PRODUCT_UPDATE: 'product.update',
  PRODUCT_DELETE: 'product.delete',
  
  USER_VIEW: 'user.view',
  USER_CREATE: 'user.create',
  // ... etc
}
```

Naming convention: `<resource>.<action>`

#### Roles (Permission Collections)

Roles are **arrays of permissions**:

```javascript
// Backend response example
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "role": "Product Manager",
    "permissions": [
      "dashboard.view",
      "product.view",
      "product.create",
      "product.update",
      "brand.view",
      "category.view"
    ]
  }
}
```

Roles don't determine access directly—their **permissions** do.

### Permission Checking

#### 1. Route-Level Protection

```javascript
// In routes/protectedRoutes.jsx
{
  path: '/products',
  element: <ProductsPage />,
  permission: PERMISSIONS.PRODUCT_VIEW,
}

// Wrapped with PermissionRoute in routes/index.jsx
<PermissionRoute permission={route.permission}>
  {route.element}
</PermissionRoute>
```

Users without the required permission are redirected to `/unauthorized`.

#### 2. Component-Level Protection

```javascript
// Hide/show UI elements based on permissions
<PermissionGuard permission={PERMISSIONS.PRODUCT_CREATE}>
  <Button>Add Product</Button>
</PermissionGuard>

// Multiple permissions (any)
<PermissionGuard permissions={['product.update', 'product.delete']}>
  <ActionButtons />
</PermissionGuard>

// Multiple permissions (all required)
<PermissionGuard permissions={['product.update', 'brand.update']} requireAll>
  <BulkEditButton />
</PermissionGuard>
```

#### 3. Sidebar Menu Filtering

```javascript
// In Sidebar component
const filteredMenuItems = filterByPermission(sidebarConfig, userPermissions);
```

Menu items without required permissions are automatically hidden.

#### 4. Programmatic Checks

```javascript
// Using authStore
const hasPermission = useAuthStore((state) => state.hasPermission);

if (hasPermission('product.delete')) {
  // perform delete action
}

// Using utility function
import { hasPermission } from '@/common/utils/permissions';

if (hasPermission(user.permissions, 'product.create')) {
  // show create form
}
```

---

## Route Protection System

### 1. Guest Routes (Unauthenticated Only)

```javascript
<GuestRoute>
  <AuthLayout />
</GuestRoute>
```

Redirects authenticated users to `/dashboard`.

Used for: Login, Register, Forgot Password pages.

### 2. Protected Routes (Authenticated Only)

```javascript
<ProtectedRoute>
  <ProtectedLayout />
</ProtectedRoute>
```

Redirects unauthenticated users to `/login`.

Used for: All dashboard pages.

### 3. Permission Routes (Authenticated + Permission)

```javascript
<PermissionRoute permission="product.view">
  <ProductsPage />
</PermissionRoute>
```

Requires authentication AND specific permission.

Redirects unauthorized users to `/unauthorized`.

### Guard Hierarchy

```
ProtectedRoute (requires authentication)
    ↓
PermissionRoute (requires specific permission)
    ↓
Component renders
```

---

## Backend Integration Strategy

### Current Implementation: REST API with JWT

**Service Layer** (`common/services/index.js`):

```javascript
export const authService = {
  async login(credentials) {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data; // { user, token, refreshToken }
  },
  
  async getCurrentUser() {
    const response = await apiClient.get('/auth/me');
    return response.data; // { user }
  },
}
```

**Axios Configuration** (`common/services/apiClient.js`):

- Automatically attaches JWT token to all requests
- Handles token refresh on 401 errors
- Configurable base URL via environment variables

### Switching to Firebase

**Step 1:** Implement Firebase SDK in `firebase/authService.js`

```javascript
import { signInWithEmailAndPassword, getAuth } from 'firebase/auth';

export const firebaseAuthService = {
  async signIn(email, password) {
    const auth = getAuth();
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken();
    
    // Map to standard format
    return {
      user: {
        id: userCredential.user.uid,
        email: userCredential.user.email,
        permissions: [], // Fetch from Firestore
      },
      token,
    };
  },
}
```

**Step 2:** Update `authService` to use Firebase

```javascript
// In common/services/index.js
import { firebaseAuthService } from '@/firebase';

export const authService = {
  async login(credentials) {
    return firebaseAuthService.signIn(credentials.email, credentials.password);
  },
}
```

**Step 3:** Update axios interceptor to use Firebase tokens

```javascript
// In apiClient.js
const token = await auth.currentUser?.getIdToken();
```

### Switching to NestJS/Django

Simply update the `API_BASE_URL` and ensure backend returns:

```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Admin",
    "permissions": ["dashboard.view", "product.create", ...]
  },
  "token": "jwt_token_here",
  "refreshToken": "refresh_token_here"
}
```

No frontend changes needed if the response format matches.

---

## Firebase vs JWT Handling Strategy

### Why Keep Firebase Isolated?

1. **Flexibility:** Not all projects need Firebase
2. **Learning:** Practice different backends without rewriting auth logic
3. **Migration:** Easy to move away from Firebase later
4. **Testing:** Mock APIs easier than Firebase emulators

### When to Use Firebase

- Realtime features needed (Firestore, Realtime Database)
- Built-in authentication providers (Google, GitHub, etc.)
- Rapid prototyping without backend
- Mobile app integration

### When to Use JWT Backend

- Custom business logic needed
- Integration with existing systems
- More control over authentication flow
- Team preference for Node.js/Python/etc.

### Hybrid Approach

You can use **Firebase for authentication** and **custom backend for business logic**:

```javascript
// Login with Firebase
const { token } = await firebaseAuthService.signIn(email, password);

// Use Firebase token for your backend
apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;

// Your backend verifies Firebase token
const response = await apiClient.get('/products');
```

---

## Permission Architecture Deep Dive

### Why Permissions Over Roles?

**Problem with role-based checks:**

```javascript
// Rigid and hard to maintain
if (user.role === 'admin' || user.role === 'super_admin') {
  // show feature
}
```

Every new role requires code changes across the entire frontend.

**Solution with permission-based checks:**

```javascript
// Flexible and maintainable
if (hasPermission(user.permissions, 'feature.access')) {
  // show feature
}
```

Backend controls which roles have which permissions. Frontend just checks permissions.

### Permission Naming Convention

```
<resource>.<action>

Examples:
- product.view
- product.create
- product.update
- product.delete
- user.view
- role.manage
```

Benefits:
- Clear and consistent
- Easy to understand
- Scalable
- Self-documenting

### Dynamic Permission Assignment

Permissions are assigned **at the backend** based on roles:

```javascript
// Backend: Role definition
{
  "roleName": "Product Manager",
  "permissions": [
    "dashboard.view",
    "product.view",
    "product.create",
    "product.update",
    "brand.view",
    "category.view"
  ]
}
```

Frontend receives the resolved permission array and checks it.

### Wildcard Permissions (Optional Enhancement)

For advanced use cases, you could implement wildcards:

```javascript
// Backend sends
permissions: ["product.*", "brand.view"]

// Frontend checks
hasPermission(permissions, "product.create") // true (matches product.*)
hasPermission(permissions, "brand.delete")  // false
```

This requires custom `hasPermission` logic to handle wildcards.

---

## State Management

### Auth Store (Zustand)

**Location:** `app/stores/authStore.js`

**State:**
```javascript
{
  user: { id, name, email, role, permissions },
  token: "jwt_token",
  isAuthenticated: true/false,
  isLoading: false,
}
```

**Actions:**
- `setAuth(user, token, refreshToken)` - Save authentication data
- `setUser(user)` - Update user data only
- `clearAuth()` - Logout
- `hasPermission(permission)` - Check single permission
- `hasAnyPermission([permissions])` - Check if user has any of the permissions
- `hasAllPermissions([permissions])` - Check if user has all permissions

**Usage:**

```javascript
const { user, isAuthenticated, hasPermission } = useAuthStore();

if (hasPermission('product.create')) {
  // render create button
}
```

### UI Store (Zustand)

**Location:** `app/stores/uiStore.js`

**State:**
```javascript
{
  sidebarCollapsed: false,
  sidebarOpen: true,
}
```

Controls sidebar state across the application.

### Notification Store (Zustand)

**Location:** `app/stores/notificationStore.js`

**State:**
```javascript
{
  notifications: [],
  unreadCount: 0,
}
```

Manages in-app notifications independently of authentication.

---

## Security Considerations

### Token Storage

**Current Implementation:** localStorage

**Pros:**
- Persists across sessions
- Simple to implement

**Cons:**
- Vulnerable to XSS attacks

**Alternative:** httpOnly cookies (requires backend setup)

### XSS Protection

- Sanitize all user inputs
- Use React's built-in XSS protection (automatic escaping)
- Avoid `dangerouslySetInnerHTML` unless necessary

### CSRF Protection

- JWT in localStorage is immune to CSRF
- If using cookies, implement CSRF tokens

### Token Expiration

- Short-lived access tokens (15-60 minutes)
- Long-lived refresh tokens (7-30 days)
- Automatic refresh via axios interceptor

---

## Testing the System

### Mock User Data

Create test users with different permission sets:

```javascript
// Admin user
{
  "permissions": ["*"] // All permissions
}

// Product Manager
{
  "permissions": [
    "dashboard.view",
    "product.view",
    "product.create",
    "product.update"
  ]
}

// Viewer
{
  "permissions": [
    "dashboard.view",
    "product.view"
  ]
}
```

Test that UI elements hide/show correctly based on permissions.

### Backend Mock

For development without a backend:

1. Create mock API responses in `common/services/index.js`
2. Return hardcoded user data with different permission sets
3. Test permission-based UI rendering

---

## Extending the System

### Adding New Permissions

1. Add permission constant:
```javascript
// In common/constants/index.js
export const PERMISSIONS = {
  // ... existing
  INVOICE_CREATE: 'invoice.create',
};
```

2. Add to route configuration:
```javascript
// In routes/protectedRoutes.jsx
{
  path: '/invoices',
  element: <InvoicesPage />,
  permission: PERMISSIONS.INVOICE_CREATE,
}
```

3. Backend assigns permission to roles

Frontend automatically respects the new permission.

### Adding New Roles

**No frontend changes needed!**

Create role on backend with appropriate permissions. Frontend just checks permissions.

### Custom Permission Logic

Override `hasPermission` in authStore for custom rules:

```javascript
hasPermission: (permission) => {
  const { user } = get();
  
  // Admin bypass
  if (user.role === 'super_admin') return true;
  
  // Regular permission check
  return user.permissions?.includes(permission);
}
```

---

## Summary

This authentication and authorization system provides:

✅ **Backend Agnostic** - Works with any JWT or Firebase backend  
✅ **Permission-Based** - Fine-grained access control  
✅ **Scalable** - Easy to add new permissions and roles  
✅ **Maintainable** - Centralized permission checking  
✅ **Secure** - Token refresh, route guards, component protection  
✅ **Flexible** - Swap backends without rewriting logic  

Perfect for learning RBAC, practicing different backends, and building production-ready enterprise applications.
