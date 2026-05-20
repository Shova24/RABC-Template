import PageWrapper from '@/common/components/PageWrapper';
import PageTitle from '@/common/components/PageTitle';
import AppTable from '@/common/components/AppTable';
import PermissionGuard from '@/common/components/PermissionGuard';
import { Button, Space, Tag } from 'antd';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { PERMISSIONS } from '@/common/constants';

export default function UsersPage() {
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
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role) => <Tag color="blue">{role}</Tag>,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Space>
          <PermissionGuard permission={PERMISSIONS.USER_UPDATE}>
            <Button type="text" icon={<Edit size={16} />} />
          </PermissionGuard>
          <PermissionGuard permission={PERMISSIONS.USER_DELETE}>
            <Button type="text" danger icon={<Trash2 size={16} />} />
          </PermissionGuard>
        </Space>
      ),
    },
  ];

  return (
    <PageWrapper>
      <PageTitle
        title="Users"
        breadcrumbs={[{ label: 'User Management', path: '/users' }, { label: 'Users' }]}
      />

      <div className="mb-4 flex justify-end">
        <PermissionGuard permission={PERMISSIONS.USER_CREATE}>
          <Button type="primary" icon={<Plus size={16} />}>
            Add User
          </Button>
        </PermissionGuard>
      </div>

      <AppTable columns={columns} data={[]} loading={false} />
    </PageWrapper>
  );
}
