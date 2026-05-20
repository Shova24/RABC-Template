import { Menu } from 'antd';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUIStore } from '@/app/stores/uiStore';
import { filterByPermission } from '@/common/utils/permissions';
import { useAuthStore } from '@/app/stores/authStore';
import { cn } from '@/common/utils/helpers';
import { sidebarConfig } from '@/config/sidebarConfig';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarCollapsed, sidebarOpen, closeSidebar } = useUIStore();
  const user = useAuthStore((state) => state.user);
  const userPermissions = user?.permissions || [];

  const filteredMenuItems = filterByPermission(sidebarConfig, userPermissions);

  const menuItems = filteredMenuItems.map((item) => {
    const menuItem = {
      key: item.key,
      icon: item.icon,
      label: item.label,
    };

    if (item.children) {
      menuItem.children = filterByPermission(item.children, userPermissions).map((child) => ({
        key: child.key,
        icon: child.icon,
        label: child.label,
      }));
    }

    return menuItem;
  });

  const handleMenuClick = ({ key }) => {
    const findPath = (items) => {
      for (const item of items) {
        if (item.key === key) return item.path;
        if (item.children) {
          const childPath = findPath(item.children);
          if (childPath) return childPath;
        }
      }
      return null;
    };

    const path = findPath(filteredMenuItems);
    if (path) {
      navigate(path);
      if (window.innerWidth < 1024) {
        closeSidebar();
      }
    }
  };

  const getSelectedKeys = () => {
    const findKey = (items, pathname) => {
      for (const item of items) {
        if (item.path === pathname) return [item.key];
        if (item.children) {
          const childKey = findKey(item.children, pathname);
          if (childKey) return childKey;
        }
      }
      return [];
    };
    return findKey(filteredMenuItems, location.pathname);
  };

  const getOpenKeys = () => {
    const findOpenKeys = (items, pathname) => {
      for (const item of items) {
        if (item.children) {
          const hasActiveChild = item.children.some((child) => child.path === pathname);
          if (hasActiveChild) return [item.key];
          const nestedKeys = findOpenKeys(item.children, pathname);
          if (nestedKeys.length > 0) return [item.key, ...nestedKeys];
        }
      }
      return [];
    };
    return findOpenKeys(filteredMenuItems, location.pathname);
  };

  return (
    <>
      {sidebarOpen && window.innerWidth < 1024 && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <motion.aside
        initial={false}
        animate={{
          width: sidebarCollapsed ? 80 : 256,
          x: sidebarOpen ? 0 : -256,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className={cn(
          'fixed left-0 top-0 h-screen bg-white border-r border-gray-200 z-50',
          'lg:relative lg:z-0'
        )}
      >
        <div className="flex flex-col h-full">
          <div className="h-16 flex items-center justify-center border-b border-gray-200 px-4">
            <motion.h2
              initial={false}
              animate={{ opacity: sidebarCollapsed ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className="text-xl font-bold text-primary-600"
            >
              {!sidebarCollapsed && 'ERP System'}
            </motion.h2>
            {sidebarCollapsed && (
              <span className="text-2xl font-bold text-primary-600">E</span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-hide">
            <Menu
              mode="inline"
              selectedKeys={getSelectedKeys()}
              defaultOpenKeys={getOpenKeys()}
              inlineCollapsed={sidebarCollapsed}
              items={menuItems}
              onClick={handleMenuClick}
              className="border-none"
            />
          </div>
        </div>
      </motion.aside>
    </>
  );
}
