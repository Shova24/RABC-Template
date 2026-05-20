import { RouterProvider } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import AuthProvider from './providers/AuthProvider';
import { router } from '@/routes';

const theme = {
  token: {
    colorPrimary: '#9333ea',
    borderRadius: 6,
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
};

export default function App() {
  return (
    <ConfigProvider theme={theme}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ConfigProvider>
  );
}
