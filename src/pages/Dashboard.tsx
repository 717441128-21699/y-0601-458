import { useAppStore } from '@/store';
import StatCard from '@/components/ui/StatCard';
import {
  TrendingUp,
  TrendingDown,
  CircleDot,
  Users,
  CalendarDays,
  Package,
  AlertTriangle,
  Clock,
  Heart,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const {
    overviewStats,
    incomeReport,
    horseUtilization,
    satisfactionReport,
    horses,
    bookings,
    equipment,
    bills,
  } = useAppStore();

  const unhealthyHorses = horses.filter((h) => h.healthStatus !== 'healthy');
  const pendingBookings = bookings.filter((b) => b.status === 'pending');
  const lowStockEquipment = equipment.filter((e) => e.status === 'lowStock' || e.status === 'outOfStock');
  const overdueBills = bills.filter((b) => b.status === 'overdue');

  const recentBookings = bookings.slice(0, 5);
  const upcomingBookings = bookings.filter((b) => b.status === 'confirmed' || b.status === 'pending').slice(0, 5);

  const CHART_COLORS = ['#c9a962', '#3d5a45', '#5a7d65', '#7a9d85', '#9abda5'];

  const getStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      pending: 'status-pending',
      confirmed: 'status-confirmed',
      completed: 'status-completed',
      cancelled: 'status-cancelled',
      locked: 'status-locked',
    };
    return badges[status] || 'status-pending';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      pending: '待确认',
      confirmed: '已确认',
      completed: '已完成',
      cancelled: '已取消',
      locked: '已锁定',
    };
    return texts[status] || status;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="今日课程"
          value={overviewStats.todayClasses}
          icon={CalendarDays}
          trend={12}
          trendIcon={TrendingUp}
          color="gold"
        />
        <StatCard
          title="在籍马匹"
          value={overviewStats.totalHorses}
          icon={CircleDot}
          trend={unhealthyHorses.length > 0 ? -unhealthyHorses.length : 0}
          trendIcon={unhealthyHorses.length > 0 ? TrendingDown : TrendingUp}
          color="green"
          subtitle={`${unhealthyHorses.length}匹健康异常`}
        />
        <StatCard
          title="活跃会员"
          value={overviewStats.activeMembers}
          icon={Users}
          trend={8}
          trendIcon={TrendingUp}
          color="blue"
        />
        <StatCard
          title="本月收入"
          value={`¥${overviewStats.monthlyRevenue.toLocaleString()}`}
          icon={TrendingUp}
          trend={15.3}
          trendIcon={TrendingUp}
          color="red"
        />
      </div>

      {(unhealthyHorses.length > 0 || lowStockEquipment.length > 0 || overdueBills.length > 0 || pendingBookings.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {unhealthyHorses.length > 0 && (
            <div className="card p-4 border-l-4 border-red-500 flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <p className="text-ivory font-medium">健康预警</p>
                <p className="text-ivory/60 text-sm">{unhealthyHorses.length}匹马匹健康异常</p>
              </div>
            </div>
          )}
          {lowStockEquipment.length > 0 && (
            <div className="card p-4 border-l-4 border-yellow-500 flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                <Package className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-ivory font-medium">库存预警</p>
                <p className="text-ivory/60 text-sm">{lowStockEquipment.length}件装备库存不足</p>
              </div>
            </div>
          )}
          {overdueBills.length > 0 && (
            <div className="card p-4 border-l-4 border-orange-500 flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-ivory font-medium">欠费提醒</p>
                <p className="text-ivory/60 text-sm">{overdueBills.length}笔账单已逾期</p>
              </div>
            </div>
          )}
          {pendingBookings.length > 0 && (
            <div className="card p-4 border-l-4 border-blue-500 flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-ivory font-medium">待处理预约</p>
                <p className="text-ivory/60 text-sm">{pendingBookings.length}个课程等待确认</p>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-semibold text-ivory mb-4">收入趋势</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={incomeReport}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3f33" />
                <XAxis dataKey="date" stroke="#6b7b70" fontSize={12} />
                <YAxis stroke="#6b7b70" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a2f23',
                    border: '1px solid #c9a96230',
                    borderRadius: '8px',
                    color: '#f5f0e6',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#c9a962"
                  strokeWidth={3}
                  dot={{ fill: '#c9a962', strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                  name="收入(元)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-ivory mb-4">课程类型分布</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={satisfactionReport.byCourseType}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="count"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={{ stroke: '#6b7b70' }}
                >
                  {satisfactionReport.byCourseType.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a2f23',
                    border: '1px solid #c9a96230',
                    borderRadius: '8px',
                    color: '#f5f0e6',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-ivory mb-4">马匹利用率</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={horseUtilization}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3f33" />
                <XAxis dataKey="horseName" stroke="#6b7b70" fontSize={11} />
                <YAxis stroke="#6b7b70" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a2f23',
                    border: '1px solid #c9a96230',
                    borderRadius: '8px',
                    color: '#f5f0e6',
                  }}
                  formatter={(value: number) => [`${value}%`, '利用率']}
                />
                <Bar dataKey="utilization" fill="#3d5a45" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-ivory mb-4">即将开始的课程</h3>
          <div className="space-y-3">
            {upcomingBookings.length === 0 ? (
              <div className="text-center py-8 text-ivory/50">
                <CalendarDays className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p>暂无即将开始的课程</p>
              </div>
            ) : (
              upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-ivory/5 hover:bg-ivory/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Horse className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-ivory font-medium">{booking.memberName}</p>
                      <p className="text-ivory/60 text-sm">
                        {booking.horseName} · {booking.coachName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-ivory font-medium">
                      {booking.date} {booking.startTime}
                    </p>
                    <span className={cn('inline-block px-2 py-0.5 rounded text-xs', getStatusBadge(booking.status))}>
                      {getStatusText(booking.status)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-ivory mb-4">最近预约记录</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-ivory/10">
                <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">会员</th>
                <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">马匹</th>
                <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">教练</th>
                <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">课程类型</th>
                <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">时间</th>
                <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">费用</th>
                <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm">状态</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-ivory/5 hover:bg-ivory/5">
                  <td className="py-3 px-4 text-ivory">{booking.memberName}</td>
                  <td className="py-3 px-4 text-ivory/80">{booking.horseName}</td>
                  <td className="py-3 px-4 text-ivory/80">{booking.coachName}</td>
                  <td className="py-3 px-4 text-ivory/80">{booking.courseType === 'basic' ? '基础骑乘' : booking.courseType === 'dressage' ? '盛装舞步' : booking.courseType === 'jumping' ? '场地障碍' : '西部马术'}</td>
                  <td className="py-3 px-4 text-ivory/80">
                    {booking.date} {booking.startTime}
                  </td>
                  <td className="py-3 px-4 text-accent font-medium">¥{booking.fee}</td>
                  <td className="py-3 px-4">
                    <span className={cn('inline-block px-2 py-0.5 rounded text-xs', getStatusBadge(booking.status))}>
                      {getStatusText(booking.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
