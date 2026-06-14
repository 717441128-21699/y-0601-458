import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import NotificationToast from '@/components/ui/NotificationToast';
import { useAppStore } from '@/store';

export default function MainLayout() {
  const { notifications, markNotificationRead } = useAppStore();

  return (
    <div className="flex h-screen bg-stable overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>

      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {notifications
          .filter((n) => !n.read)
          .slice(0, 3)
          .map((notification, index) => (
            <NotificationToast
              key={notification.id}
              type={notification.type}
              message={notification.message}
              onClose={() => markNotificationRead(notification.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            />
          ))}
      </div>
    </div>
  );
}
