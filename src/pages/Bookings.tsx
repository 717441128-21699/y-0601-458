import { useState } from 'react';
import { useAppStore } from '@/store';
import DataTable from '@/components/ui/DataTable';
import { Plus, CalendarDays, CircleDot, Users, Clock, Edit, Eye, X, Check, AlertTriangle, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Booking } from '../../shared/types';

export default function Bookings() {
  const { bookings, openModal, confirmBooking, cancelBooking, performBookingHealthCheck, matchHorses, getAlternatives } = useAppStore();
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'confirmed' | 'completed'>('all');
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState('');
  const [matchResults, setMatchResults] = useState<any[]>([]);

  const filteredBookings = bookings.filter((b) => {
    if (activeTab === 'all') return true;
    return b.status === activeTab;
  });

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

  const getCourseTypeText = (type: string) => {
    const texts: Record<string, string> = {
      basic: '基础骑乘',
      dressage: '盛装舞步',
      jumping: '场地障碍',
      western: '西部马术',
    };
    return texts[type] || type;
  };

  const handleMatch = (memberId: string, courseType: string) => {
    const results = matchHorses(memberId, courseType);
    setMatchResults(results);
    setShowMatchModal(true);
  };

  const handleGetAlternatives = (memberId: string, courseType: string, date: string) => {
    const alternatives = getAlternatives(memberId, courseType, date);
    console.log('替代方案:', alternatives);
  };

  const columns = [
    {
      key: 'member',
      header: '会员',
      render: (booking: Booking) => (
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-ivory/50" />
          <span className="text-ivory">{booking.memberName}</span>
        </div>
      ),
    },
    {
      key: 'horse',
      header: '马匹',
      render: (booking: Booking) => (
        <div className="flex items-center gap-2">
          <CircleDot className="w-4 h-4 text-ivory/50" />
          <span className="text-ivory/80">{booking.horseName}</span>
        </div>
      ),
    },
    {
      key: 'coach',
      header: '教练',
      render: (booking: Booking) => <span className="text-ivory/80">{booking.coachName}</span>,
    },
    {
      key: 'courseType',
      header: '课程类型',
      render: (booking: Booking) => (
        <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded">
          {getCourseTypeText(booking.courseType)}
        </span>
      ),
    },
    {
      key: 'date',
      header: '日期时间',
      render: (booking: Booking) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-ivory/80 text-sm">
            <CalendarDays className="w-3 h-3" />
            {booking.date}
          </div>
          <div className="flex items-center gap-1 text-ivory/60 text-sm">
            <Clock className="w-3 h-3" />
            {booking.startTime} - {booking.endTime}
          </div>
        </div>
      ),
    },
    {
      key: 'arena',
      header: '训练场',
      render: (booking: Booking) => <span className="text-ivory/80">{booking.arena}</span>,
    },
    {
      key: 'fee',
      header: '费用',
      render: (booking: Booking) => <span className="text-accent font-medium">¥{booking.fee}</span>,
    },
    {
      key: 'healthCheck',
      header: '健康检查',
      render: (booking: Booking) =>
        booking.healthCheckPassed ? (
          <span className="status-healthy px-2 py-0.5 rounded text-xs">已通过</span>
        ) : (
          <span className="status-pending px-2 py-0.5 rounded text-xs">未检查</span>
        ),
    },
    {
      key: 'status',
      header: '状态',
      render: (booking: Booking) => (
        <span className={cn('inline-block px-2 py-0.5 rounded text-xs', getStatusBadge(booking.status))}>
          {getStatusText(booking.status)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '操作',
      render: (booking: Booking) => (
        <div className="flex gap-1">
          {booking.status === 'pending' && (
            <>
              <button
                onClick={() => confirmBooking(booking.id)}
                className="p-1.5 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 transition-colors"
                title="确认"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={() => cancelBooking(booking.id, '用户取消')}
                className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                title="取消"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          )}
          {booking.status === 'confirmed' && !booking.healthCheckPassed && (
            <button
              onClick={() => performBookingHealthCheck(booking.id)}
              className="p-1.5 rounded-lg bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 transition-colors"
              title="健康检查"
            >
              <Activity className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => openModal('bookingDetail', booking)}
            className="p-1.5 rounded-lg bg-ivory/5 hover:bg-ivory/10 text-ivory/70 hover:text-ivory transition-colors"
            title="详情"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const tabs = [
    { id: 'all', label: '全部', count: bookings.length },
    { id: 'pending', label: '待确认', count: bookings.filter(b => b.status === 'pending').length },
    { id: 'confirmed', label: '已确认', count: bookings.filter(b => b.status === 'confirmed').length },
    { id: 'completed', label: '已完成', count: bookings.filter(b => b.status === 'completed').length },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <CalendarDays className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ivory" style={{ fontFamily: 'Playfair Display, serif' }}>
              课程预约系统
            </h2>
            <p className="text-ivory/60 text-sm">共 {bookings.length} 条预约记录</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => openModal('quickMatch')}
            className="px-4 py-2.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 transition-colors flex items-center gap-2"
          >
            <AlertTriangle className="w-5 h-5" />
            智能匹配
          </button>
          <button
            onClick={() => openModal('addBooking')}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            新建预约
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">今日课程</p>
              <p className="text-2xl font-bold text-accent">
                {bookings.filter(b => b.date === new Date().toISOString().split('T')[0]).length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <CalendarDays className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">待确认</p>
              <p className="text-2xl font-bold text-yellow-400">
                {bookings.filter(b => b.status === 'pending').length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">已确认</p>
              <p className="text-2xl font-bold text-green-400">
                {bookings.filter(b => b.status === 'confirmed').length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <Check className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">本月收入</p>
              <p className="text-2xl font-bold text-accent">
                ¥{bookings.filter(b => b.status === 'completed').reduce((sum, b) => sum + b.fee, 0).toLocaleString()}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <CircleDot className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 border-b border-ivory/10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              'px-4 py-2.5 text-sm font-medium transition-colors relative',
              activeTab === tab.id
                ? 'text-accent'
                : 'text-ivory/60 hover:text-ivory'
            )}
          >
            {tab.label}
            <span className="ml-1 px-1.5 py-0.5 text-xs rounded-full bg-ivory/10">
              {tab.count}
            </span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
            )}
          </button>
        ))}
      </div>

      <DataTable
        data={filteredBookings}
        columns={columns}
        searchable
        searchFields={['memberName', 'horseName', 'coachName']}
        searchPlaceholder="搜索会员、马匹、教练..."
        pagination
        pageSize={10}
        emptyMessage="暂无预约记录"
      />

      {showMatchModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-primary border border-accent/20 rounded-xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <h3 className="text-xl font-semibold text-ivory mb-4">智能匹配结果</h3>
            {matchResults.length > 0 ? (
              <div className="space-y-3">
                {matchResults.map((result, index) => (
                  <div key={index} className="p-4 rounded-lg bg-ivory/5 border border-ivory/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={result.horse.avatar}
                          alt={result.horse.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-ivory font-medium">{result.horse.name}</p>
                          <p className="text-ivory/60 text-sm">{result.horse.breed}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-accent font-bold text-lg">匹配度 {result.score}%</p>
                        <p className="text-ivory/60 text-sm">{result.reason}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-ivory/50 py-8">暂无匹配结果</p>
            )}
            <button
              onClick={() => setShowMatchModal(false)}
              className="mt-4 btn-primary w-full"
            >
              关闭
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
