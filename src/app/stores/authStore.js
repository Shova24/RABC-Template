import { create } from 'zustand';
import { tokenStorage, userStorage } from '@/common/utils/storage';

export const useAuthStore = create((set, get) => ({
  user: userStorage.getUser(),
  token: tokenStorage.getToken(),
  isAuthenticated: !!tokenStorage.getToken(),
  isLoading: false,

  setAuth: (user, token, refreshToken) => {
    tokenStorage.setToken(token);
    if (refreshToken) {
      tokenStorage.setRefreshToken(refreshToken);
    }
    userStorage.setUser(user);
    set({ user, token, isAuthenticated: true });
  },

  setUser: (user) => {
    userStorage.setUser(user);
    set({ user });
  },

  clearAuth: () => {
    tokenStorage.clearTokens();
    userStorage.clearUser();
    set({ user: null, token: null, isAuthenticated: false });
  },

  setLoading: (isLoading) => {
    set({ isLoading });
  },

  hasPermission: (permission) => {
    const { user } = get();
    if (!user || !user.permissions) return false;
    return user.permissions.includes(permission);
  },

  hasAnyPermission: (permissions) => {
    const { user } = get();
    if (!user || !user.permissions) return false;
    return permissions.some(permission => user.permissions.includes(permission));
  },

  hasAllPermissions: (permissions) => {
    const { user } = get();
    if (!user || !user.permissions) return false;
    return permissions.every(permission => user.permissions.includes(permission));
  },
}));
