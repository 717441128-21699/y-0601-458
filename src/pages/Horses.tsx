import { useState } from 'react';
import { useAppStore } from '@/store';
import DataTable from '@/components/ui/DataTable';
import { Plus, Heart, Activity, Pill, Edit, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Horse } from '../../shared/types';

export default function Horses() {
  const { horses, openModal } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHorses = horses.filter(
    (h) =>
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.breed.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getHealthStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      healthy: 'status-healthy',
      monitoring: 'status-monitoring',
      sick: 'status-sick',
      injured: 'status-injured',
      retired: 'status-retired',
    };
    return badges[status] || 'status-healthy';
  };

  const getHealthStatusText = (status: string) => {
    const texts: Record<string, string> = {
      healthy: '健康',
      monitoring: '观察中',
      sick: '生病',
      injured: '受伤',
      retired: '已退役',
    };
    return texts[status] || status;
  };

  const getTemperamentText = (temp: string) => {
    const texts: Record<string, string> = {
      calm: '温顺',
      lively: '活泼',
      energetic: '亢奋',
      nervous: '紧张',
      gentle: '温和',
    };
    return texts[temp] || temp;
  };

  const columns = [
    {
      key: 'horse',
      header: '马匹信息',
      render: (horse: Horse) => (
        <div className="flex items-center gap-3">
          <img
            src={horse.avatar}
            alt={horse.name}
            className="w-12 h-12 rounded-lg object-cover border-2 border-accent/30"
          />
          <div>
            <p className="text-ivory font-medium">{horse.name}</p>
            <p className="text-ivory/60 text-sm">
              {horse.breed} · {horse.age}岁 · {horse.gender === 'male' ? '公' : '母'}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'healthStatus',
      header: '健康状态',
      render: (horse: Horse) => (
        <span className={cn('inline-block px-2 py-0.5 rounded text-xs', getHealthStatusBadge(horse.healthStatus))}>
          {getHealthStatusText(horse.healthStatus)}
        </span>
      ),
    },
    {
      key: 'vitals',
      header: '生命体征',
      render: (horse: Horse) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <Activity className="w-3 h-3 text-red-400" />
            <span className="text-ivory/80">心率 {horse.heartRate} bpm</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Pill className="w-3 h-3 text-yellow-400" />
            <span className="text-ivory/80">体温 {horse.temperature}°C</span>
          </div>
        </div>
      ),
    },
    {
      key: 'temperament',
      header: '性格',
      render: (horse: Horse) => (
        <span className="text-ivory/80">{getTemperamentText(horse.temperament)}</span>
      ),
    },
    {
      key: 'skillLevel',
      header: '技能等级',
      render: (horse: Horse) => (
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={cn(
                'w-2 h-2 rounded-full',
                i < horse.skillLevel ? 'bg-accent' : 'bg-ivory/20'
              )}
            />
          ))}
        </div>
      ),
    },
    {
      key: 'lastCheckup',
      header: '上次体检',
      render: (horse: Horse) => <span className="text-ivory/80">{horse.lastCheckup}</span>,
    },
    {
      key: 'actions',
      header: '操作',
      render: (horse: Horse) => (
        <div className="flex gap-2">
          <button
            onClick={() => openModal('horseDetail', horse)}
            className="p-2 rounded-lg bg-ivory/5 hover:bg-ivory/10 text-ivory/70 hover:text-ivory transition-colors"
            title="查看详情"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => openModal('healthCheck', horse)}
            className="p-2 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 hover:text-green-300 transition-colors"
            title="健康检查"
          >
            <Stethoscope className="w-4 h-4" />
          </button>
          <button
            onClick={() => openModal('editHorse', horse)}
            className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent hover:text-accent/80 transition-colors"
            title="编辑"
          >
            <Edit className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <Heart className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ivory" style={{ fontFamily: 'Playfair Display, serif' }}>
              马匹健康档案
            </h2>
            <p className="text-ivory/60 text-sm">共 {horses.length} 匹马匹 · {horses.filter(h => h.healthStatus === 'healthy').length} 匹健康</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="搜索马匹名称、品种..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2.5 rounded-lg bg-ivory/5 border border-ivory/10 text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-accent/50 transition-all w-64"
          />
          <button
            onClick={() => openModal('addHorse')}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加马匹
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">健康马匹</p>
              <p className="text-2xl font-bold text-green-400">{horses.filter(h => h.healthStatus === 'healthy').length}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <Heart className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">观察中</p>
              <p className="text-2xl font-bold text-yellow-400">{horses.filter(h => h.healthStatus === 'monitoring').length}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
              <Activity className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">生病/受伤</p>
              <p className="text-2xl font-bold text-red-400">{horses.filter(h => h.healthStatus === 'sick' || h.healthStatus === 'injured').length}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
              <Pill className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">今日体检</p>
              <p className="text-2xl font-bold text-accent">3</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Activity className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>

      <DataTable
        data={filteredHorses}
        columns={columns}
        searchable={false}
        pagination
        pageSize={10}
        emptyMessage="暂无马匹数据"
      />
    </div>
  );
}
