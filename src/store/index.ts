import { create } from 'zustand';
import type {
  Horse,
  Coach,
  Member,
  Booking,
  Equipment,
  Bill,
  Competition,
  HealthRecord,
  InventoryLog,
  PurchaseOrder,
  ScheduleItem,
  StableArea,
  OverviewStats,
  IncomeReportItem,
  HorseUtilization,
  SatisfactionReport,
  HealthCheckResult,
  MatchResult,
  AlternativeOption,
} from '../../shared/types';
import {
  mockHorses,
  mockCoaches,
  mockMembers,
  mockBookings,
  mockEquipment,
  mockBills,
  mockCompetitions,
  mockHealthRecords,
  mockInventoryLogs,
  mockPurchaseOrders,
  mockStableAreas,
  generateScheduleItems,
  generateOverviewStats,
  generateIncomeReport,
  generateHorseUtilization,
  generateSatisfactionReport,
  performHealthCheck,
  matchHorseForMember,
  generateAlternatives,
} from '../data/mockData';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

interface AppState {
  horses: Horse[];
  coaches: Coach[];
  members: Member[];
  bookings: Booking[];
  equipment: Equipment[];
  bills: Bill[];
  competitions: Competition[];
  healthRecords: HealthRecord[];
  inventoryLogs: InventoryLog[];
  purchaseOrders: PurchaseOrder[];
  scheduleItems: ScheduleItem[];
  stableAreas: StableArea[];
  currentUser: { id: string; name: string; role: string; avatar: string } | null;
  notifications: { id: string; type: 'info' | 'warning' | 'error' | 'success'; message: string; read: boolean }[];
  activeNav: string;
  isSidebarCollapsed: boolean;
  showModal: string | null;
  modalData: unknown;

  overviewStats: OverviewStats;
  incomeReport: IncomeReportItem[];
  horseUtilization: HorseUtilization[];
  satisfactionReport: SatisfactionReport;

  setActiveNav: (nav: string) => void;
  toggleSidebar: () => void;
  openModal: (modal: string, data?: unknown) => void;
  closeModal: () => void;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  addNotification: (type: 'info' | 'warning' | 'error' | 'success', message: string) => void;
  markNotificationRead: (id: string) => void;

  createBooking: (data: Partial<Booking>) => Booking;
  updateBooking: (id: string, data: Partial<Booking>) => Booking | null;
  cancelBooking: (id: string, reason: string) => Booking | null;
  confirmBooking: (id: string) => Booking | null;
  completeBooking: (id: string) => Booking | null;
  performBookingHealthCheck: (bookingId: string) => HealthCheckResult | null;

  createHorse: (data: Partial<Horse>) => Horse;
  updateHorse: (id: string, data: Partial<Horse>) => Horse | null;
  updateHorseHealth: (horseId: string, record: Partial<HealthRecord>) => HealthRecord;
  checkHorseHealth: (horseId: string) => HealthCheckResult;
  matchHorses: (memberId: string, courseType: string) => MatchResult[];
  getAlternatives: (memberId: string, courseType: string, preferredDate: string) => AlternativeOption[];

  consumeEquipment: (equipmentId: string, quantity: number, memberId?: string, coachId?: string) => Equipment | null;
  restockEquipment: (equipmentId: string, quantity: number, supplierId?: string) => Equipment | null;
  createPurchaseOrder: (data: Partial<PurchaseOrder>) => PurchaseOrder;

  createBill: (data: Partial<Bill>) => Bill;
  payBill: (billId: string) => Bill | null;

  createCompetition: (data: Partial<Competition>) => Competition;
  addParticipant: (competitionId: string, memberId: string, horseId: string) => Competition | null;
  autoGroupCompetition: (competitionId: string) => Competition | null;
  generateCompetitionSchedule: (competitionId: string) => Competition | null;
  updateCompetitionResult: (competitionId: string, scheduleId: string, participantId: string, score: number, penalties: number, timeUsed: number) => Competition | null;

  refreshReports: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  horses: mockHorses,
  coaches: mockCoaches,
  members: mockMembers,
  bookings: mockBookings,
  equipment: mockEquipment,
  bills: mockBills,
  competitions: mockCompetitions,
  healthRecords: mockHealthRecords,
  inventoryLogs: mockInventoryLogs,
  purchaseOrders: mockPurchaseOrders,
  scheduleItems: generateScheduleItems(),
  stableAreas: mockStableAreas,
  currentUser: null,
  notifications: [],
  activeNav: 'dashboard',
  isSidebarCollapsed: false,
  showModal: null,
  modalData: null,

  overviewStats: generateOverviewStats(),
  incomeReport: generateIncomeReport(),
  horseUtilization: generateHorseUtilization(),
  satisfactionReport: generateSatisfactionReport(),

  setActiveNav: (nav) => set({ activeNav: nav }),
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  openModal: (modal, data) => set({ showModal: modal, modalData: data }),
  closeModal: () => set({ showModal: null, modalData: null }),

  login: (username, password) => {
    if (username && password) {
      set({
        currentUser: {
          id: 'admin-1',
          name: '管理员',
          role: '系统管理员',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        },
      });
      return true;
    }
    return false;
  },
  logout: () => set({ currentUser: null }),

  addNotification: (type, message) => {
    const notification = {
      id: uuidv4(),
      type,
      message,
      read: false,
    };
    set((state) => ({
      notifications: [notification, ...state.notifications].slice(0, 20),
    }));
    return notification;
  },
  markNotificationRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  },

  createBooking: (data) => {
    const member = get().members.find((m) => m.id === data.memberId);
    const horse = get().horses.find((h) => h.id === data.horseId);
    const coach = get().coaches.find((c) => c.id === data.coachId);

    const booking: Booking = {
      id: `b-${uuidv4()}`,
      memberId: data.memberId || '',
      memberName: member?.name,
      horseId: data.horseId || '',
      horseName: horse?.name,
      coachId: data.coachId || '',
      coachName: coach?.name,
      courseType: data.courseType || 'basic',
      date: data.date || format(new Date(), 'yyyy-MM-dd'),
      startTime: data.startTime || '09:00',
      endTime: data.endTime || '10:00',
      duration: data.duration || 60,
      status: 'pending',
      arena: data.arena || '主训练场',
      fee: data.fee || 480,
      notes: data.notes,
      healthCheckPassed: false,
      createdAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    set((state) => ({
      bookings: [booking, ...state.bookings],
      overviewStats: {
        ...state.overviewStats,
        todayClasses: state.overviewStats.todayClasses + (booking.date === format(new Date(), 'yyyy-MM-dd') ? 1 : 0),
      },
    }));

    get().addNotification('success', `课程预约已创建：${booking.date} ${booking.startTime}`);
    return booking;
  },
  updateBooking: (id, data) => {
    const booking = get().bookings.find((b) => b.id === id);
    if (!booking) return null;

    const updated = { ...booking, ...data };
    set((state) => ({
      bookings: state.bookings.map((b) => (b.id === id ? updated : b)),
    }));

    return updated;
  },
  cancelBooking: (id, reason) => {
    const booking = get().updateBooking(id, { status: 'cancelled', notes: reason });
    if (booking) {
      get().addNotification('info', `预约已取消：${booking.date} ${booking.startTime}`);
    }
    return booking;
  },
  confirmBooking: (id) => {
    return get().updateBooking(id, { status: 'confirmed' });
  },
  completeBooking: (id) => {
    return get().updateBooking(id, { status: 'completed' });
  },
  performBookingHealthCheck: (bookingId) => {
    const booking = get().bookings.find((b) => b.id === bookingId);
    if (!booking) return null;

    const result = performHealthCheck(booking.horseId);
    if (result.passed) {
      get().updateBooking(bookingId, { healthCheckPassed: true });
      get().addNotification('success', `马匹"${booking.horseName}"健康检查通过`);
    } else {
      get().updateBooking(bookingId, { status: 'locked', healthCheckPassed: false });
      get().addNotification('error', `马匹"${booking.horseName}"健康异常，课程已锁定！${result.warnings.join('，')}`);
    }
    return result;
  },

  createHorse: (data) => {
    const horse: Horse = {
      id: `h-${uuidv4()}`,
      name: data.name || '',
      breed: data.breed || '',
      age: data.age || 5,
      gender: data.gender || 'male',
      temperament: data.temperament || 'calm',
      skillLevel: data.skillLevel || 3,
      healthStatus: data.healthStatus || 'healthy',
      heartRate: data.heartRate || 38,
      temperature: data.temperature || 37.8,
      weight: data.weight || 500,
      lastCheckup: data.lastCheckup || format(new Date(), 'yyyy-MM-dd'),
      nextVaccination: data.nextVaccination || format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
      avatar: data.avatar || 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=300&h=300&fit=crop',
      pedigree: data.pedigree || '',
      notes: data.notes || '',
      createdAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    set((state) => ({
      horses: [horse, ...state.horses],
      overviewStats: {
        ...state.overviewStats,
        totalHorses: state.overviewStats.totalHorses + 1,
      },
    }));

    get().addNotification('success', `马匹档案已创建：${horse.name}`);
    return horse;
  },
  updateHorse: (id, data) => {
    const horse = get().horses.find((h) => h.id === id);
    if (!horse) return null;

    const updated = { ...horse, ...data };
    set((state) => ({
      horses: state.horses.map((h) => (h.id === id ? updated : h)),
    }));

    return updated;
  },
  updateHorseHealth: (horseId, record) => {
    const horse = get().horses.find((h) => h.id === horseId);
    if (!horse) throw new Error('马匹不存在');

    const healthRecord: HealthRecord = {
      id: `hr-${uuidv4()}`,
      horseId,
      checkType: record.checkType || '常规检查',
      heartRate: record.heartRate || horse.heartRate,
      temperature: record.temperature || horse.temperature,
      weight: record.weight || horse.weight,
      lamenessDetected: record.lamenessDetected || false,
      lamenessSeverity: record.lamenessSeverity,
      vetId: record.vetId,
      diagnosis: record.diagnosis,
      treatment: record.treatment,
      medication: record.medication,
      followUpDate: record.followUpDate,
      notes: record.notes,
      createdAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    let newStatus = horse.healthStatus;
    if (healthRecord.lamenessDetected && (healthRecord.lamenessSeverity || 0) >= 3) {
      newStatus = 'injured';
    } else if (healthRecord.diagnosis?.includes('感冒') || healthRecord.diagnosis?.includes('发烧')) {
      newStatus = 'sick';
    } else if (healthRecord.lamenessDetected || healthRecord.diagnosis) {
      newStatus = 'monitoring';
    }

    get().updateHorse(horseId, {
      healthStatus: newStatus,
      heartRate: healthRecord.heartRate,
      temperature: healthRecord.temperature,
      weight: healthRecord.weight,
      lastCheckup: format(new Date(), 'yyyy-MM-dd'),
    });

    set((state) => ({
      healthRecords: [healthRecord, ...state.healthRecords],
    }));

    if (newStatus !== 'healthy') {
      get().addNotification('warning', `马匹"${horse.name}"健康状态更新为：${newStatus}`);
    }

    return healthRecord;
  },
  checkHorseHealth: (horseId) => {
    return performHealthCheck(horseId);
  },
  matchHorses: (memberId, courseType) => {
    return matchHorseForMember(memberId, courseType);
  },
  getAlternatives: (memberId, courseType, preferredDate) => {
    return generateAlternatives(memberId, courseType, preferredDate);
  },

  consumeEquipment: (equipmentId, quantity, memberId, coachId) => {
    const equip = get().equipment.find((e) => e.id === equipmentId);
    if (!equip || equip.quantity < quantity) return null;

    const newQuantity = equip.quantity - quantity;
    let newStatus = equip.status;
    if (newQuantity === 0) {
      newStatus = 'outOfStock';
    } else if (newQuantity <= equip.minStock) {
      newStatus = 'lowStock';
    }

    const updated = { ...equip, quantity: newQuantity, status: newStatus };

    const member = get().members.find((m) => m.id === memberId);
    const coach = get().coaches.find((c) => c.id === coachId);

    const log: InventoryLog = {
      id: `il-${uuidv4()}`,
      equipmentId,
      equipmentName: equip.name,
      type: 'consume',
      quantity,
      memberId,
      memberName: member?.name,
      coachId,
      coachName: coach?.name,
      createdAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    set((state) => ({
      equipment: state.equipment.map((e) => (e.id === equipmentId ? updated : e)),
      inventoryLogs: [log, ...state.inventoryLogs],
    }));

    if (newStatus === 'lowStock') {
      get().addNotification('warning', `库存预警："${equip.name}"库存不足，当前${newQuantity}${equip.unit}`);
    } else if (newStatus === 'outOfStock') {
      get().addNotification('error', `库存告急："${equip.name}"已缺货`);
    }

    return updated;
  },
  restockEquipment: (equipmentId, quantity, supplierId) => {
    const equip = get().equipment.find((e) => e.id === equipmentId);
    if (!equip) return null;

    const newQuantity = equip.quantity + quantity;
    let newStatus = equip.status;
    if (newQuantity > equip.minStock) {
      newStatus = 'available';
    }

    const updated = { ...equip, quantity: newQuantity, status: newStatus };

    const log: InventoryLog = {
      id: `il-${uuidv4()}`,
      equipmentId,
      equipmentName: equip.name,
      type: 'restock',
      quantity,
      supplierId,
      createdAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    set((state) => ({
      equipment: state.equipment.map((e) => (e.id === equipmentId ? updated : e)),
      inventoryLogs: [log, ...state.inventoryLogs],
    }));

    get().addNotification('success', `库存已补充：${equip.name} +${quantity}${equip.unit}`);
    return updated;
  },
  createPurchaseOrder: (data) => {
    const order: PurchaseOrder = {
      id: `po-${uuidv4()}`,
      supplierId: data.supplierId,
      supplierName: data.supplierName,
      orderDate: format(new Date(), 'yyyy-MM-dd'),
      expectedDate: data.expectedDate,
      status: 'pending',
      totalAmount: data.totalAmount || 0,
      items: data.items || [],
      notes: data.notes,
      createdAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    set((state) => ({
      purchaseOrders: [order, ...state.purchaseOrders],
    }));

    get().addNotification('info', `采购订单已创建：${order.supplierName}`);
    return order;
  },

  createBill: (data) => {
    const member = get().members.find((m) => m.id === data.memberId);
    if (!member) throw new Error('会员不存在');

    const bill: Bill = {
      id: `bill-${uuidv4()}`,
      memberId: data.memberId || '',
      memberName: member.name,
      type: data.type || 'classFee',
      amount: data.amount || 0,
      dueDate: data.dueDate || format(new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
      status: 'pending',
      lateFee: 0,
      items: data.items || [],
      notes: data.notes,
      createdAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    set((state) => ({
      bills: [bill, ...state.bills],
    }));

    get().addNotification('info', `账单已生成：${member.name} - ¥${bill.amount}`);
    return bill;
  },
  payBill: (billId) => {
    const bill = get().bills.find((b) => b.id === billId);
    if (!bill) return null;

    const totalAmount = bill.amount + bill.lateFee;
    const member = get().members.find((m) => m.id === bill.memberId);
    if (member) {
      const newBalance = member.balance - totalAmount;
      set((state) => ({
        members: state.members.map((m) => (m.id === bill.memberId ? { ...m, balance: newBalance } : m)),
      }));
    }

    const updated = { ...bill, status: 'paid' as const, paidDate: format(new Date(), 'yyyy-MM-dd') };
    set((state) => ({
      bills: state.bills.map((b) => (b.id === billId ? updated : b)),
    }));

    get().addNotification('success', `账单已支付：¥${totalAmount}`);
    return updated;
  },

  createCompetition: (data) => {
    const competition: Competition = {
      id: `comp-${uuidv4()}`,
      name: data.name || '',
      type: data.type || 'dressage',
      level: data.level || 'intermediate',
      date: data.date || format(new Date(), 'yyyy-MM-dd'),
      location: data.location || '俱乐部主赛场',
      maxParticipants: data.maxParticipants || 30,
      status: 'upcoming',
      description: data.description || '',
      participants: [],
      groups: [],
      schedule: [],
      createdAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    set((state) => ({
      competitions: [competition, ...state.competitions],
    }));

    get().addNotification('success', `赛事已创建：${competition.name}`);
    return competition;
  },
  addParticipant: (competitionId, memberId, horseId) => {
    const competition = get().competitions.find((c) => c.id === competitionId);
    if (!competition) return null;
    if (competition.participants.length >= competition.maxParticipants) {
      get().addNotification('error', '参赛人数已满');
      return null;
    }

    const member = get().members.find((m) => m.id === memberId);
    const horse = get().horses.find((h) => h.id === horseId);
    if (!member || !horse) return null;

    const participant = {
      id: `cp-${uuidv4()}`,
      competitionId,
      memberId,
      memberName: member.name,
      horseId,
      horseName: horse.name,
      registrationDate: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    const updated = {
      ...competition,
      participants: [...competition.participants, participant],
    };

    set((state) => ({
      competitions: state.competitions.map((c) => (c.id === competitionId ? updated : c)),
    }));

    get().addNotification('success', `报名成功：${member.name} - ${horse.name}`);
    return updated;
  },
  autoGroupCompetition: (competitionId) => {
    const competition = get().competitions.find((c) => c.id === competitionId);
    if (!competition) return null;

    const levelMap = { beginner: 1, intermediate: 2, advanced: 3, professional: 4 };
    const participantsWithLevel = competition.participants.map((p) => {
      const member = get().members.find((m) => m.id === p.memberId);
      return { ...p, level: member ? levelMap[member.level] : 2 };
    });

    participantsWithLevel.sort((a, b) => a.level - b.level);

    const groups = [
      { id: `cg-${uuidv4()}`, competitionId, name: '初级组', levelRange: '1-2' },
      { id: `cg-${uuidv4()}`, competitionId, name: '中级组', levelRange: '2-3' },
      { id: `cg-${uuidv4()}`, competitionId, name: '高级组', levelRange: '3-4' },
    ];

    const updatedParticipants = participantsWithLevel.map((p) => {
      let groupId = groups[0].id;
      if (p.level >= 3) groupId = groups[2].id;
      else if (p.level >= 2) groupId = groups[1].id;
      return { ...p, groupId };
    });

    const updated = {
      ...competition,
      groups,
      participants: updatedParticipants,
    };

    set((state) => ({
      competitions: state.competitions.map((c) => (c.id === competitionId ? updated : c)),
    }));

    get().addNotification('success', `自动分组完成，共${groups.length}个组别`);
    return updated;
  },
  generateCompetitionSchedule: (competitionId) => {
    const competition = get().competitions.find((c) => c.id === competitionId);
    if (!competition || competition.groups.length === 0) return null;

    const schedule = [];
    const arenas = ['盛装舞步场', '场地障碍场', '主训练场'];
    let timeSlot = 8;

    for (let round = 1; round <= 3; round++) {
      for (const group of competition.groups) {
        schedule.push({
          id: `cs-${uuidv4()}`,
          competitionId,
          groupId: group.id,
          roundNumber: round,
          startTime: `${competition.date} ${timeSlot.toString().padStart(2, '0')}:00`,
          arena: arenas[round % arenas.length],
        });
        timeSlot += 2;
        if (timeSlot >= 12) timeSlot = 14;
      }
    }

    const updated = { ...competition, schedule };
    set((state) => ({
      competitions: state.competitions.map((c) => (c.id === competitionId ? updated : c)),
    }));

    get().addNotification('success', `赛程已生成，共${schedule.length}场比赛`);
    return updated;
  },
  updateCompetitionResult: (competitionId, scheduleId, participantId, score, penalties, timeUsed) => {
    const competition = get().competitions.find((c) => c.id === competitionId);
    if (!competition) return null;

    const updatedParticipants = competition.participants.map((p) => {
      if (p.id === participantId) {
        const totalScore = score - penalties * 0.5;
        return { ...p, totalScore: (p.totalScore || 0) + totalScore };
      }
      return p;
    });

    updatedParticipants.sort((a, b) => (b.totalScore || 0) - (a.totalScore || 0));
    const ranked = updatedParticipants.map((p, idx) => ({ ...p, finalRank: idx + 1 }));

    const updated = { ...competition, participants: ranked };
    set((state) => ({
      competitions: state.competitions.map((c) => (c.id === competitionId ? updated : c)),
    }));

    return updated;
  },

  refreshReports: () => {
    set({
      overviewStats: generateOverviewStats(),
      incomeReport: generateIncomeReport(),
      horseUtilization: generateHorseUtilization(),
      satisfactionReport: generateSatisfactionReport(),
    });
  },
}));
