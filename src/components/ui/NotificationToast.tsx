import React, { useEffect } from 'react';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';
import { useAppStore } from '../../store';

interface ToastProps {
  id?: string;
  type: 'info' | 'warning' | 'error' | 'success';
  message: string;
  onClose: () => void;
  style?: React.CSSProperties;
}

const Toast: React.FC<ToastProps> = ({ id, type, message, onClose, style }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const config = {
    info: { icon: Info, bg: 'bg-blue-500/15', border: 'border-blue-500/30', text: 'text-blue-400' },
    warning: { icon: AlertCircle, bg: 'bg-yellow-500/15', border: 'border-yellow-500/30', text: 'text-yellow-400' },
    error: { icon: XCircle, bg: 'bg-red-500/15', border: 'border-red-500/30', text: 'text-red-400' },
    success: { icon: CheckCircle, bg: 'bg-green-500/15', border: 'border-green-500/30', text: 'text-green-400' },
  };

  const { icon: Icon, bg, border, text } = config[type];

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${bg} ${border} animate-slide-up shadow-lg backdrop-blur-sm`}
      style={style}
    >
      <Icon className={`flex-shrink-0 ${text}`} size={20} />
      <p className={`flex-1 text-sm ${text}`}>{message}</p>
      <button onClick={onClose} className="p-1 rounded hover:bg-white/10 text-stable-400 hover:text-ivory-100">
        <X size={16} />
      </button>
    </div>
  );
};

export const NotificationToast: React.FC = () => {
  const notifications = useAppStore((state) => state.notifications);
  const markNotificationRead = useAppStore((state) => state.markNotificationRead);

  const unread = notifications.filter((n) => !n.read);

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-96 max-w-[calc(100vw-2rem)]">
      {unread.map((notification) => (
        <Toast
          key={notification.id}
          id={notification.id}
          type={notification.type}
          message={notification.message}
          onClose={() => markNotificationRead(notification.id)}
        />
      ))}
    </div>
  );
};

export default Toast;
