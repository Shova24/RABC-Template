import PageWrapper from '@/common/components/PageWrapper';
import PageTitle from '@/common/components/PageTitle';
import { List, Badge, Card, Button } from 'antd';
import { useNotificationStore } from '@/app/stores/notificationStore';
import { formatDate } from '@/common/utils/helpers';

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead, removeNotification } = useNotificationStore();

  return (
    <PageWrapper>
      <PageTitle
        title="Notifications"
        breadcrumbs={[{ label: 'Notifications' }]}
      />

      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">All Notifications</h3>
          {notifications.length > 0 && (
            <Button onClick={markAllAsRead}>Mark all as read</Button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No notifications</div>
        ) : (
          <List
            dataSource={notifications}
            renderItem={(notification) => (
              <List.Item
                className={!notification.read ? 'bg-primary-50' : ''}
                actions={[
                  !notification.read && (
                    <Button
                      type="link"
                      onClick={() => markAsRead(notification.id)}
                    >
                      Mark as read
                    </Button>
                  ),
                  <Button
                    type="link"
                    danger
                    onClick={() => removeNotification(notification.id)}
                  >
                    Delete
                  </Button>,
                ].filter(Boolean)}
              >
                <List.Item.Meta
                  title={
                    <div className="flex items-center gap-2">
                      {!notification.read && (
                        <Badge status="processing" />
                      )}
                      <span>{notification.title}</span>
                    </div>
                  }
                  description={
                    <div>
                      <div>{notification.message}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {formatDate(notification.createdAt)}
                      </div>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Card>
    </PageWrapper>
  );
}
