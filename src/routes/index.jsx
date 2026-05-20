import { createBrowserRouter, Navigate } from 'react-router-dom';
import AuthLayout from '@/app/layouts/AuthLayout';
import ProtectedLayout from '@/app/layouts/ProtectedLayout';
import ProtectedRoute from '@/app/guards/ProtectedRoute';
import GuestRoute from '@/app/guards/GuestRoute';
import PermissionRoute from '@/app/guards/PermissionRoute';

import LoginPage from '@/modules/auth/pages/LoginPage';
import RegisterPage from '@/modules/auth/pages/RegisterPage';
import ForgotPasswordPage from '@/modules/auth/pages/ForgotPasswordPage';

import { protectedRoutes } from './protectedRoutes';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '/',
    element: (
      <GuestRoute>
        <AuthLayout />
      </GuestRoute>
    ),
    children: [
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
      {
        path: 'forgot-password',
        element: <ForgotPasswordPage />,
      },
    ],
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <ProtectedLayout />
      </ProtectedRoute>
    ),
    children: protectedRoutes.map((route) => ({
      path: route.path,
      element: route.permission ? (
        <PermissionRoute permission={route.permission}>
          {route.element}
        </PermissionRoute>
      ) : (
        route.element
      ),
    })),
  },
]);
