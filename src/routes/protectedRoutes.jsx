import { PERMISSIONS } from '@/common/constants';

import DashboardPage from '@/modules/dashboard/pages/DashboardPage';
import ProductsPage from '@/modules/products/pages/ProductsPage';
import BrandsPage from '@/modules/brands/pages/BrandsPage';
import CategoriesPage from '@/modules/categories/pages/CategoriesPage';
import UsersPage from '@/modules/users/pages/UsersPage';
import RolesPage from '@/modules/roles/pages/RolesPage';
import PermissionsPage from '@/modules/permissions/pages/PermissionsPage';
import NotificationsPage from '@/modules/notifications/pages/NotificationsPage';

export const protectedRoutes = [
  {
    path: '/dashboard',
    element: <DashboardPage />,
    permission: PERMISSIONS.DASHBOARD_VIEW,
    meta: {
      title: 'Dashboard',
      showInSidebar: true,
      showBreadcrumb: true,
    },
  },
  {
    path: '/products',
    element: <ProductsPage />,
    permission: PERMISSIONS.PRODUCT_VIEW,
    meta: {
      title: 'Products',
      showInSidebar: true,
      showBreadcrumb: true,
    },
  },
  {
    path: '/brands',
    element: <BrandsPage />,
    permission: PERMISSIONS.BRAND_VIEW,
    meta: {
      title: 'Brands',
      showInSidebar: true,
      showBreadcrumb: true,
    },
  },
  {
    path: '/categories',
    element: <CategoriesPage />,
    permission: PERMISSIONS.CATEGORY_VIEW,
    meta: {
      title: 'Categories',
      showInSidebar: true,
      showBreadcrumb: true,
    },
  },
  {
    path: '/users',
    element: <UsersPage />,
    permission: PERMISSIONS.USER_VIEW,
    meta: {
      title: 'Users',
      showInSidebar: true,
      showBreadcrumb: true,
    },
  },
  {
    path: '/roles',
    element: <RolesPage />,
    permission: PERMISSIONS.ROLE_VIEW,
    meta: {
      title: 'Roles',
      showInSidebar: true,
      showBreadcrumb: true,
    },
  },
  {
    path: '/permissions',
    element: <PermissionsPage />,
    permission: PERMISSIONS.PERMISSION_VIEW,
    meta: {
      title: 'Permissions',
      showInSidebar: true,
      showBreadcrumb: true,
    },
  },
  {
    path: '/notifications',
    element: <NotificationsPage />,
    meta: {
      title: 'Notifications',
      showInSidebar: false,
      showBreadcrumb: true,
    },
  },
];
