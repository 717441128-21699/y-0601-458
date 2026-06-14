import { useState } from 'react';
import { useAppStore } from '@/store';
import DataTable from '@/components/ui/DataTable';
import { Plus, Trophy, Users, Calendar, Edit, Eye, Play, Users2, Award, Medal } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Competition } from '../../shared/types';

export default function Competitions() {
  const { competitions, openModal, autoGroupCompetition, generateCompetitionSchedule, addParticipant } = useAppStore();
  const [activeTab, setActiveTab] = useState<'all' | 'upcoming' | 'ongoing' | 'completed'>('all');

  const filteredCompetitions = competitions.filter((c) => {
    if (activeTab === 'upcoming') return c.status === 'upcoming';
    if (activeTab === 'ongoing') return c.status === 'ongoing';
    if (activeTab === 'completed') return c.status === 'completed';
    return true;
  });

  const getStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      upcoming: 'status-pending',
      ongoing: 'status-confirmed',
      completed: 'status-completed',
      cancelled: 'status-cancelled',
    };
    return badges[status] || 'status-pending';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      upcoming: '即将开始',
      ongoing: '进行中',
      completed: '已结束',
      cancelled: '已取消',
    };
    return texts[status] || status;
  };

  const getTypeText = (type: string) => {
    const texts: Record<string, string> = {
      dressage: '盛装舞步',
      jumping: '场地障碍',
      eventing: '三项赛',
      western: '西部马术',
      endurance: '耐力赛',
    };
    return texts[type] || type;
  };

  const getLevelText = (level: string) => {
    const texts: Record<string, string> = {
      beginner: '初级',
      intermediate: '中级',
      advanced: '高级',
      professional: '专业',
    };
    return texts[level] || level;
  };

  const handleAutoGroup = (competitionId: string) => {
    autoGroupCompetition(competitionId);
  };

  const handleGenerateSchedule = (competitionId: string) => {
    generateCompetitionSchedule(competitionId);
  };

  const columns = [
    {
      key: 'competition',
      header: '赛事信息',
      render: (comp: Competition) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-accent" />
          </div>
          <div>
            <p className="text-ivory font-medium">{comp.name}</p>
            <p className="text-ivory/60 text-sm">
              {getTypeText(comp.type)} · {getLevelText(comp.level)}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'date',
      header: '比赛日期',
      render: (comp: Competition) => (
        <div>
          <p className="text-ivory/80">{comp.date}</p>
          <p className="text-ivory/50 text-sm">{comp.location}</p>
        </div>
      ),
    },
    {
      key: 'participants',
      header: '参赛人数',
      render: (comp: Competition) => (
        <div>
          <p className="text-ivory font-medium">
            {comp.participants.length} / {comp.maxParticipants}
          </p>
          <div className="w-24 h-1.5 bg-ivory/10 rounded-full mt-1">
            <div
              className="h-full bg-accent rounded-full transition-all"
              style={{ width: `${(comp.participants.length / comp.maxParticipants) * 100}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'groups',
      header: '分组情况',
      render: (comp: Competition) => (
        comp.groups.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {comp.groups.map((g, i) => (
              <span key={i} className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded">
                {g.name}
              </span>
            ))}
          </div>
        ) : (
          <span className="text-ivory/50 text-sm">未分组</span>
        )
      ),
    },
    {
      key: 'schedule',
      header: '赛程',
      render: (comp: Competition) => (
        comp.schedule.length > 0 ? (
          <span className="text-green-400 text-sm">{comp.schedule.length}场比赛</span>
        ) : (
          <span className="text-ivory/50 text-sm">未生成</span>
        )
      ),
    },
    {
      key: 'status',
      header: '状态',
      render: (comp: Competition) => (
        <span className={cn('inline-block px-2 py-0.5 rounded text-xs', getStatusBadge(comp.status))}>
          {getStatusText(comp.status)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '操作',
      render: (comp: Competition) => (
        <div className="flex gap-1 flex-wrap">
          {comp.status === 'upcoming' && comp.groups.length === 0 && (
            <button
              onClick={() => handleAutoGroup(comp.id)}
              className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 transition-colors"
              title="自动分组"
            >
              <Users2 className="w-4 h-4" />
            </button>
          )}
          {comp.status === 'upcoming' && comp.groups.length > 0 && comp.schedule.length === 0 && (
            <button
              onClick={() => handleGenerateSchedule(comp.id)}
              className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-colors"
              title="生成赛程"
            >
              <Calendar className="w-4 h-4" />
            </button>
          )}
          {comp.status === 'upcoming' && (
            <button
              onClick={() => openModal('addParticipant', comp)}
              className="p-1.5 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 transition-colors"
              title="添加参赛者"
            >
              <Users className="w-4 h-4" />
            </button>
          )}
          {comp.status === 'upcoming' && comp.schedule.length > 0 && (
            <button
              onClick={() => openModal('startCompetition', comp)}
              className="p-1.5 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent transition-colors"
              title="开始比赛"
            >
              <Play className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => openModal('competitionDetail', comp)}
            className="p-1.5 rounded-lg bg-ivory/5 hover:bg-ivory/10 text-ivory/70 hover:text-ivory transition-colors"
            title="详情"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => openModal('editCompetition', comp)}
            className="p-1.5 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent transition-colors"
            title="编辑"
          >
            <Edit className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const tabs = [
    { id: 'all', label: '全部', count: competitions.length },
    { id: 'upcoming', label: '即将开始', count: competitions.filter(c => c.status === 'upcoming').length },
    { id: 'ongoing', label: '进行中', count: competitions.filter(c => c.status === 'ongoing').length },
    { id: 'completed', label: '已结束', count: competitions.filter(c => c.status === 'completed').length },
  ];

  const completedCompetitions = competitions.filter(c => c.status === 'completed');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ivory" style={{ fontFamily: 'Playfair Display, serif' }}>
              赛事管理系统
            </h2>
            <p className="text-ivory/60 text-sm">共 {competitions.length} 场赛事</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => openModal('addCompetition')}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            创建赛事
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">即将开始</p>
              <p className="text-2xl font-bold text-blue-400">
                {competitions.filter(c => c.status === 'upcoming').length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">进行中</p>
              <p className="text-2xl font-bold text-green-400">
                {competitions.filter(c => c.status === 'ongoing').length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <Play className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">总参赛人次</p>
              <p className="text-2xl font-bold text-accent">
                {competitions.reduce((sum, c) => sum + c.participants.length, 0)}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">已完成赛事</p>
              <p className="text-2xl font-bold text-purple-400">{completedCompetitions.length}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Award className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {completedCompetitions.length > 0 && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-ivory mb-4 flex items-center gap-2">
            <Medal className="w-5 h-5 text-accent" />
            最近赛事排名
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {completedCompetitions.slice(0, 3).map((comp) => (
              <div key={comp.id} className="p-4 rounded-lg bg-ivory/5 border border-ivory/10">
                <h4 className="text-ivory font-medium mb-3">{comp.name}</h4>
                <div className="space-y-2">
                  {comp.participants
                    .filter(p => p.finalRank && p.finalRank <= 3)
                    .sort((a, b) => (a.finalRank || 0) - (b.finalRank || 0))
                    .map((p) => (
                      <div key={p.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                            p.finalRank === 1 ? 'bg-yellow-500 text-yellow-900' :
                            p.finalRank === 2 ? 'bg-gray-300 text-gray-700' :
                            'bg-orange-400 text-orange-900'
                          )}>
                            {p.finalRank}
                          </span>
                          <span className="text-ivory/80 text-sm">{p.memberName}</span>
                        </div>
                        <span className="text-accent font-medium text-sm">{p.totalScore?.toFixed(1) || 0}分</span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
        data={filteredCompetitions}
        columns={columns}
        searchable
        searchFields={['name', 'type', 'location']}
        searchPlaceholder="搜索赛事名称、类型、地点..."
        pagination
        pageSize={10}
        emptyMessage="暂无赛事数据"
      />
    </div>
  );
}
