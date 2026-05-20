import { Dropdown, Badge, Avatar } from 'antd';
import { Menu, Bell, User, LogOut, Settings, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '@/app/stores/uiStore';
import { useAuthStore } from '@/app/stores/authStore';
import { useNotificationStore } from '@/app/stores/notificationStore';
import { getInitials } from '@/common/utils/helpers';

export default function Navbar() {
  const navigate = useNavigate();
  const { toggleSidebar, openSidebar } = useUIStore();
  const { user, clearAuth } = useAuthStore();
  const { unreadCount } = useNotificationStore();

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <User size={16} />,
      label: 'Profile',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'settings',
      icon: <Settings size={16} />,
      label: 'Settings',
      onClick: () => navigate('/settings'),
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogOut size={16} />,
      label: 'Logout',
      onClick: handleLogout,
      danger: true,
    },
  ];

  return (
    <nav className="h-16 bg-white border-b border-gray-200 px-4 lg:px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={() => {
            if (window.innerWidth < 1024) {
              openSidebar();
            } else {
              toggleSidebar();
            }
          }}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <Menu size={20} className="text-gray-600" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/notifications')}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
        >
          <Badge count={unreadCount} size="small" offset={[-2, 2]}>
            <Bell size={20} className="text-gray-600" />
          </Badge>
        </button>

        <Dropdown
          menu={{ items: userMenuItems }}
          trigger={['click']}
          placement="bottomRight"
        >
          <div className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Avatar size={32} className="bg-primary-600">
              {getInitials(user?.name || 'User')}
            </Avatar>
            <div className="hidden md:block text-left">
              <div className="text-sm font-medium text-gray-900">{user?.name || 'User'}</div>
              <div className="text-xs text-gray-500">{user?.role || 'Role'}</div>
            </div>
            <ChevronDown size={16} className="text-gray-600 hidden md:block" />
          </div>
        </Dropdown>
      </div>
    </nav>
  );
}
