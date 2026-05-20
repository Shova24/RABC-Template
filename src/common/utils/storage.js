import { AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY, USER_KEY } from '@/common/constants';

export const storage = {
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Storage set error:', error);
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Storage remove error:', error);
    }
  },

  clear() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Storage clear error:', error);
    }
  },
};

export const tokenStorage = {
  getToken() {
    return storage.get(AUTH_TOKEN_KEY);
  },

  setToken(token) {
    storage.set(AUTH_TOKEN_KEY, token);
  },

  getRefreshToken() {
    return storage.get(REFRESH_TOKEN_KEY);
  },

  setRefreshToken(token) {
    storage.set(REFRESH_TOKEN_KEY, token);
  },

  clearTokens() {
    storage.remove(AUTH_TOKEN_KEY);
    storage.remove(REFRESH_TOKEN_KEY);
  },
};

export const userStorage = {
  getUser() {
    return storage.get(USER_KEY);
  },

  setUser(user) {
    storage.set(USER_KEY, user);
  },

  clearUser() {
    storage.remove(USER_KEY);
  },
};
