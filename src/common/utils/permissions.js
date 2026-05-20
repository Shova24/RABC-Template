export function hasPermission(userPermissions, requiredPermission) {
  if (!userPermissions || !Array.isArray(userPermissions)) {
    return false;
  }

  if (!requiredPermission) {
    return true;
  }

  return userPermissions.includes(requiredPermission);
}

export function hasAnyPermission(userPermissions, requiredPermissions) {
  if (!userPermissions || !Array.isArray(userPermissions)) {
    return false;
  }

  if (!requiredPermissions || !Array.isArray(requiredPermissions) || requiredPermissions.length === 0) {
    return true;
  }

  return requiredPermissions.some(permission => userPermissions.includes(permission));
}

export function hasAllPermissions(userPermissions, requiredPermissions) {
  if (!userPermissions || !Array.isArray(userPermissions)) {
    return false;
  }

  if (!requiredPermissions || !Array.isArray(requiredPermissions) || requiredPermissions.length === 0) {
    return true;
  }

  return requiredPermissions.every(permission => userPermissions.includes(permission));
}

export function filterByPermission(items, userPermissions, permissionKey = 'permission') {
  if (!items || !Array.isArray(items)) {
    return [];
  }

  if (!userPermissions || !Array.isArray(userPermissions)) {
    return items.filter(item => !item[permissionKey]);
  }

  return items.filter(item => {
    const requiredPermission = item[permissionKey];
    if (!requiredPermission) return true;
    return hasPermission(userPermissions, requiredPermission);
  });
}
