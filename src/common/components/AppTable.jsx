import { Table } from 'antd';

export default function AppTable({ 
  columns, 
  data, 
  loading, 
  pagination, 
  onChange,
  rowKey = 'id',
  ...props 
}) {
  return (
    <Table
      columns={columns}
      dataSource={data}
      loading={loading}
      pagination={pagination}
      onChange={onChange}
      rowKey={rowKey}
      className="bg-white rounded-lg shadow-sm"
      {...props}
    />
  );
}
