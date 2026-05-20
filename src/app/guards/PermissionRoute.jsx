import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/app/stores/authStore';

export default function PermissionRoute({ permission, permissions, requireAll = false, children }) {
  const user = useAuthStore((state) => state.user);
  const userPermissions = user?.permissions || [];

  let hasAccess = false;

  if (permission) {
    hasAccess = userPermissions.includes(permission);
  } else if (permissions && Array.isArray(permissions)) {
    if (requireAll) {
      hasAccess = permissions.every(p => userPermissions.includes(p));
    } else {
      hasAccess = permissions.some(p => userPermissions.includes(p));
    }
  } else {
    hasAccess = true;
  }

  if (!hasAccess) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
