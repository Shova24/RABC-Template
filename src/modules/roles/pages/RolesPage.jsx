import PageWrapper from '@/common/components/PageWrapper';
import PageTitle from '@/common/components/PageTitle';
import AppTable from '@/common/components/AppTable';
import PermissionGuard from '@/common/components/PermissionGuard';
import { Button, Space, Tag } from 'antd';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { PERMISSIONS } from '@/common/constants';

export default function RolesPage() {
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Permissions',
      dataIndex: 'permissions',
      key: 'permissions',
      render: (permissions) => (
        <Space wrap>
          {permissions?.slice(0, 3).map((perm) => (
            <Tag key={perm} color="purple">
              {perm}
            </Tag>
          ))}
          {permissions?.length > 3 && <Tag>+{permissions.length - 3} more</Tag>}
        </Space>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Space>
          <PermissionGuard permission={PERMISSIONS.ROLE_UPDATE}>
            <Button type="text" icon={<Edit size={16} />} />
          </PermissionGuard>
          <PermissionGuard permission={PERMISSIONS.ROLE_DELETE}>
            <Button type="text" danger icon={<Trash2 size={16} />} />
          </PermissionGuard>
        </Space>
      ),
    },
  ];

  return (
    <PageWrapper>
      <PageTitle
        title="Roles"
        breadcrumbs={[{ label: 'User Management', path: '/users' }, { label: 'Roles' }]}
      />

      <div className="mb-4 flex justify-end">
        <PermissionGuard permission={PERMISSIONS.ROLE_CREATE}>
          <Button type="primary" icon={<Plus size={16} />}>
            Add Role
          </Button>
        </PermissionGuard>
      </div>

      <AppTable columns={columns} data={[]} loading={false} />
    </PageWrapper>
  );
}
