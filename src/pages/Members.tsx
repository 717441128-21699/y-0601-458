import { useState } from 'react';
import { useAppStore } from '@/store';
import DataTable from '@/components/ui/DataTable';
import { Plus, UserCheck, AlertTriangle, CreditCard, Edit, Eye, DollarSign, Clock, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Member } from '../../shared/types';

export default function Members() {
  const { members, bills, openModal, payBill, createBill } = useAppStore();
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'overdue'>('all');

  const filteredMembers = members.filter((m) => {
    if (activeTab === 'active') return m.status === 'active';
    if (activeTab === 'overdue') return bills.filter(b => b.memberId === m.id && b.status === 'overdue').length > 0;
    return true;
  });

  const getLevelBadge = (level: string) => {
    const badges: Record<string, string> = {
      beginner: 'bg-blue-500/20 text-blue-400',
      intermediate: 'bg-purple-500/20 text-purple-400',
      advanced: 'bg-orange-500/20 text-orange-400',
      professional: 'bg-accent/20 text-accent',
    };
    return badges[level] || 'bg-ivory/10 text-ivory';
  };

  const getLevelText = (level: string) => {
    const texts: Record<string, string> = {
      beginner: '初级会员',
      intermediate: '中级会员',
      advanced: '高级会员',
      professional: '专业会员',
    };
    return texts[level] || level;
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      active: 'status-healthy',
      inactive: 'status-retired',
      suspended: 'status-sick',
    };
    return badges[status] || 'status-healthy';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      active: '正常',
      inactive: '停用',
      suspended: '暂停',
    };
    return texts[status] || status;
  };

  const getMemberOverdue = (memberId: string) => {
    return bills.filter(b => b.memberId === memberId && b.status === 'overdue');
  };

  const handlePayBill = (billId: string) => {
    payBill(billId);
  };

  const columns = [
    {
      key: 'member',
      header: '会员信息',
      render: (member: Member) => (
        <div className="flex items-center gap-3">
          <img
            src={member.avatar}
            alt={member.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-accent/30"
          />
          <div>
            <p className="text-ivory font-medium flex items-center gap-2">
              {member.name}
              {member.level === 'professional' && <Crown className="w-4 h-4 text-accent" />}
            </p>
            <p className="text-ivory/60 text-sm">{member.phone}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'level',
      header: '会员等级',
      render: (member: Member) => (
        <span className={cn('inline-block px-2 py-0.5 rounded text-xs', getLevelBadge(member.level))}>
          {getLevelText(member.level)}
        </span>
      ),
    },
    {
      key: 'status',
      header: '状态',
      render: (member: Member) => (
        <span className={cn('inline-block px-2 py-0.5 rounded text-xs', getStatusBadge(member.status))}>
          {getStatusText(member.status)}
        </span>
      ),
    },
    {
      key: 'balance',
      header: '账户余额',
      render: (member: Member) => (
        <div>
          <p className={cn('font-semibold', member.balance < 0 ? 'text-red-400' : 'text-ivory')}>
            ¥{member.balance.toLocaleString()}
          </p>
          <p className="text-ivory/50 text-xs">累计消费: ¥{member.totalSpent.toLocaleString()}</p>
        </div>
      ),
    },
    {
      key: 'overdue',
      header: '欠费账单',
      render: (member: Member) => {
        const overdue = getMemberOverdue(member.id);
        return overdue.length > 0 ? (
          <div className="text-red-400">
            <p className="font-medium">{overdue.length}笔</p>
            <p className="text-xs">¥{overdue.reduce((sum, b) => sum + b.amount + b.lateFee, 0).toLocaleString()}</p>
          </div>
        ) : (
          <span className="text-green-400 text-sm">无欠费</span>
        );
      },
    },
    {
      key: 'joinDate',
      header: '入会日期',
      render: (member: Member) => (
        <span className="text-ivory/80">{member.joinDate}</span>
      ),
    },
    {
      key: 'totalClasses',
      header: '累计课时',
      render: (member: Member) => (
        <span className="text-ivory/80">{member.totalClasses}节</span>
      ),
    },
    {
      key: 'actions',
      header: '操作',
      render: (member: Member) => (
        <div className="flex gap-1">
          <button
            onClick={() => openModal('memberBills', member)}
            className="p-1.5 rounded-lg bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 transition-colors"
            title="账单"
          >
            <CreditCard className="w-4 h-4" />
          </button>
          <button
            onClick={() => openModal('memberDetail', member)}
            className="p-1.5 rounded-lg bg-ivory/5 hover:bg-ivory/10 text-ivory/70 hover:text-ivory transition-colors"
            title="详情"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => openModal('editMember', member)}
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
    { id: 'all', label: '全部', count: members.length },
    { id: 'active', label: '活跃会员', count: members.filter(m => m.status === 'active').length },
    { id: 'overdue', label: '欠费会员', count: members.filter(m => getMemberOverdue(m.id).length > 0).length },
  ];

  const totalOverdue = bills.filter(b => b.status === 'overdue').reduce((sum, b) => sum + b.amount + b.lateFee, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <UserCheck className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ivory" style={{ fontFamily: 'Playfair Display, serif' }}>
              会员计费管理
            </h2>
            <p className="text-ivory/60 text-sm">共 {members.length} 名会员</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => openModal('addMember')}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加会员
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">活跃会员</p>
              <p className="text-2xl font-bold text-accent">
                {members.filter(m => m.status === 'active').length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">会员余额总额</p>
              <p className="text-2xl font-bold text-green-400">
                ¥{members.reduce((sum, m) => sum + Math.max(0, m.balance), 0).toLocaleString()}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">欠费会员</p>
              <p className="text-2xl font-bold text-yellow-400">
                {members.filter(m => getMemberOverdue(m.id).length > 0).length}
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
              <p className="text-ivory/60 text-sm">欠费总额</p>
              <p className="text-2xl font-bold text-red-400">¥{totalOverdue.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {totalOverdue > 0 && (
        <div className="card p-4 border-l-4 border-red-500 bg-red-500/5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-400 font-medium">欠费催缴通知</p>
                <p className="text-ivory/70 text-sm mt-1">
                  共有 {members.filter(m => getMemberOverdue(m.id).length > 0).length} 名会员欠费，
                  欠费总额 ¥{totalOverdue.toLocaleString()}。请及时催缴，欠费超过15天将暂停服务。
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                const overdueBills = bills.filter(b => b.status === 'overdue');
                overdueBills.forEach(bill => {
                  createBill({
                    memberId: bill.memberId,
                    type: 'reminder',
                    amount: 0,
                    notes: '催缴通知已发送',
                  });
                });
              }}
              className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm font-medium transition-colors"
            >
              批量催缴
            </button>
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
        data={filteredMembers}
        columns={columns}
        searchable
        searchFields={['name', 'phone', 'email']}
        searchPlaceholder="搜索会员姓名、电话、邮箱..."
        pagination
        pageSize={10}
        emptyMessage="暂无会员数据"
      />
    </div>
  );
}
