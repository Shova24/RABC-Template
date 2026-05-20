import { useAuthStore } from '@/app/stores/authStore';
import { hasPermission } from '@/common/utils/permissions';

export default function PermissionGuard({ permission, permissions, requireAll = false, fallback = null, children }) {
  const user = useAuthStore((state) => state.user);
  const userPermissions = user?.permissions || [];

  let hasAccess = false;

  if (permission) {
    hasAccess = hasPermission(userPermissions, permission);
  } else if (permissions && Array.isArray(permissions)) {
    if (requireAll) {
      hasAccess = permissions.every(p => hasPermission(userPermissions, p));
    } else {
      hasAccess = permissions.some(p => hasPermission(userPermissions, p));
    }
  } else {
    hasAccess = true;
  }

  if (!hasAccess) {
    return fallback;
  }

  return <>{children}</>;
}
