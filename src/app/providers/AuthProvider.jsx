import { useEffect, useState } from 'react';
import { useAuthStore } from '@/app/stores/authStore';
import { authService } from '@/common/services';
import LoadingScreen from '@/common/components/LoadingScreen';

export default function AuthProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const { isAuthenticated, setAuth, clearAuth } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      if (isAuthenticated) {
        try {
          const userData = await authService.getCurrentUser();
          setAuth(userData.user, userData.token);
        } catch (error) {
          console.error('Auth initialization failed:', error);
          clearAuth();
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  if (isLoading) {
    return <LoadingScreen message="Initializing..." />;
  }

  return children;
}
