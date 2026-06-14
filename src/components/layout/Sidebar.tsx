import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CircleDot,
  Users,
  CalendarDays,
  Package,
  UserCheck,
  Trophy,
  BarChart3,
  Map,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'dashboard', label: '总览仪表盘', icon: LayoutDashboard, path: '/' },
  { id: 'horses', label: '马匹健康档案', icon: CircleDot, path: '/horses' },
  { id: 'coaches', label: '教练排班管理', icon: Users, path: '/coaches' },
  { id: 'bookings', label: '课程预约系统', icon: CalendarDays, path: '/bookings' },
  { id: 'inventory', label: '马具装备库存', icon: Package, path: '/inventory' },
  { id: 'members', label: '会员计费管理', icon: UserCheck, path: '/members' },
  { id: 'competitions', label: '赛事管理系统', icon: Trophy, path: '/competitions' },
  { id: 'reports', label: '统计报表中心', icon: BarChart3, path: '/reports' },
  { id: 'stable-map', label: '马房热力图', icon: Map, path: '/stable-map' },
];

export default function Sidebar() {
  const { isSidebarCollapsed, toggleSidebar, setActiveNav, logout, currentUser } = useAppStore();

  return (
    <aside
      className={cn(
        'h-screen bg-primary border-r border-accent/20 flex flex-col transition-all duration-300',
        isSidebarCollapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-accent/20">
        {!isSidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <CircleDot className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h1 className="text-ivory font-bold text-lg tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
                骐骥马术
              </h1>
              <p className="text-ivory/60 text-xs">智慧运营管理</p>
            </div>
          </div>
        )}
        {isSidebarCollapsed && (
          <div className="w-full flex justify-center">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <CircleDot className="w-6 h-6 text-accent" />
            </div>
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="w-8 h-8 rounded-full bg-ivory/10 hover:bg-ivory/20 flex items-center justify-center text-ivory/70 hover:text-ivory transition-colors"
        >
          {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                onClick={() => setActiveNav(item.id)}
                className={({ isActive }) =>
                  cn(
                    'sidebar-item',
                    isActive && 'bg-accent/20 text-accent border-l-2 border-accent',
                    isSidebarCollapsed && 'justify-center px-0'
                  )
                }
              >
                <item.icon className={cn('w-5 h-5 flex-shrink-0', isSidebarCollapsed ? 'mx-auto' : 'mr-3')} />
                {!isSidebarCollapsed && <span>{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-3 border-t border-accent/20">
        {!isSidebarCollapsed && currentUser && (
          <div className="mb-3 p-3 rounded-lg bg-ivory/5">
            <div className="flex items-center gap-3">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-accent/30"
              />
              <div className="flex-1 min-w-0">
                <p className="text-ivory font-medium text-sm truncate">{currentUser.name}</p>
                <p className="text-ivory/60 text-xs truncate">{currentUser.role}</p>
              </div>
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className={cn(
            'w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-ivory/70 hover:text-ivory hover:bg-ivory/10 transition-colors',
            isSidebarCollapsed && 'justify-center px-0'
          )}
        >
          <LogOut className="w-5 h-5" />
          {!isSidebarCollapsed && <span>退出登录</span>}
        </button>
      </div>
    </aside>
  );
}
