import { 
  LayoutDashboard, 
  Package, 
  Tag, 
  FolderTree, 
  Users, 
  Shield, 
  Lock 
} from 'lucide-react';
import { PERMISSIONS, ROUTES } from '@/common/constants';

export const sidebarConfig = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard size={18} />,
    path: ROUTES.DASHBOARD,
    permission: PERMISSIONS.DASHBOARD_VIEW,
  },
  {
    key: 'products-menu',
    label: 'Products',
    icon: <Package size={18} />,
    children: [
      {
        key: 'products',
        label: 'All Products',
        path: ROUTES.PRODUCTS,
        permission: PERMISSIONS.PRODUCT_VIEW,
      },
      {
        key: 'brands',
        label: 'Brands',
        path: ROUTES.BRANDS,
        permission: PERMISSIONS.BRAND_VIEW,
      },
      {
        key: 'categories',
        label: 'Categories',
        path: ROUTES.CATEGORIES,
        permission: PERMISSIONS.CATEGORY_VIEW,
      },
    ],
  },
  {
    key: 'users-menu',
    label: 'User Management',
    icon: <Users size={18} />,
    children: [
      {
        key: 'users',
        label: 'Users',
        path: ROUTES.USERS,
        permission: PERMISSIONS.USER_VIEW,
      },
      {
        key: 'roles',
        label: 'Roles',
        path: ROUTES.ROLES,
        permission: PERMISSIONS.ROLE_VIEW,
      },
      {
        key: 'permissions',
        label: 'Permissions',
        path: ROUTES.PERMISSIONS,
        permission: PERMISSIONS.PERMISSION_VIEW,
      },
    ],
  },
];
