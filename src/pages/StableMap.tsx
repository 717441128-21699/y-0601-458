import { useState, useEffect } from 'react';
import { useAppStore } from '@/store';
import { Map, Info, Clock, Users, CircleDot, Thermometer, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { StableArea } from '../../shared/types';

export default function StableMap() {
  const { stableAreas, bookings, horses } = useAppStore();
  const [selectedArea, setSelectedArea] = useState<StableArea | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getHeatColor = (utilization: number) => {
    if (utilization >= 80) return 'bg-red-500';
    if (utilization >= 60) return 'bg-orange-500';
    if (utilization >= 40) return 'bg-yellow-500';
    if (utilization >= 20) return 'bg-green-500';
    return 'bg-green-300';
  };

  const getHeatOpacity = (utilization: number) => {
    if (utilization >= 80) return 'bg-red-500/80';
    if (utilization >= 60) return 'bg-orange-500/70';
    if (utilization >= 40) return 'bg-yellow-500/60';
    if (utilization >= 20) return 'bg-green-500/50';
    return 'bg-green-300/40';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      occupied: '使用中',
      available: '空闲',
      maintenance: '维护中',
      closed: '已关闭',
    };
    return texts[status] || status;
  };

  const getTypeText = (type: string) => {
    const texts: Record<string, string> = {
      stall: '马厩',
      arena: '训练场',
      paddock: '放牧区',
      wash: '洗马区',
      feed: '饲料区',
      equipment: '装备室',
      office: '办公区',
      lounge: '休息区',
    };
    return texts[type] || type;
  };

  const getCurrentBooking = (areaId: string) => {
    const currentHour = currentTime.getHours();
    return bookings.find(
      (b) =>
        b.arena === areaId &&
        parseInt(b.startTime.split(':')[0]) <= currentHour &&
        parseInt(b.endTime.split(':')[0]) > currentHour &&
        (b.status === 'confirmed' || b.status === 'ongoing')
    );
  };

  const getAreaUtilization = (area: StableArea) => {
    if (area.type === 'stall') {
      const horseInStall = horses.find((h) => h.location === area.id);
      return horseInStall ? 90 : 10;
    }
    if (area.type === 'arena') {
      const todayBookings = bookings.filter(
        (b) => b.arena === area.name && b.status !== 'cancelled'
      );
      return Math.min(100, todayBookings.length * 15);
    }
    return area.utilization;
  };

  const stables = stableAreas.filter((a) => a.type === 'stall');
  const arenas = stableAreas.filter((a) => a.type === 'arena');
  const otherAreas = stableAreas.filter((a) => !['stall', 'arena'].includes(a.type));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <Map className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ivory" style={{ fontFamily: 'Playfair Display, serif' }}>
              马房热力图
            </h2>
            <p className="text-ivory/60 text-sm">实时显示各区域忙闲状态</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10">
            <Clock className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-ivory/80 text-sm font-mono">
              {currentTime.toLocaleTimeString('zh-CN')}
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10">
            <Thermometer className="w-4 h-4 text-green-400" />
            <span className="text-ivory/80 text-sm">26°C</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10">
            <Sun className="w-4 h-4 text-yellow-400" />
            <span className="text-ivory/80 text-sm">晴</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 p-4 card">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500" />
          <span className="text-ivory/70 text-sm">繁忙 (≥80%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-orange-500" />
          <span className="text-ivory/70 text-sm">较忙 (60-79%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-500" />
          <span className="text-ivory/70 text-sm">适中 (40-59%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500" />
          <span className="text-ivory/70 text-sm">空闲 (20-39%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-300" />
          <span className="text-ivory/70 text-sm">闲置 ({'<'}20%)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-ivory mb-4 flex items-center gap-2">
              <CircleDot className="w-5 h-5 text-accent" />
              马厩区域
            </h3>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {stables.map((stall) => {
                const utilization = getAreaUtilization(stall);
                const horseInStall = horses.find((h) => h.location === stall.id);
                return (
                  <div
                    key={stall.id}
                    onClick={() => setSelectedArea(stall)}
                    className={cn(
                      'aspect-square rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg flex flex-col items-center justify-center p-2 border-2',
                      getHeatOpacity(utilization),
                      selectedArea?.id === stall.id
                        ? 'border-accent shadow-accent/20'
                        : 'border-transparent'
                    )}
                  >
                    <span className="text-ivory font-bold text-sm">{stall.name}</span>
                    {horseInStall && (
                      <div className="mt-1 text-center">
                        <img
                          src={horseInStall.avatar}
                          alt={horseInStall.name}
                          className="w-8 h-8 rounded-full object-cover mx-auto border border-ivory/30"
                        />
                        <span className="text-ivory/90 text-xs block mt-1 truncate w-full">
                          {horseInStall.name}
                        </span>
                      </div>
                    )}
                    <span className="text-ivory/60 text-xs mt-1">{utilization}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-ivory mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              训练场地
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {arenas.map((arena) => {
                const utilization = getAreaUtilization(arena);
                const currentBooking = getCurrentBooking(arena.name);
                return (
                  <div
                    key={arena.id}
                    onClick={() => setSelectedArea(arena)}
                    className={cn(
                      'p-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-[1.02] border-2',
                      getHeatOpacity(utilization),
                      selectedArea?.id === arena.id
                        ? 'border-accent shadow-accent/20'
                        : 'border-transparent'
                    )}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-ivory font-semibold text-lg">{arena.name}</h4>
                        <p className="text-ivory/70 text-sm">{getTypeText(arena.type)}</p>
                      </div>
                      <span className={cn(
                        'px-2 py-1 rounded text-xs font-medium',
                        arena.status === 'occupied' ? 'bg-red-500/20 text-red-400' :
                        arena.status === 'maintenance' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      )}>
                        {getStatusText(arena.status)}
                      </span>
                    </div>
                    {currentBooking && (
                      <div className="p-3 rounded-lg bg-primary/50 mb-3">
                        <p className="text-ivory/90 text-sm font-medium">
                          当前课程: {currentBooking.memberName}
                        </p>
                        <p className="text-ivory/60 text-xs">
                          {currentBooking.startTime} - {currentBooking.endTime} · {currentBooking.coachName}
                        </p>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-ivory/70 text-sm">利用率</span>
                        <span className="text-ivory font-bold">{utilization}%</span>
                      </div>
                      <div className="w-24 h-2 bg-ivory/10 rounded-full overflow-hidden">
                        <div
                          className={cn('h-full rounded-full transition-all', getHeatColor(utilization))}
                          style={{ width: `${utilization}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-ivory mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-accent" />
              其他区域
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {otherAreas.map((area) => {
                const utilization = getAreaUtilization(area);
                return (
                  <div
                    key={area.id}
                    onClick={() => setSelectedArea(area)}
                    className={cn(
                      'p-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 border-2 text-center',
                      getHeatOpacity(utilization),
                      selectedArea?.id === area.id
                        ? 'border-accent shadow-accent/20'
                        : 'border-transparent'
                    )}
                  >
                    <h4 className="text-ivory font-semibold">{area.name}</h4>
                    <p className="text-ivory/60 text-xs mb-2">{getTypeText(area.type)}</p>
                    <span className="text-ivory font-bold">{utilization}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6 sticky top-6">
            <h3 className="text-lg font-semibold text-ivory mb-4">区域详情</h3>
            {selectedArea ? (
              <div className="space-y-4">
                <div
                  className={cn(
                    'h-32 rounded-xl flex items-center justify-center',
                    getHeatOpacity(getAreaUtilization(selectedArea))
                  )}
                >
                  <div className="text-center">
                    <p className="text-4xl font-bold text-ivory">{getAreaUtilization(selectedArea)}%</p>
                    <p className="text-ivory/80">当前利用率</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-ivory font-semibold text-xl">{selectedArea.name}</h4>
                  <p className="text-ivory/60">{getTypeText(selectedArea.type)}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-ivory/5">
                    <p className="text-ivory/60 text-xs">状态</p>
                    <p className={cn(
                      'font-medium',
                      selectedArea.status === 'occupied' ? 'text-red-400' :
                      selectedArea.status === 'maintenance' ? 'text-yellow-400' :
                      'text-green-400'
                    )}>
                      {getStatusText(selectedArea.status)}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-ivory/5">
                    <p className="text-ivory/60 text-xs">容量</p>
                    <p className="text-ivory font-medium">{selectedArea.capacity}</p>
                  </div>
                </div>

                {selectedArea.type === 'stall' && (
                  <div className="p-4 rounded-lg bg-ivory/5">
                    <p className="text-ivory/60 text-sm mb-2">当前马匹</p>
                    {(() => {
                      const horseInStall = horses.find((h) => h.location === selectedArea.id);
                      return horseInStall ? (
                        <div className="flex items-center gap-3">
                          <img
                            src={horseInStall.avatar}
                            alt={horseInStall.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-ivory font-medium">{horseInStall.name}</p>
                            <p className="text-ivory/60 text-sm">
                              {horseInStall.breed} · {horseInStall.age}岁
                            </p>
                          </div>
                        </div>
                      ) : (
                        <p className="text-ivory/40 text-sm">空闲</p>
                      );
                    })()}
                  </div>
                )}

                {selectedArea.type === 'arena' && (
                  <div className="space-y-3">
                    <p className="text-ivory/60 text-sm">今日课程安排</p>
                    {bookings
                      .filter((b) => b.arena === selectedArea.name && b.status !== 'cancelled')
                      .slice(0, 4)
                      .map((booking) => (
                        <div
                          key={booking.id}
                          className="p-3 rounded-lg bg-ivory/5 flex items-center justify-between"
                        >
                          <div>
                            <p className="text-ivory text-sm font-medium">{booking.memberName}</p>
                            <p className="text-ivory/60 text-xs">
                              {booking.startTime} - {booking.endTime}
                            </p>
                          </div>
                          <span className={cn(
                            'px-2 py-0.5 rounded text-xs',
                            booking.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                            booking.status === 'completed' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          )}>
                            {getStatusText(booking.status)}
                          </span>
                        </div>
                      ))}
                    {bookings.filter((b) => b.arena === selectedArea.name && b.status !== 'cancelled').length === 0 && (
                      <p className="text-ivory/40 text-sm text-center py-4">今日暂无课程</p>
                    )}
                  </div>
                )}

                <div className="p-4 rounded-lg bg-ivory/5">
                  <p className="text-ivory/60 text-sm mb-2">设备状态</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-ivory/80 text-sm">照明系统</span>
                      <span className="text-green-400 text-sm">正常</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ivory/80 text-sm">通风系统</span>
                      <span className="text-green-400 text-sm">正常</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ivory/80 text-sm">监控设备</span>
                      <span className="text-green-400 text-sm">正常</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Map className="w-16 h-16 text-ivory/20 mx-auto mb-4" />
                <p className="text-ivory/50">点击左侧区域查看详情</p>
              </div>
            )}
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-ivory mb-4">实时统计</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-ivory/70">使用中马厩</span>
                <span className="text-ivory font-bold">
                  {stables.filter((s) => getAreaUtilization(s) > 50).length} / {stables.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ivory/70">使用中场馆</span>
                <span className="text-ivory font-bold">
                  {arenas.filter((a) => a.status === 'occupied').length} / {arenas.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ivory/70">今日训练人次</span>
                <span className="text-accent font-bold">
                  {bookings.filter((b) => b.date === new Date().toISOString().split('T')[0]).length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ivory/70">平均利用率</span>
                <span className="text-green-400 font-bold">
                  {Math.round(
                    stableAreas.reduce((sum, a) => sum + getAreaUtilization(a), 0) / stableAreas.length
                  )}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
