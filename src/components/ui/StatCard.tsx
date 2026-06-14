import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  trendIcon?: LucideIcon;
  color?: 'gold' | 'green' | 'blue' | 'red';
  suffix?: string;
  subtitle?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, trendIcon, color = 'gold', suffix, subtitle }) => {
  const colorClasses = {
    gold: 'from-accent-500/20 to-accent-700/20 border-accent-500/30',
    green: 'from-green-500/20 to-green-700/20 border-green-500/30',
    blue: 'from-blue-500/20 to-blue-700/20 border-blue-500/30',
    red: 'from-red-500/20 to-red-700/20 border-red-500/30',
  };

  const iconColors = {
    gold: 'text-accent-400',
    green: 'text-green-400',
    blue: 'text-blue-400',
    red: 'text-red-400',
  };

  const TrendIcon = trendIcon || (trend !== undefined ? (trend >= 0 ? TrendingUp : TrendingDown) : null);

  return (
    <div className={`card bg-gradient-to-br ${colorClasses[color]} p-6 hover:scale-[1.02] transition-transform`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-stable-400 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-display font-bold text-ivory-100">
            {value}
            {suffix && <span className="text-lg text-stable-400 ml-1">{suffix}</span>}
          </p>
          {subtitle && (
            <p className="text-stable-400 text-sm mt-1">{subtitle}</p>
          )}
          {trend !== undefined && TrendIcon && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${trend >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              <TrendIcon size={16} />
              <span>{Math.abs(trend)}% 较上月</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl bg-primary-900/50 ${iconColors[color]}`}>
          <Icon size={28} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
