# React RBAC ERP Template

A scalable, enterprise-grade ERP frontend starter template built with React, Vite, TailwindCSS, Ant Design, and comprehensive RBAC (Role-Based Access Control) architecture.

## Features

✨ **Backend Agnostic** - Works with Firebase, NestJS, Django, or any JWT-based backend  
🔐 **Permission-Based RBAC** - Granular access control with permission checking  
🎨 **Premium UI** - Built with Ant Design and TailwindCSS (Purple theme)  
⚡ **Fast Development** - Vite for instant HMR and optimized builds  
🎭 **Smooth Animations** - Framer Motion for subtle, enterprise-appropriate transitions  
📦 **Module Architecture** - Scalable folder structure for large applications  
🔄 **State Management** - Zustand for lightweight, reactive state  
🛡️ **Route Guards** - Multi-level protection (authentication + permissions)  
🔌 **Service Layer** - Axios-based API abstraction with auto token refresh  

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool
- **React Router DOM 7** - Routing
- **TailwindCSS 4** - Utility-first CSS
- **Ant Design 6** - Component library
- **Framer Motion** - Animations
- **Zustand** - State management
- **Axios** - HTTP client
- **Lucide React** - Icons

## Project Structure

```
src/
├── app/                    # Application core
│   ├── guards/            # Route protection (ProtectedRoute, PermissionRoute)
│   ├── layouts/           # Layouts (AuthLayout, ProtectedLayout)
│   ├── providers/         # Context providers (AuthProvider)
│   ├── stores/            # Zustand stores (authStore, uiStore, notificationStore)
│   └── App.jsx            # Root app component
├── common/                 # Shared resources
│   ├── components/        # Reusable components (PageWrapper, PermissionGuard, etc.)
│   ├── constants/         # App constants and permissions
│   ├── services/          # API services (authService, productService, etc.)
│   └── utils/             # Utility functions (permissions, storage, helpers)
├── config/                 # Configuration
│   └── sidebarConfig.jsx  # Sidebar menu configuration
├── firebase/               # Firebase integration (isolated)
├── modules/                # Feature modules
│   ├── auth/              # Authentication (Login, Register, Forgot Password)
│   ├── dashboard/         # Dashboard
│   ├── products/          # Products management
│   ├── brands/            # Brands management
│   ├── categories/        # Categories management
│   ├── users/             # User management
│   ├── roles/             # Role management
│   ├── permissions/       # Permission overview
│   └── notifications/     # Notifications
└── routes/                 # Route configuration
    ├── index.jsx          # Main router
    └── protectedRoutes.jsx # Protected route definitions
```

## Getting Started

### Installation

```bash
# Install dependencies
yarn

# Copy environment variables
cp .env.example .env

# Start development server
yarn dev
```

### Environment Variables

```env
VITE_API_BASE_URL=http://localhost:3000/api

# Firebase (optional)
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Authentication System

This template uses a **permission-based RBAC system** instead of hardcoded role checks.

### Permission Structure

```javascript
// ❌ Avoid hardcoded roles
if (user.role === 'admin') { }

// ✅ Use permission checks
if (hasPermission('product.create')) { }
```

### Route Protection

```javascript
// In routes configuration
{
  path: '/products',
  element: <ProductsPage />,
  permission: 'product.view', // Auto-protected
}
```

### Component Protection

```javascript
// Hide/show based on permissions
<PermissionGuard permission="product.create">
  <Button>Add Product</Button>
</PermissionGuard>
```

**Read [AUTH_SYSTEM.md](./AUTH_SYSTEM.md) for complete documentation.**

## Backend Integration

### Expected API Response Format

#### Login Response
```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Product Manager",
    "permissions": [
      "dashboard.view",
      "product.view",
      "product.create",
      "product.update"
    ]
  },
  "token": "jwt_access_token",
  "refreshToken": "jwt_refresh_token"
}
```

### Supported Backends

- **NestJS** - Update `VITE_API_BASE_URL`
- **Django** - Update `VITE_API_BASE_URL`
- **Firebase** - Implement in `src/firebase/authService.js`
- **Any JWT API** - As long as response format matches

## Scripts

```bash
yarn dev          # Start development server
yarn build        # Build for production
yarn preview      # Preview production build
yarn lint         # Run ESLint
```

## Adding New Features

### 1. Add Permission Constant

```javascript
// common/constants/index.js
export const PERMISSIONS = {
  INVOICE_VIEW: 'invoice.view',
  INVOICE_CREATE: 'invoice.create',
};
```

### 2. Create Module

```
modules/invoices/
└── pages/
    └── InvoicesPage.jsx
```

### 3. Add Route

```javascript
// routes/protectedRoutes.jsx
{
  path: '/invoices',
  element: <InvoicesPage />,
  permission: PERMISSIONS.INVOICE_VIEW,
}
```

### 4. Add to Sidebar

```javascript
// config/sidebarConfig.jsx
{
  key: 'invoices',
  label: 'Invoices',
  icon: <FileText size={18} />,
  path: '/invoices',
  permission: PERMISSIONS.INVOICE_VIEW,
}
```

## License

MIT

---

**Built for learning RBAC, practicing backend integration, and rapid enterprise app development.**
