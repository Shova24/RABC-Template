import PageWrapper from '@/common/components/PageWrapper';
import PageTitle from '@/common/components/PageTitle';
import AppTable from '@/common/components/AppTable';
import PermissionGuard from '@/common/components/PermissionGuard';
import { Button, Space } from 'antd';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { PERMISSIONS } from '@/common/constants';

export default function ProductsPage() {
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
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Space>
          <PermissionGuard permission={PERMISSIONS.PRODUCT_UPDATE}>
            <Button type="text" icon={<Edit size={16} />} />
          </PermissionGuard>
          <PermissionGuard permission={PERMISSIONS.PRODUCT_DELETE}>
            <Button type="text" danger icon={<Trash2 size={16} />} />
          </PermissionGuard>
        </Space>
      ),
    },
  ];

  return (
    <PageWrapper>
      <PageTitle
        title="Products"
        breadcrumbs={[{ label: 'Products' }]}
      />

      <div className="mb-4 flex justify-end">
        <PermissionGuard permission={PERMISSIONS.PRODUCT_CREATE}>
          <Button type="primary" icon={<Plus size={16} />}>
            Add Product
          </Button>
        </PermissionGuard>
      </div>

      <AppTable columns={columns} data={[]} loading={false} />
    </PageWrapper>
  );
}
