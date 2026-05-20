import PageWrapper from '@/common/components/PageWrapper';
import PageTitle from '@/common/components/PageTitle';
import { Card, Descriptions, Tag } from 'antd';
import { PERMISSIONS } from '@/common/constants';

export default function PermissionsPage() {
  const permissionGroups = [
    {
      title: 'Dashboard',
      permissions: [PERMISSIONS.DASHBOARD_VIEW],
    },
    {
      title: 'Products',
      permissions: [
        PERMISSIONS.PRODUCT_VIEW,
        PERMISSIONS.PRODUCT_CREATE,
        PERMISSIONS.PRODUCT_UPDATE,
        PERMISSIONS.PRODUCT_DELETE,
      ],
    },
    {
      title: 'Brands',
      permissions: [
        PERMISSIONS.BRAND_VIEW,
        PERMISSIONS.BRAND_CREATE,
        PERMISSIONS.BRAND_UPDATE,
        PERMISSIONS.BRAND_DELETE,
      ],
    },
    {
      title: 'Categories',
      permissions: [
        PERMISSIONS.CATEGORY_VIEW,
        PERMISSIONS.CATEGORY_CREATE,
        PERMISSIONS.CATEGORY_UPDATE,
        PERMISSIONS.CATEGORY_DELETE,
      ],
    },
    {
      title: 'Users',
      permissions: [
        PERMISSIONS.USER_VIEW,
        PERMISSIONS.USER_CREATE,
        PERMISSIONS.USER_UPDATE,
        PERMISSIONS.USER_DELETE,
      ],
    },
    {
      title: 'Roles',
      permissions: [
        PERMISSIONS.ROLE_VIEW,
        PERMISSIONS.ROLE_CREATE,
        PERMISSIONS.ROLE_UPDATE,
        PERMISSIONS.ROLE_DELETE,
      ],
    },
    {
      title: 'Permissions',
      permissions: [PERMISSIONS.PERMISSION_VIEW, PERMISSIONS.PERMISSION_MANAGE],
    },
  ];

  return (
    <PageWrapper>
      <PageTitle
        title="Permissions"
        breadcrumbs={[{ label: 'User Management', path: '/users' }, { label: 'Permissions' }]}
      />

      <div className="space-y-4">
        {permissionGroups.map((group) => (
          <Card key={group.title} title={group.title}>
            <div className="flex flex-wrap gap-2">
              {group.permissions.map((permission) => (
                <Tag key={permission} color="purple" className="px-3 py-1">
                  {permission}
                </Tag>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </PageWrapper>
  );
}
