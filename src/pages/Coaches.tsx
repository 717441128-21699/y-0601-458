import { useState } from 'react';
import { useAppStore } from '@/store';
import DataTable from '@/components/ui/DataTable';
import { Plus, Users, Calendar, Clock, Star, Edit, Eye, Award } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Coach } from '../../shared/types';

export default function Coaches() {
  const { coaches, openModal } = useAppStore();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const getSpecialtyText = (specialty: string) => {
    const texts: Record<string, string> = {
      dressage: '盛装舞步',
      jumping: '场地障碍',
      basic: '基础骑乘',
      western: '西部马术',
      all: '全能',
    };
    return texts[specialty] || specialty;
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      available: 'status-healthy',
      busy: 'status-pending',
      leave: 'status-sick',
      off: 'status-retired',
    };
    return badges[status] || 'status-healthy';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      available: '空闲',
      busy: '上课中',
      leave: '请假',
      off: '休息',
    };
    return texts[status] || status;
  };

  const getLevelText = (level: string) => {
    const texts: Record<string, string> = {
      assistant: '助理教练',
      intermediate: '中级教练',
      senior: '高级教练',
      master: '主教练',
    };
    return texts[level] || level;
  };

  const columns = [
    {
      key: 'coach',
      header: '教练信息',
      render: (coach: Coach) => (
        <div className="flex items-center gap-3">
          <img
            src={coach.avatar}
            alt={coach.name}
            className="w-12 h-12 rounded-lg object-cover border-2 border-accent/30"
          />
          <div>
            <p className="text-ivory font-medium">{coach.name}</p>
            <p className="text-ivory/60 text-sm">{getLevelText(coach.level)}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'specialty',
      header: '专长',
      render: (coach: Coach) => (
        <div className="flex flex-wrap gap-1">
          {coach.specialties.map((s, i) => (
            <span key={i} className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded">
              {getSpecialtyText(s)}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: 'status',
      header: '状态',
      render: (coach: Coach) => (
        <span className={cn('inline-block px-2 py-0.5 rounded text-xs', getStatusBadge(coach.status))}>
          {getStatusText(coach.status)}
        </span>
      ),
    },
    {
      key: 'rating',
      header: '评分',
      render: (coach: Coach) => (
        <div className="flex items-center gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'w-4 h-4',
                  i < Math.floor(coach.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-ivory/20'
                )}
              />
            ))}
          </div>
          <span className="text-ivory/80 text-sm">{coach.rating}</span>
        </div>
      ),
    },
    {
      key: 'experience',
      header: '教龄',
      render: (coach: Coach) => <span className="text-ivory/80">{coach.experience}年</span>,
    },
    {
      key: 'certifications',
      header: '资质证书',
      render: (coach: Coach) => (
        <div className="flex gap-1">
          {coach.certifications.slice(0, 3).map((c, i) => (
            <Award key={i} className="w-4 h-4 text-accent" title={c} />
          ))}
          {coach.certifications.length > 3 && (
            <span className="text-ivory/50 text-xs">+{coach.certifications.length - 3}</span>
          )}
        </div>
      ),
    },
    {
      key: 'todayClasses',
      header: '今日课程',
      render: (coach: Coach) => (
        <span className="text-ivory/80">{coach.todayClasses || 0}节</span>
      ),
    },
    {
      key: 'actions',
      header: '操作',
      render: (coach: Coach) => (
        <div className="flex gap-2">
          <button
            onClick={() => openModal('coachSchedule', coach)}
            className="p-2 rounded-lg bg-ivory/5 hover:bg-ivory/10 text-ivory/70 hover:text-ivory transition-colors"
            title="查看排班"
          >
            <Calendar className="w-4 h-4" />
          </button>
          <button
            onClick={() => openModal('coachDetail', coach)}
            className="p-2 rounded-lg bg-ivory/5 hover:bg-ivory/10 text-ivory/70 hover:text-ivory transition-colors"
            title="查看详情"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => openModal('editCoach', coach)}
            className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent hover:text-accent/80 transition-colors"
            title="编辑"
          >
            <Edit className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const timeSlots = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <Users className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ivory" style={{ fontFamily: 'Playfair Display, serif' }}>
              教练排班管理
            </h2>
            <p className="text-ivory/60 text-sm">共 {coaches.length} 名教练</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2.5 rounded-lg bg-ivory/5 border border-ivory/10 text-ivory focus:outline-none focus:border-accent/50 transition-all"
          />
          <button
            onClick={() => openModal('addCoach')}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加教练
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">总教练数</p>
              <p className="text-2xl font-bold text-ivory">{coaches.length}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">空闲教练</p>
              <p className="text-2xl font-bold text-green-400">{coaches.filter(c => c.status === 'available').length}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">上课中</p>
              <p className="text-2xl font-bold text-blue-400">{coaches.filter(c => c.status === 'busy').length}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">今日总课时</p>
              <p className="text-2xl font-bold text-accent">{coaches.reduce((sum, c) => sum + (c.todayClasses || 0), 0)}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Star className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold text-ivory mb-4">今日排班表</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-ivory/10">
                <th className="text-left py-3 px-4 text-ivory/60 font-medium text-sm w-32">时间</th>
                {coaches.map((coach) => (
                  <th key={coach.id} className="text-center py-3 px-2 text-ivory/60 font-medium text-sm min-w-32">
                    {coach.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((time) => (
                <tr key={time} className="border-b border-ivory/5">
                  <td className="py-3 px-4 text-ivory/80 font-mono text-sm">{time}</td>
                  {coaches.map((coach) => {
                    const hasClass = Math.random() > 0.5;
                    return (
                      <td key={coach.id} className="py-3 px-2">
                        {hasClass ? (
                          <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 text-center">
                            <p className="text-accent text-xs font-medium">课程中</p>
                            <p className="text-ivory/60 text-xs">会员名</p>
                          </div>
                        ) : (
                          <div className="p-2 rounded-lg bg-ivory/5 text-center">
                            <p className="text-ivory/40 text-xs">空闲</p>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DataTable
        data={coaches}
        columns={columns}
        searchable
        searchFields={['name']}
        searchPlaceholder="搜索教练姓名..."
        pagination
        pageSize={10}
        emptyMessage="暂无教练数据"
      />
    </div>
  );
}
