import PageWrapper from '@/common/components/PageWrapper';
import PageTitle from '@/common/components/PageTitle';
import { Card, Row, Col, Statistic } from 'antd';
import { TrendingUp, Users, Package, ShoppingCart } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Total Revenue',
      value: 45231,
      prefix: '$',
      icon: <TrendingUp className="text-primary-600" size={24} />,
    },
    {
      title: 'Total Users',
      value: 2345,
      icon: <Users className="text-blue-600" size={24} />,
    },
    {
      title: 'Total Products',
      value: 1234,
      icon: <Package className="text-green-600" size={24} />,
    },
    {
      title: 'Total Orders',
      value: 890,
      icon: <ShoppingCart className="text-orange-600" size={24} />,
    },
  ];

  return (
    <PageWrapper>
      <PageTitle 
        title="Dashboard" 
        breadcrumbs={[{ label: 'Dashboard' }]} 
      />

      <Row gutter={[16, 16]}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className="hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <Statistic
                  title={stat.title}
                  value={stat.value}
                  prefix={stat.prefix}
                />
                {stat.icon}
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </PageWrapper>
  );
}
