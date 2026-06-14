import { useState, useEffect, useRef } from 'react';
import { Bell, Clock, Calendar, Search, Settings, X } from 'lucide-react';
import { useAppStore } from '@/store';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { cn } from '@/lib/utils';

export default function Header() {
  const { notifications, markNotificationRead, activeNav } = useAppStore();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const navTitles: Record<string, string> = {
    dashboard: '总览仪表盘',
    horses: '马匹健康档案管理',
    coaches: '教练排班管理',
    bookings: '课程预约系统',
    inventory: '马具装备库存管理',
    members: '会员计费管理',
    competitions: '赛事管理系统',
    reports: '统计报表中心',
    'stable-map': '马房热力图',
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getNotificationIcon = (type: string) => {
    const colors: Record<string, string> = {
      success: 'bg-green-500',
      warning: 'bg-yellow-500',
      error: 'bg-red-500',
      info: 'bg-blue-500',
    };
    return colors[type] || 'bg-gray-500';
  };

  return (
    <header className="h-16 bg-primary/80 backdrop-blur-md border-b border-accent/20 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-ivory" style={{ fontFamily: 'Playfair Display, serif' }}>
          {navTitles[activeNav] || '总览仪表盘'}
        </h2>
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10">
          <Calendar className="w-4 h-4 text-accent" />
          <span className="text-ivory/80 text-sm">
            {format(currentTime, 'yyyy年MM月dd日 EEEE', { locale: zhCN })}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg bg-ivory/5 border border-ivory/10">
          <Search className="w-4 h-4 text-ivory/50" />
          <input
            type="text"
            placeholder="搜索马匹、会员、课程..."
            className="bg-transparent border-none outline-none text-ivory/80 text-sm w-48 placeholder:text-ivory/30"
          />
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10">
          <Clock className="w-4 h-4 text-accent animate-pulse" />
          <span className="text-ivory/80 text-sm font-mono">
            {format(currentTime, 'HH:mm:ss')}
          </span>
        </div>

        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative w-10 h-10 rounded-full bg-ivory/5 hover:bg-ivory/10 flex items-center justify-center text-ivory/70 hover:text-ivory transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs font-bold flex items-center justify-center animate-pulse">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 bg-primary border border-accent/20 rounded-xl shadow-2xl z-50 overflow-hidden animate-fade-in">
              <div className="flex items-center justify-between px-4 py-3 border-b border-accent/20">
                <h3 className="text-ivory font-semibold">通知中心</h3>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-ivory/50 hover:text-ivory transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-ivory/50">
                    <Bell className="w-12 h-12 mx-auto mb-2 opacity-30" />
                    <p>暂无通知</p>
                  </div>
                ) : (
                  notifications.slice(0, 10).map((notification) => (
                    <div
                      key={notification.id}
                      onClick={() => markNotificationRead(notification.id)}
                      className={cn(
                        'px-4 py-3 border-b border-ivory/5 hover:bg-ivory/5 cursor-pointer transition-colors',
                        !notification.read && 'bg-accent/5'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn('w-2 h-2 rounded-full mt-2 flex-shrink-0', getNotificationIcon(notification.type))} />
                        <div className="flex-1 min-w-0">
                          <p className="text-ivory/90 text-sm leading-relaxed">{notification.message}</p>
                          {!notification.read && (
                            <span className="inline-block mt-1 px-2 py-0.5 bg-accent/20 text-accent text-xs rounded">
                              未读
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <button className="w-10 h-10 rounded-full bg-ivory/5 hover:bg-ivory/10 flex items-center justify-center text-ivory/70 hover:text-ivory transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
