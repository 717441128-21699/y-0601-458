import { useState } from 'react';
import { useAppStore } from '@/store';
import DataTable from '@/components/ui/DataTable';
import { Plus, Package, AlertTriangle, TrendingUp, TrendingDown, Edit, Eye, ShoppingCart, ArrowUpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Equipment } from '../../shared/types';

export default function Inventory() {
  const { equipment, openModal, consumeEquipment, restockEquipment, createPurchaseOrder } = useAppStore();
  const [activeTab, setActiveTab] = useState<'all' | 'lowStock' | 'outOfStock'>('all');

  const filteredEquipment = equipment.filter((e) => {
    if (activeTab === 'lowStock') return e.status === 'lowStock';
    if (activeTab === 'outOfStock') return e.status === 'outOfStock';
    return true;
  });

  const getStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      available: 'status-healthy',
      lowStock: 'status-monitoring',
      outOfStock: 'status-sick',
    };
    return badges[status] || 'status-healthy';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      available: '库存充足',
      lowStock: '库存不足',
      outOfStock: '已缺货',
    };
    return texts[status] || status;
  };

  const getCategoryText = (category: string) => {
    const texts: Record<string, string> = {
      saddle: '马鞍',
      bridle: '马笼头',
      protective: '护具',
      grooming: '护理用品',
      feed: '饲料',
      medication: '药品',
      other: '其他',
    };
    return texts[category] || category;
  };

  const handleConsume = (equip: Equipment) => {
    consumeEquipment(equip.id, 1);
  };

  const handleRestock = (equip: Equipment) => {
    restockEquipment(equip.id, 10);
  };

  const handleCreatePO = () => {
    const lowStockItems = equipment.filter(e => e.status === 'lowStock' || e.status === 'outOfStock');
    if (lowStockItems.length > 0) {
      createPurchaseOrder({
        supplierName: '马术装备供应商',
        totalAmount: lowStockItems.reduce((sum, e) => sum + (e.minStock * e.unitPrice), 0),
        items: lowStockItems.map(e => ({
          equipmentId: e.id,
          equipmentName: e.name,
          quantity: e.minStock * 2,
          unitPrice: e.unitPrice,
        })),
      });
    }
  };

  const columns = [
    {
      key: 'equipment',
      header: '装备信息',
      render: (equip: Equipment) => (
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
            <Package className="w-6 h-6 text-accent" />
          </div>
          <div>
            <p className="text-ivory font-medium">{equip.name}</p>
            <p className="text-ivory/60 text-sm">
              {getCategoryText(equip.category)} · {equip.brand}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'quantity',
      header: '库存数量',
      render: (equip: Equipment) => (
        <div>
          <p className={cn(
            'font-semibold',
            equip.status === 'outOfStock' ? 'text-red-400' :
            equip.status === 'lowStock' ? 'text-yellow-400' : 'text-ivory'
          )}>
            {equip.quantity} {equip.unit}
          </p>
          <p className="text-ivory/50 text-xs">安全库存: {equip.minStock} {equip.unit}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: '状态',
      render: (equip: Equipment) => (
        <span className={cn('inline-block px-2 py-0.5 rounded text-xs', getStatusBadge(equip.status))}>
          {getStatusText(equip.status)}
        </span>
      ),
    },
    {
      key: 'price',
      header: '单价',
      render: (equip: Equipment) => (
        <span className="text-accent font-medium">¥{equip.unitPrice}</span>
      ),
    },
    {
      key: 'location',
      header: '存放位置',
      render: (equip: Equipment) => (
        <span className="text-ivory/80">{equip.location}</span>
      ),
    },
    {
      key: 'lastUpdated',
      header: '最近更新',
      render: (equip: Equipment) => (
        <span className="text-ivory/60 text-sm">{equip.lastRestocked}</span>
      ),
    },
    {
      key: 'actions',
      header: '操作',
      render: (equip: Equipment) => (
        <div className="flex gap-1">
          <button
            onClick={() => handleConsume(equip)}
            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
            title="领用"
            disabled={equip.quantity === 0}
          >
            <TrendingDown className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleRestock(equip)}
            className="p-1.5 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 transition-colors"
            title="补货"
          >
            <TrendingUp className="w-4 h-4" />
          </button>
          <button
            onClick={() => openModal('equipmentDetail', equip)}
            className="p-1.5 rounded-lg bg-ivory/5 hover:bg-ivory/10 text-ivory/70 hover:text-ivory transition-colors"
            title="详情"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => openModal('editEquipment', equip)}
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
    { id: 'all', label: '全部', count: equipment.length },
    { id: 'lowStock', label: '库存不足', count: equipment.filter(e => e.status === 'lowStock').length },
    { id: 'outOfStock', label: '已缺货', count: equipment.filter(e => e.status === 'outOfStock').length },
  ];

  const lowStockValue = equipment
    .filter(e => e.status === 'lowStock' || e.status === 'outOfStock')
    .reduce((sum, e) => sum + (e.minStock - e.quantity) * e.unitPrice, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
            <Package className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ivory" style={{ fontFamily: 'Playfair Display, serif' }}>
              马具装备库存
            </h2>
            <p className="text-ivory/60 text-sm">共 {equipment.length} 种装备</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {equipment.filter(e => e.status === 'lowStock' || e.status === 'outOfStock').length > 0 && (
            <button
              onClick={handleCreatePO}
              className="px-4 py-2.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30 transition-colors flex items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              生成采购订单
            </button>
          )}
          <button
            onClick={() => openModal('addEquipment')}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加装备
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">库存总值</p>
              <p className="text-2xl font-bold text-accent">
                ¥{equipment.reduce((sum, e) => sum + e.quantity * e.unitPrice, 0).toLocaleString()}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Package className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">库存充足</p>
              <p className="text-2xl font-bold text-green-400">
                {equipment.filter(e => e.status === 'available').length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">库存预警</p>
              <p className="text-2xl font-bold text-yellow-400">
                {equipment.filter(e => e.status === 'lowStock').length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-ivory/60 text-sm">缺货价值</p>
              <p className="text-2xl font-bold text-red-400">¥{lowStockValue.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
              <ArrowUpCircle className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {(equipment.filter(e => e.status === 'lowStock').length > 0 || equipment.filter(e => e.status === 'outOfStock').length > 0) && (
        <div className="card p-4 border-l-4 border-yellow-500 bg-yellow-500/5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-yellow-400 font-medium">库存预警通知</p>
              <p className="text-ivory/70 text-sm mt-1">
                有 {equipment.filter(e => e.status === 'lowStock').length} 件装备库存不足，
                {equipment.filter(e => e.status === 'outOfStock').length} 件装备已缺货，
                建议及时补货。预计补货金额约 ¥{lowStockValue.toLocaleString()}。
              </p>
            </div>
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
        data={filteredEquipment}
        columns={columns}
        searchable
        searchFields={['name', 'brand', 'category']}
        searchPlaceholder="搜索装备名称、品牌、分类..."
        pagination
        pageSize={10}
        emptyMessage="暂无装备数据"
      />
    </div>
  );
}
