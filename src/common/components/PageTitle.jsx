import { Breadcrumb } from 'antd';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageTitle({ title, breadcrumbs }) {
  return (
    <div className="mb-6">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumb className="mb-2">
          <Breadcrumb.Item>
            <Link to="/" className="flex items-center gap-1 text-gray-600 hover:text-primary-600">
              <Home size={14} />
              <span>Home</span>
            </Link>
          </Breadcrumb.Item>
          {breadcrumbs.map((crumb, index) => (
            <Breadcrumb.Item key={index}>
              {crumb.path ? (
                <Link to={crumb.path} className="text-gray-600 hover:text-primary-600">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gray-900">{crumb.label}</span>
              )}
            </Breadcrumb.Item>
          ))}
        </Breadcrumb>
      )}
      <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
    </div>
  );
}
