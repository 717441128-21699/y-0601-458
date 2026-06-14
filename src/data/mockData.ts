import { v4 as uuidv4 } from 'uuid';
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
import { addDays, format, subDays, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const horseAvatars = [
  'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1534773728080-33d31da27ae5?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1565992441121-4367c2967103?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1606174574657-49d5b096d97a?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?w=300&h=300&fit=crop',
];

const coachAvatars = [
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
];

const memberAvatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=300&fit=crop',
];

const horseNames = ['飞驰', '金星', '月光', '风暴', '贵族', '优雅', '闪电', '王者'];
const horseBreeds = ['温血马', '纯血马', '阿拉伯马', '弗里斯兰马', '安达卢西亚马', '汉诺威马'];
const coachNames = ['李明远', '王思琪', '张浩然', '陈雨晴', '刘骏驰'];
const memberNames = ['周晓彤', '吴子轩', '郑雅文', '孙伟哲', '黄诗涵', '赵嘉铭', '林雨萱', '王浩然', '陈思远', '刘诗雯'];

export const mockHorses: Horse[] = [
  {
    id: 'h1',
    name: '飞驰',
    breed: '温血马',
    age: 8,
    gender: 'male',
    temperament: 'calm',
    skillLevel: 4,
    healthStatus: 'healthy',
    heartRate: 38,
    temperature: 37.8,
    weight: 520,
    lastCheckup: format(subDays(new Date(), 3), 'yyyy-MM-dd'),
    nextVaccination: format(addDays(new Date(), 27), 'yyyy-MM-dd'),
    avatar: horseAvatars[0],
    pedigree: '父系：冠军种公马"闪电"，母系：国际马联三星级赛驹"优雅女王"',
    notes: '适合初中级骑手，性格温顺稳定',
    createdAt: format(subDays(new Date(), 365), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'h2',
    name: '金星',
    breed: '纯血马',
    age: 6,
    gender: 'female',
    temperament: 'energetic',
    skillLevel: 5,
    healthStatus: 'healthy',
    heartRate: 42,
    temperature: 37.6,
    weight: 480,
    lastCheckup: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    nextVaccination: format(addDays(new Date(), 25), 'yyyy-MM-dd'),
    avatar: horseAvatars[1],
    pedigree: '父系：国际著名种公马"北方舞蹈家"后代',
    notes: '速度快，爆发力强，适合高级骑手',
    createdAt: format(subDays(new Date(), 300), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'h3',
    name: '月光',
    breed: '阿拉伯马',
    age: 10,
    gender: 'female',
    temperament: 'sensitive',
    skillLevel: 3,
    healthStatus: 'monitoring',
    heartRate: 45,
    temperature: 38.1,
    weight: 420,
    lastCheckup: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
    nextVaccination: format(addDays(new Date(), 14), 'yyyy-MM-dd'),
    avatar: horseAvatars[2],
    pedigree: '纯正埃及系阿拉伯马，血统高贵',
    notes: '近期右前腿轻微跛行，需密切观察',
    createdAt: format(subDays(new Date(), 400), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'h4',
    name: '风暴',
    breed: '弗里斯兰马',
    age: 12,
    gender: 'male',
    temperament: 'steady',
    skillLevel: 4,
    healthStatus: 'healthy',
    heartRate: 36,
    temperature: 37.5,
    weight: 600,
    lastCheckup: format(subDays(new Date(), 7), 'yyyy-MM-dd'),
    nextVaccination: format(addDays(new Date(), 23), 'yyyy-MM-dd'),
    avatar: horseAvatars[3],
    pedigree: '荷兰皇家弗里斯兰马协会注册',
    notes: '盛装舞步专用马，动作优雅',
    createdAt: format(subDays(new Date(), 500), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'h5',
    name: '贵族',
    breed: '安达卢西亚马',
    age: 7,
    gender: 'male',
    temperament: 'calm',
    skillLevel: 4,
    healthStatus: 'injured',
    heartRate: 40,
    temperature: 37.9,
    weight: 550,
    lastCheckup: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
    nextVaccination: format(addDays(new Date(), 28), 'yyyy-MM-dd'),
    avatar: horseAvatars[4],
    pedigree: '西班牙纯种安达卢西亚马，PRE血统',
    notes: '左后腿肌腱拉伤，需休养4周',
    createdAt: format(subDays(new Date(), 250), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'h6',
    name: '优雅',
    breed: '汉诺威马',
    age: 9,
    gender: 'female',
    temperament: 'steady',
    skillLevel: 5,
    healthStatus: 'healthy',
    heartRate: 39,
    temperature: 37.7,
    weight: 540,
    lastCheckup: format(subDays(new Date(), 4), 'yyyy-MM-dd'),
    nextVaccination: format(addDays(new Date(), 26), 'yyyy-MM-dd'),
    avatar: horseAvatars[5],
    pedigree: '德国汉诺威温血马，场地障碍赛冠军后代',
    notes: '全能型，适合盛装舞步和场地障碍',
    createdAt: format(subDays(new Date(), 380), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'h7',
    name: '闪电',
    breed: '纯血马',
    age: 5,
    gender: 'male',
    temperament: 'energetic',
    skillLevel: 3,
    healthStatus: 'sick',
    heartRate: 52,
    temperature: 39.2,
    weight: 460,
    lastCheckup: format(subDays(new Date(), 0), 'yyyy-MM-dd'),
    nextVaccination: format(addDays(new Date(), 30), 'yyyy-MM-dd'),
    avatar: horseAvatars[6],
    pedigree: '英国纯血马，速度赛马血统',
    notes: '发烧，疑似感冒，兽医已诊治',
    createdAt: format(subDays(new Date(), 200), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'h8',
    name: '王者',
    breed: '温血马',
    age: 11,
    gender: 'male',
    temperament: 'calm',
    skillLevel: 5,
    healthStatus: 'healthy',
    heartRate: 37,
    temperature: 37.6,
    weight: 560,
    lastCheckup: format(subDays(new Date(), 6), 'yyyy-MM-dd'),
    nextVaccination: format(addDays(new Date(), 24), 'yyyy-MM-dd'),
    avatar: horseAvatars[7],
    pedigree: '国际马联五星级大奖赛冠军马',
    notes: '明星教学马，适合专业骑手进阶训练',
    createdAt: format(subDays(new Date(), 600), 'yyyy-MM-dd HH:mm:ss'),
  },
];

export const mockCoaches: Coach[] = [
  {
    id: 'c1',
    name: '李明远',
    gender: 'male',
    level: 'master',
    specialties: ['盛装舞步', '场地障碍', '三项赛'],
    certification: ['国际马联三星级教练', '中国马术协会高级教练'],
    rating: 4.9,
    avatar: coachAvatars[0],
    phone: '13800138001',
    email: 'limingyuan@equestrian.com',
  },
  {
    id: 'c2',
    name: '王思琪',
    gender: 'female',
    level: 'senior',
    specialties: ['盛装舞步', '基础教学'],
    certification: ['中国马术协会中级教练', '马术心理辅导师'],
    rating: 4.8,
    avatar: coachAvatars[1],
    phone: '13800138002',
    email: 'wangsiqi@equestrian.com',
  },
  {
    id: 'c3',
    name: '张浩然',
    gender: 'male',
    level: 'senior',
    specialties: ['场地障碍', '越野赛'],
    certification: ['国际马联二星级教练', '青少年马术培训师'],
    rating: 4.7,
    avatar: coachAvatars[2],
    phone: '13800138003',
    email: 'zhanghaoran@equestrian.com',
  },
  {
    id: 'c4',
    name: '陈雨晴',
    gender: 'female',
    level: 'intermediate',
    specialties: ['基础教学', '青少年培训'],
    certification: ['中国马术协会初级教练', '马术俱乐部经理人'],
    rating: 4.6,
    avatar: coachAvatars[3],
    phone: '13800138004',
    email: 'chenyuqing@equestrian.com',
  },
  {
    id: 'c5',
    name: '刘骏驰',
    gender: 'male',
    level: 'assistant',
    specialties: ['马匹护理', '基础牵行'],
    certification: ['中国马术协会助理教练', '马匹营养师'],
    rating: 4.5,
    avatar: coachAvatars[4],
    phone: '13800138005',
    email: 'liujunchi@equestrian.com',
  },
];

export const mockMembers: Member[] = [
  {
    id: 'm1',
    name: '周晓彤',
    gender: 'female',
    phone: '13900139001',
    email: 'zhoutongtong@email.com',
    level: 'intermediate',
    balance: 5800,
    membershipType: 'yearly',
    membershipExpiry: format(addDays(new Date(), 200), 'yyyy-MM-dd'),
    totalClasses: 45,
    completedClasses: 42,
    avatar: memberAvatars[0],
    createdAt: format(subDays(new Date(), 180), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'm2',
    name: '吴子轩',
    gender: 'male',
    phone: '13900139002',
    email: 'wuzixuan@email.com',
    level: 'beginner',
    balance: 2300,
    membershipType: 'monthly',
    membershipExpiry: format(addDays(new Date(), 15), 'yyyy-MM-dd'),
    totalClasses: 12,
    completedClasses: 10,
    avatar: memberAvatars[1],
    createdAt: format(subDays(new Date(), 60), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'm3',
    name: '郑雅文',
    gender: 'female',
    phone: '13900139003',
    email: 'zhengyawen@email.com',
    level: 'advanced',
    balance: 12500,
    membershipType: 'yearly',
    membershipExpiry: format(addDays(new Date(), 300), 'yyyy-MM-dd'),
    totalClasses: 78,
    completedClasses: 75,
    avatar: memberAvatars[2],
    createdAt: format(subDays(new Date(), 300), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'm4',
    name: '孙伟哲',
    gender: 'male',
    phone: '13900139004',
    email: 'sunweizhe@email.com',
    level: 'professional',
    balance: 8900,
    membershipType: 'quarterly',
    membershipExpiry: format(addDays(new Date(), 45), 'yyyy-MM-dd'),
    totalClasses: 120,
    completedClasses: 118,
    avatar: memberAvatars[3],
    createdAt: format(subDays(new Date(), 400), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'm5',
    name: '黄诗涵',
    gender: 'female',
    phone: '13900139005',
    email: 'huangshihan@email.com',
    level: 'beginner',
    balance: -1500,
    membershipType: 'monthly',
    membershipExpiry: format(subDays(new Date(), 20), 'yyyy-MM-dd'),
    totalClasses: 8,
    completedClasses: 8,
    avatar: memberAvatars[4],
    createdAt: format(subDays(new Date(), 45), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'm6',
    name: '赵嘉铭',
    gender: 'male',
    phone: '13900139006',
    email: 'zhaojiaming@email.com',
    level: 'intermediate',
    balance: 4200,
    membershipType: 'quarterly',
    membershipExpiry: format(addDays(new Date(), 60), 'yyyy-MM-dd'),
    totalClasses: 35,
    completedClasses: 32,
    avatar: memberAvatars[5],
    createdAt: format(subDays(new Date(), 120), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'm7',
    name: '林雨萱',
    gender: 'female',
    phone: '13900139007',
    email: 'linyuxuan@email.com',
    level: 'intermediate',
    balance: 3600,
    membershipType: 'monthly',
    membershipExpiry: format(addDays(new Date(), 10), 'yyyy-MM-dd'),
    totalClasses: 28,
    completedClasses: 26,
    avatar: memberAvatars[6],
    createdAt: format(subDays(new Date(), 90), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'm8',
    name: '王浩然',
    gender: 'male',
    phone: '13900139008',
    email: 'wanghaoran@email.com',
    level: 'advanced',
    balance: 7800,
    membershipType: 'yearly',
    membershipExpiry: format(addDays(new Date(), 180), 'yyyy-MM-dd'),
    totalClasses: 65,
    completedClasses: 62,
    avatar: memberAvatars[7],
    createdAt: format(subDays(new Date(), 250), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'm9',
    name: '陈思远',
    gender: 'male',
    phone: '13900139009',
    email: 'chensiyuan@email.com',
    level: 'beginner',
    balance: -800,
    membershipType: 'monthly',
    membershipExpiry: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    totalClasses: 5,
    completedClasses: 5,
    avatar: memberAvatars[8],
    createdAt: format(subDays(new Date(), 30), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'm10',
    name: '刘诗雯',
    gender: 'female',
    phone: '13900139010',
    email: 'liushiwen@email.com',
    level: 'professional',
    balance: 15000,
    membershipType: 'yearly',
    membershipExpiry: format(addDays(new Date(), 350), 'yyyy-MM-dd'),
    totalClasses: 150,
    completedClasses: 148,
    avatar: memberAvatars[9],
    createdAt: format(subDays(new Date(), 500), 'yyyy-MM-dd HH:mm:ss'),
  },
];

const arenas = ['主训练场', '盛装舞步场', '场地障碍场', '室内训练场', '户外越野场'];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    memberId: 'm1',
    memberName: '周晓彤',
    horseId: 'h1',
    horseName: '飞驰',
    coachId: 'c2',
    coachName: '王思琪',
    courseType: 'basic',
    date: format(new Date(), 'yyyy-MM-dd'),
    startTime: '09:00',
    endTime: '10:00',
    duration: 60,
    status: 'confirmed',
    arena: '主训练场',
    fee: 580,
    notes: '第一次学习盛装舞步基础',
    healthCheckPassed: true,
    createdAt: format(subDays(new Date(), 3), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'b2',
    memberId: 'm3',
    memberName: '郑雅文',
    horseId: 'h4',
    horseName: '风暴',
    coachId: 'c1',
    coachName: '李明远',
    courseType: 'dressage',
    date: format(new Date(), 'yyyy-MM-dd'),
    startTime: '10:30',
    endTime: '11:30',
    duration: 60,
    status: 'confirmed',
    arena: '盛装舞步场',
    fee: 880,
    healthCheckPassed: true,
    createdAt: format(subDays(new Date(), 5), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'b3',
    memberId: 'm4',
    memberName: '孙伟哲',
    horseId: 'h6',
    horseName: '优雅',
    coachId: 'c3',
    coachName: '张浩然',
    courseType: 'jumping',
    date: format(new Date(), 'yyyy-MM-dd'),
    startTime: '14:00',
    endTime: '15:30',
    duration: 90,
    status: 'pending',
    arena: '场地障碍场',
    fee: 1280,
    notes: '备战下月比赛，加强障碍训练',
    healthCheckPassed: false,
    createdAt: format(subDays(new Date(), 2), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'b4',
    memberId: 'm2',
    memberName: '吴子轩',
    horseId: 'h1',
    horseName: '飞驰',
    coachId: 'c4',
    coachName: '陈雨晴',
    courseType: 'basic',
    date: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    startTime: '08:30',
    endTime: '09:30',
    duration: 60,
    status: 'confirmed',
    arena: '主训练场',
    fee: 480,
    healthCheckPassed: false,
    createdAt: format(subDays(new Date(), 1), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'b5',
    memberId: 'm6',
    memberName: '赵嘉铭',
    horseId: 'h8',
    horseName: '王者',
    coachId: 'c1',
    coachName: '李明远',
    courseType: 'crossCountry',
    date: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    startTime: '09:00',
    endTime: '11:00',
    duration: 120,
    status: 'confirmed',
    arena: '户外越野场',
    fee: 1580,
    healthCheckPassed: false,
    createdAt: format(subDays(new Date(), 4), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'b6',
    memberId: 'm7',
    memberName: '林雨萱',
    horseId: 'h2',
    horseName: '金星',
    coachId: 'c2',
    coachName: '王思琪',
    courseType: 'dressage',
    date: format(addDays(new Date(), 3), 'yyyy-MM-dd'),
    startTime: '15:00',
    endTime: '16:00',
    duration: 60,
    status: 'pending',
    arena: '盛装舞步场',
    fee: 780,
    healthCheckPassed: false,
    createdAt: format(subDays(new Date(), 1), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'b7',
    memberId: 'm8',
    memberName: '王浩然',
    horseId: 'h6',
    horseName: '优雅',
    coachId: 'c3',
    coachName: '张浩然',
    courseType: 'jumping',
    date: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
    startTime: '10:00',
    endTime: '11:30',
    duration: 90,
    status: 'completed',
    arena: '场地障碍场',
    fee: 1080,
    healthCheckPassed: true,
    createdAt: format(subDays(new Date(), 7), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'b8',
    memberId: 'm10',
    memberName: '刘诗雯',
    horseId: 'h8',
    horseName: '王者',
    coachId: 'c1',
    coachName: '李明远',
    courseType: 'dressage',
    date: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
    startTime: '14:00',
    endTime: '16:00',
    duration: 120,
    status: 'completed',
    arena: '盛装舞步场',
    fee: 1880,
    healthCheckPassed: true,
    createdAt: format(subDays(new Date(), 10), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'b9',
    memberId: 'm3',
    memberName: '郑雅文',
    horseId: 'h3',
    horseName: '月光',
    coachId: 'c5',
    coachName: '刘骏驰',
    courseType: 'basic',
    date: format(addDays(new Date(), 5), 'yyyy-MM-dd'),
    startTime: '08:00',
    endTime: '09:00',
    duration: 60,
    status: 'cancelled',
    arena: '主训练场',
    fee: 480,
    notes: '马匹健康原因取消',
    healthCheckPassed: false,
    createdAt: format(subDays(new Date(), 6), 'yyyy-MM-dd HH:mm:ss'),
  },
];

export const mockEquipment: Equipment[] = [
  {
    id: 'e1',
    name: '综合鞍',
    category: 'saddle',
    brand: 'Prestige',
    model: 'Dressage Master',
    size: '17.5寸',
    quantity: 12,
    minStock: 5,
    unit: '个',
    location: '装备室A区',
    purchaseDate: format(subDays(new Date(), 180), 'yyyy-MM-dd'),
    lastMaintenance: format(subDays(new Date(), 30), 'yyyy-MM-dd'),
    status: 'available',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
  },
  {
    id: 'e2',
    name: '场地障碍鞍',
    category: 'saddle',
    brand: 'Antares',
    model: 'Jumping Pro',
    size: '17寸',
    quantity: 8,
    minStock: 4,
    unit: '个',
    location: '装备室A区',
    purchaseDate: format(subDays(new Date(), 150), 'yyyy-MM-dd'),
    lastMaintenance: format(subDays(new Date(), 25), 'yyyy-MM-dd'),
    status: 'available',
    image: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=200&fit=crop',
  },
  {
    id: 'e3',
    name: '水勒缰',
    category: 'bridle',
    brand: 'Schockemöhle',
    model: 'Anatomic',
    size: '全尺寸',
    quantity: 3,
    minStock: 5,
    unit: '套',
    location: '装备室B区',
    purchaseDate: format(subDays(new Date(), 90), 'yyyy-MM-dd'),
    lastMaintenance: format(subDays(new Date(), 15), 'yyyy-MM-dd'),
    status: 'lowStock',
    image: 'https://images.unsplash.com/photo-1606174574657-49d5b096d97a?w=300&h=200&fit=crop',
  },
  {
    id: 'e4',
    name: '防打腿护具',
    category: 'protector',
    brand: 'Veredus',
    model: 'Carbon Gel',
    size: 'M号',
    quantity: 15,
    minStock: 8,
    unit: '副',
    location: '装备室C区',
    purchaseDate: format(subDays(new Date(), 60), 'yyyy-MM-dd'),
    lastMaintenance: format(subDays(new Date(), 10), 'yyyy-MM-dd'),
    status: 'available',
    image: 'https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?w=300&h=200&fit=crop',
  },
  {
    id: 'e5',
    name: '马笼头',
    category: 'bridle',
    brand: 'Kincade',
    model: 'Leather',
    size: '全尺寸',
    quantity: 0,
    minStock: 6,
    unit: '个',
    location: '装备室B区',
    purchaseDate: format(subDays(new Date(), 120), 'yyyy-MM-dd'),
    lastMaintenance: format(subDays(new Date(), 45), 'yyyy-MM-dd'),
    status: 'outOfStock',
    image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=300&h=200&fit=crop',
  },
  {
    id: 'e6',
    name: '马刷套装',
    category: 'grooming',
    brand: 'Haas',
    model: 'Professional Set',
    size: '标准',
    quantity: 10,
    minStock: 5,
    unit: '套',
    location: '装备室D区',
    purchaseDate: format(subDays(new Date(), 45), 'yyyy-MM-dd'),
    lastMaintenance: format(subDays(new Date(), 7), 'yyyy-MM-dd'),
    status: 'available',
    image: 'https://images.unsplash.com/photo-1534773728080-33d31da27ae5?w=300&h=200&fit=crop',
  },
  {
    id: 'e7',
    name: '马术头盔',
    category: 'protector',
    brand: 'Charles Owen',
    model: 'YR8',
    size: '55cm',
    quantity: 20,
    minStock: 10,
    unit: '顶',
    location: '装备室E区',
    purchaseDate: format(subDays(new Date(), 100), 'yyyy-MM-dd'),
    lastMaintenance: format(subDays(new Date(), 20), 'yyyy-MM-dd'),
    status: 'available',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=300&h=200&fit=crop',
  },
  {
    id: 'e8',
    name: '马鞍垫',
    category: 'other',
    brand: 'Eskadron',
    model: 'Cotton',
    size: '标准',
    quantity: 25,
    minStock: 15,
    unit: '个',
    location: '装备室A区',
    purchaseDate: format(subDays(new Date(), 30), 'yyyy-MM-dd'),
    lastMaintenance: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    status: 'available',
    image: 'https://images.unsplash.com/photo-1565992441121-4367c2967103?w=300&h=200&fit=crop',
  },
];

export const mockBills: Bill[] = [
  {
    id: 'bill1',
    memberId: 'm5',
    memberName: '黄诗涵',
    type: 'classFee',
    amount: 1500,
    dueDate: format(subDays(new Date(), 20), 'yyyy-MM-dd'),
    status: 'overdue',
    lateFee: 75,
    items: [
      { id: 'bi1', billId: 'bill1', description: '6月课程费（5课时）', quantity: 5, unitPrice: 300 },
    ],
    notes: '已欠费20天，请尽快缴费',
    createdAt: format(subDays(new Date(), 35), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'bill2',
    memberId: 'm9',
    memberName: '陈思远',
    type: 'classFee',
    amount: 800,
    dueDate: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    status: 'overdue',
    lateFee: 24,
    items: [
      { id: 'bi2', billId: 'bill2', description: '6月课程费（2课时）', quantity: 2, unitPrice: 400 },
    ],
    notes: '已欠费5天',
    createdAt: format(subDays(new Date(), 20), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'bill3',
    memberId: 'm1',
    memberName: '周晓彤',
    type: 'membership',
    amount: 5000,
    dueDate: format(addDays(new Date(), 10), 'yyyy-MM-dd'),
    status: 'pending',
    lateFee: 0,
    items: [
      { id: 'bi3', billId: 'bill3', description: '年度会员费', quantity: 1, unitPrice: 5000 },
    ],
    createdAt: format(subDays(new Date(), 2), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'bill4',
    memberId: 'm3',
    memberName: '郑雅文',
    type: 'overtime',
    amount: 680,
    dueDate: format(addDays(new Date(), 15), 'yyyy-MM-dd'),
    status: 'pending',
    lateFee: 0,
    items: [
      { id: 'bi4', billId: 'bill4', description: '课程超时费用（30分钟）', quantity: 2, unitPrice: 180 },
      { id: 'bi5', billId: 'bill4', description: '装备租赁费', quantity: 1, unitPrice: 320 },
    ],
    createdAt: format(subDays(new Date(), 1), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'bill5',
    memberId: 'm4',
    memberName: '孙伟哲',
    type: 'classFee',
    amount: 2560,
    dueDate: format(subDays(new Date(), 10), 'yyyy-MM-dd'),
    paidDate: format(subDays(new Date(), 8), 'yyyy-MM-dd'),
    status: 'paid',
    lateFee: 0,
    items: [
      { id: 'bi6', billId: 'bill5', description: '场地障碍课程（4课时）', quantity: 4, unitPrice: 640 },
    ],
    createdAt: format(subDays(new Date(), 25), 'yyyy-MM-dd HH:mm:ss'),
  },
];

export const mockCompetitions: Competition[] = [
  {
    id: 'comp1',
    name: '2024夏季马术精英赛',
    type: 'jumping',
    level: 'intermediate',
    date: format(addDays(new Date(), 30), 'yyyy-MM-dd'),
    location: '俱乐部主赛场',
    maxParticipants: 40,
    status: 'upcoming',
    description: '年度夏季重要赛事，设场地障碍和盛装舞步两个项目',
    participants: [
      { id: 'cp1', competitionId: 'comp1', memberId: 'm3', memberName: '郑雅文', horseId: 'h4', horseName: '风暴', registrationDate: format(subDays(new Date(), 5), 'yyyy-MM-dd HH:mm:ss') },
      { id: 'cp2', competitionId: 'comp1', memberId: 'm4', memberName: '孙伟哲', horseId: 'h6', horseName: '优雅', registrationDate: format(subDays(new Date(), 4), 'yyyy-MM-dd HH:mm:ss') },
      { id: 'cp3', competitionId: 'comp1', memberId: 'm8', memberName: '王浩然', horseId: 'h8', horseName: '王者', registrationDate: format(subDays(new Date(), 3), 'yyyy-MM-dd HH:mm:ss') },
      { id: 'cp4', competitionId: 'comp1', memberId: 'm10', memberName: '刘诗雯', horseId: 'h2', horseName: '金星', registrationDate: format(subDays(new Date(), 2), 'yyyy-MM-dd HH:mm:ss') },
    ],
    groups: [],
    schedule: [],
    createdAt: format(subDays(new Date(), 20), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'comp2',
    name: '青少年马术邀请赛',
    type: 'dressage',
    level: 'beginner',
    date: format(addDays(new Date(), 15), 'yyyy-MM-dd'),
    location: '盛装舞步场',
    maxParticipants: 20,
    status: 'upcoming',
    description: '专为青少年骑手打造的交流赛事，重在参与和学习',
    participants: [
      { id: 'cp5', competitionId: 'comp2', memberId: 'm2', memberName: '吴子轩', horseId: 'h1', horseName: '飞驰', registrationDate: format(subDays(new Date(), 2), 'yyyy-MM-dd HH:mm:ss') },
      { id: 'cp6', competitionId: 'comp2', memberId: 'm6', memberName: '赵嘉铭', horseId: 'h4', horseName: '风暴', registrationDate: format(subDays(new Date(), 1), 'yyyy-MM-dd HH:mm:ss') },
    ],
    groups: [],
    schedule: [],
    createdAt: format(subDays(new Date(), 10), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'comp3',
    name: '春季马术锦标赛',
    type: 'eventing',
    level: 'advanced',
    date: format(subDays(new Date(), 45), 'yyyy-MM-dd'),
    location: '俱乐部主赛场',
    maxParticipants: 30,
    status: 'completed',
    description: '俱乐部年度重要赛事，包含盛装舞步、场地障碍和越野赛三个项目',
    participants: [
      { id: 'cp7', competitionId: 'comp3', memberId: 'm4', memberName: '孙伟哲', horseId: 'h6', horseName: '优雅', registrationDate: format(subDays(new Date(), 60), 'yyyy-MM-dd HH:mm:ss'), totalScore: 89.5, finalRank: 1 },
      { id: 'cp8', competitionId: 'comp3', memberId: 'm10', memberName: '刘诗雯', horseId: 'h8', horseName: '王者', registrationDate: format(subDays(new Date(), 58), 'yyyy-MM-dd HH:mm:ss'), totalScore: 87.2, finalRank: 2 },
      { id: 'cp9', competitionId: 'comp3', memberId: 'm3', memberName: '郑雅文', horseId: 'h4', horseName: '风暴', registrationDate: format(subDays(new Date(), 55), 'yyyy-MM-dd HH:mm:ss'), totalScore: 85.8, finalRank: 3 },
      { id: 'cp10', competitionId: 'comp3', memberId: 'm8', memberName: '王浩然', horseId: 'h2', horseName: '金星', registrationDate: format(subDays(new Date(), 52), 'yyyy-MM-dd HH:mm:ss'), totalScore: 82.1, finalRank: 4 },
    ],
    groups: [
      { id: 'cg1', competitionId: 'comp3', name: '精英组', levelRange: 'advanced' },
      { id: 'cg2', competitionId: 'comp3', name: '公开组', levelRange: 'intermediate-advanced' },
    ],
    schedule: [
      { id: 'cs1', competitionId: 'comp3', roundNumber: 1, startTime: format(subDays(new Date(), 45), 'yyyy-MM-dd') + ' 09:00', arena: '盛装舞步场' },
      { id: 'cs2', competitionId: 'comp3', roundNumber: 2, startTime: format(subDays(new Date(), 45), 'yyyy-MM-dd') + ' 14:00', arena: '场地障碍场' },
      { id: 'cs3', competitionId: 'comp3', roundNumber: 3, startTime: format(subDays(new Date(), 44), 'yyyy-MM-dd') + ' 08:00', arena: '户外越野场' },
    ],
    createdAt: format(subDays(new Date(), 90), 'yyyy-MM-dd HH:mm:ss'),
  },
];

export const mockHealthRecords: HealthRecord[] = [
  {
    id: 'hr1',
    horseId: 'h3',
    checkType: '定期检查',
    heartRate: 45,
    temperature: 38.1,
    weight: 420,
    lamenessDetected: true,
    lamenessSeverity: 2,
    diagnosis: '右前腿轻微肌腱炎',
    treatment: '冷疗+休息，每日两次',
    medication: '抗炎药膏',
    followUpDate: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
    notes: '建议减少运动量，避免剧烈活动',
    createdAt: format(subDays(new Date(), 1), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'hr2',
    horseId: 'h5',
    checkType: '受伤检查',
    heartRate: 40,
    temperature: 37.9,
    weight: 550,
    lamenessDetected: true,
    lamenessSeverity: 4,
    diagnosis: '左后腿肌腱拉伤',
    treatment: '固定包扎，严格休息',
    medication: '止痛药+消炎药',
    followUpDate: format(addDays(new Date(), 14), 'yyyy-MM-dd'),
    notes: '需休养4周，定期复查',
    createdAt: format(subDays(new Date(), 2), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'hr3',
    horseId: 'h7',
    checkType: '急诊',
    heartRate: 52,
    temperature: 39.2,
    weight: 460,
    lamenessDetected: false,
    diagnosis: '病毒性感冒',
    treatment: '输液治疗，隔离观察',
    medication: '抗病毒药物+退烧药',
    followUpDate: format(addDays(new Date(), 3), 'yyyy-MM-dd'),
    notes: '已隔离，马房消毒',
    createdAt: format(subDays(new Date(), 0), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'hr4',
    horseId: 'h1',
    checkType: '定期体检',
    heartRate: 38,
    temperature: 37.8,
    weight: 520,
    lamenessDetected: false,
    diagnosis: '健康状况良好',
    notes: '各项指标正常，建议维持现有饲养方案',
    createdAt: format(subDays(new Date(), 3), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'hr5',
    horseId: 'h8',
    checkType: '赛前检查',
    heartRate: 37,
    temperature: 37.6,
    weight: 560,
    lamenessDetected: false,
    diagnosis: '状态极佳，适合比赛',
    notes: '建议赛前适当调整训练强度',
    createdAt: format(subDays(new Date(), 6), 'yyyy-MM-dd HH:mm:ss'),
  },
];

export const mockInventoryLogs: InventoryLog[] = [
  {
    id: 'il1',
    equipmentId: 'e1',
    equipmentName: '综合鞍',
    type: 'consume',
    quantity: 1,
    memberId: 'm1',
    memberName: '周晓彤',
    notes: '课程使用',
    createdAt: format(subDays(new Date(), 1), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'il2',
    equipmentId: 'e4',
    equipmentName: '防打腿护具',
    type: 'consume',
    quantity: 2,
    coachId: 'c2',
    coachName: '王思琪',
    notes: '教学使用',
    createdAt: format(subDays(new Date(), 2), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'il3',
    equipmentId: 'e7',
    equipmentName: '马术头盔',
    type: 'consume',
    quantity: 3,
    memberId: 'm2',
    memberName: '吴子轩',
    notes: '新会员首次领用',
    createdAt: format(subDays(new Date(), 5), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'il4',
    equipmentId: 'e6',
    equipmentName: '马刷套装',
    type: 'restock',
    quantity: 10,
    supplierId: 's1',
    notes: '补货入库',
    createdAt: format(subDays(new Date(), 10), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'il5',
    equipmentId: 'e3',
    equipmentName: '水勒缰',
    type: 'maintenance',
    quantity: 2,
    notes: '送修保养',
    createdAt: format(subDays(new Date(), 15), 'yyyy-MM-dd HH:mm:ss'),
  },
];

export const mockPurchaseOrders: PurchaseOrder[] = [
  {
    id: 'po1',
    supplierId: 's1',
    supplierName: '马术装备国际有限公司',
    orderDate: format(subDays(new Date(), 3), 'yyyy-MM-dd'),
    expectedDate: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
    status: 'approved',
    totalAmount: 12500,
    items: [
      { id: 'poi1', orderId: 'po1', equipmentId: 'e3', equipmentName: '水勒缰', quantity: 10, unitPrice: 450 },
      { id: 'poi2', orderId: 'po1', equipmentId: 'e5', equipmentName: '马笼头', quantity: 15, unitPrice: 280 },
      { id: 'poi3', orderId: 'po1', equipmentId: 'e4', equipmentName: '防打腿护具', quantity: 5, unitPrice: 380 },
    ],
    notes: '库存不足紧急补货',
    createdAt: format(subDays(new Date(), 3), 'yyyy-MM-dd HH:mm:ss'),
  },
  {
    id: 'po2',
    supplierId: 's2',
    supplierName: '专业马术用品商行',
    orderDate: format(subDays(new Date(), 10), 'yyyy-MM-dd'),
    expectedDate: format(subDays(new Date(), 3), 'yyyy-MM-dd'),
    status: 'received',
    totalAmount: 8800,
    items: [
      { id: 'poi4', orderId: 'po2', equipmentId: 'e1', equipmentName: '综合鞍', quantity: 5, unitPrice: 1200 },
      { id: 'poi5', orderId: 'po2', equipmentId: 'e8', equipmentName: '马鞍垫', quantity: 10, unitPrice: 280 },
    ],
    notes: '常规补货',
    createdAt: format(subDays(new Date(), 10), 'yyyy-MM-dd HH:mm:ss'),
  },
];

export const generateScheduleItems = (): ScheduleItem[] => {
  const items: ScheduleItem[] = [];
  const days = eachDayOfInterval({ start: startOfMonth(new Date()), end: endOfMonth(new Date()) });
  const timeSlots = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

  mockCoaches.forEach((coach) => {
    days.forEach((day, dayIndex) => {
      if (dayIndex % 7 === 6) return;
      const slotsToday = Math.floor(Math.random() * 4) + 2;
      const usedSlots = new Set<number>();

      for (let i = 0; i < slotsToday; i++) {
        let slotIndex: number;
        do {
          slotIndex = Math.floor(Math.random() * timeSlots.length);
        } while (usedSlots.has(slotIndex));
        usedSlots.add(slotIndex);

        const startTime = timeSlots[slotIndex];
        const endHour = parseInt(startTime.split(':')[0]) + 1;
        const endTime = `${endHour.toString().padStart(2, '0')}:00`;
        const types: ScheduleItem['type'][] = ['class', 'training', 'class', 'class', 'training', 'event'];

        items.push({
          id: `sch-${coach.id}-${format(day, 'yyyyMMdd')}-${slotIndex}`,
          coachId: coach.id,
          date: format(day, 'yyyy-MM-dd'),
          startTime,
          endTime,
          type: types[Math.floor(Math.random() * types.length)],
          isAvailable: Math.random() > 0.3,
        });
      }
    });
  });

  return items;
};

export const mockStableAreas: StableArea[] = [
  { id: 'sa1', name: '马厩A1', type: 'stall', x: 50, y: 80, width: 100, height: 80, capacity: 1, currentOccupancy: 1, status: 'occupied', utilizationRate: 85 },
  { id: 'sa2', name: '马厩A2', type: 'stall', x: 170, y: 80, width: 100, height: 80, capacity: 1, currentOccupancy: 1, status: 'occupied', utilizationRate: 90 },
  { id: 'sa3', name: '马厩A3', type: 'stall', x: 290, y: 80, width: 100, height: 80, capacity: 1, currentOccupancy: 1, status: 'occupied', utilizationRate: 75 },
  { id: 'sa4', name: '马厩A4', type: 'stall', x: 410, y: 80, width: 100, height: 80, capacity: 1, currentOccupancy: 0, status: 'available', utilizationRate: 45 },
  { id: 'sa5', name: '马厩B1', type: 'stall', x: 50, y: 200, width: 100, height: 80, capacity: 1, currentOccupancy: 1, status: 'occupied', utilizationRate: 88 },
  { id: 'sa6', name: '马厩B2', type: 'stall', x: 170, y: 200, width: 100, height: 80, capacity: 1, currentOccupancy: 1, status: 'occupied', utilizationRate: 92 },
  { id: 'sa7', name: '马厩B3', type: 'stall', x: 290, y: 200, width: 100, height: 80, capacity: 1, currentOccupancy: 0, status: 'maintenance', utilizationRate: 30 },
  { id: 'sa8', name: '马厩B4', type: 'stall', x: 410, y: 200, width: 100, height: 80, capacity: 1, currentOccupancy: 1, status: 'occupied', utilizationRate: 80 },
  { id: 'sa9', name: '主训练场', type: 'arena', x: 550, y: 80, width: 350, height: 200, capacity: 8, currentOccupancy: 6, status: 'occupied', utilizationRate: 78 },
  { id: 'sa10', name: '盛装舞步场', type: 'training', x: 50, y: 320, width: 250, height: 150, capacity: 4, currentOccupancy: 3, status: 'occupied', utilizationRate: 85 },
  { id: 'sa11', name: '场地障碍场', type: 'training', x: 330, y: 320, width: 250, height: 150, capacity: 6, currentOccupancy: 2, status: 'available', utilizationRate: 65 },
  { id: 'sa12', name: '装备室', type: 'storage', x: 610, y: 320, width: 290, height: 100, capacity: 20, currentOccupancy: 15, status: 'available', utilizationRate: 55 },
  { id: 'sa13', name: '梳洗区', type: 'grooming', x: 50, y: 500, width: 200, height: 80, capacity: 4, currentOccupancy: 2, status: 'available', utilizationRate: 70 },
  { id: 'sa14', name: '室内训练场', type: 'arena', x: 280, y: 500, width: 300, height: 120, capacity: 10, currentOccupancy: 8, status: 'occupied', utilizationRate: 95 },
  { id: 'sa15', name: '兽医室', type: 'other', x: 610, y: 450, width: 200, height: 100, capacity: 2, currentOccupancy: 1, status: 'occupied', utilizationRate: 60 },
];

export const generateOverviewStats = (): OverviewStats => ({
  todayClasses: mockBookings.filter((b) => b.date === format(new Date(), 'yyyy-MM-dd')).length,
  totalHorses: mockHorses.length,
  activeMembers: mockMembers.filter((m) => m.balance >= 0).length,
  pendingAlerts: mockHorses.filter((h) => h.healthStatus !== 'healthy').length + mockEquipment.filter((e) => e.status === 'lowStock' || e.status === 'outOfStock').length,
  monthlyRevenue: 125680,
  revenueChange: 12.5,
  horseUtilization: 78.5,
  memberSatisfaction: 4.8,
});

export const generateIncomeReport = (): IncomeReportItem[] => {
  const result: IncomeReportItem[] = [];
  const today = new Date();
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
    result.push({
      period: months[date.getMonth()],
      classFee: Math.floor(Math.random() * 40000) + 60000,
      membership: Math.floor(Math.random() * 20000) + 30000,
      equipment: Math.floor(Math.random() * 10000) + 10000,
      other: Math.floor(Math.random() * 5000) + 2000,
      total: 0,
    });
    result[result.length - 1].total = result[result.length - 1].classFee + result[result.length - 1].membership + result[result.length - 1].equipment + result[result.length - 1].other;
  }

  return result;
};

export const generateHorseUtilization = (): HorseUtilization[] => {
  return mockHorses.map((horse) => ({
    horseId: horse.id,
    horseName: horse.name,
    totalHours: 160,
    utilizedHours: Math.floor(Math.random() * 80) + 80,
    utilizationRate: Math.random() * 30 + 60,
  }));
};

export const generateSatisfactionReport = (): SatisfactionReport => ({
  averageScore: 4.8,
  totalReviews: 256,
  byCoach: mockCoaches.map((coach) => ({
    coachId: coach.id,
    coachName: coach.name,
    score: Math.random() * 0.5 + 4.5,
    reviews: Math.floor(Math.random() * 50) + 20,
  })),
  byCourseType: [
    { type: 'basic', score: 4.7, reviews: 85 },
    { type: 'dressage', score: 4.9, reviews: 62 },
    { type: 'jumping', score: 4.8, reviews: 58 },
    { type: 'crossCountry', score: 4.6, reviews: 51 },
  ],
});

export const performHealthCheck = (horseId: string): HealthCheckResult => {
  const horse = mockHorses.find((h) => h.id === horseId);
  if (!horse) throw new Error('马匹不存在');

  const heartRate = Math.floor(Math.random() * 20) + 35;
  const temperature = +(Math.random() * 2 + 37).toFixed(1);
  const lamenessDetected = Math.random() > 0.8;
  const warnings: string[] = [];

  if (heartRate > 48) warnings.push('心率偏高');
  if (temperature > 38.5) warnings.push('体温偏高');
  if (lamenessDetected) warnings.push('检测到跛行');

  return {
    horseId,
    heartRate,
    temperature,
    lamenessDetected,
    lamenessSeverity: lamenessDetected ? Math.floor(Math.random() * 4) + 1 : 0,
    passed: warnings.length === 0,
    warnings,
    checkedAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
  };
};

export const matchHorseForMember = (memberId: string, courseType: string): MatchResult[] => {
  const member = mockMembers.find((m) => m.id === memberId);
  if (!member) throw new Error('会员不存在');

  const levelMap = { beginner: 1, intermediate: 2, advanced: 3, professional: 4 };
  const memberLevel = levelMap[member.level];

  const results: MatchResult[] = mockHorses
    .filter((h) => h.healthStatus === 'healthy')
    .map((horse) => {
      let score = 0;
      const reasons: string[] = [];

      const levelDiff = Math.abs(horse.skillLevel - memberLevel);
      if (levelDiff <= 1) {
        score += 40;
        reasons.push('技能等级匹配');
      } else if (levelDiff <= 2) {
        score += 20;
        reasons.push('技能等级基本匹配');
      }

      const temperamentMap: Record<string, string[]> = {
        calm: ['beginner', 'intermediate'],
        steady: ['beginner', 'intermediate', 'advanced'],
        energetic: ['advanced', 'professional'],
        sensitive: ['intermediate', 'advanced', 'professional'],
      };
      if (temperamentMap[horse.temperament]?.includes(member.level)) {
        score += 30;
        reasons.push('性格与骑手适配');
      }

      const ageScore = horse.age >= 6 && horse.age <= 12 ? 20 : horse.age >= 4 && horse.age <= 15 ? 10 : 0;
      if (ageScore > 0) {
        score += ageScore;
        reasons.push('年龄适合教学');
      }

      const courseTypeMatch: Record<string, string[]> = {
        basic: ['calm', 'steady'],
        dressage: ['steady', 'calm', 'sensitive'],
        jumping: ['energetic', 'steady'],
        crossCountry: ['energetic', 'steady'],
      };
      if (courseTypeMatch[courseType]?.includes(horse.temperament)) {
        score += 10;
        reasons.push('适合课程类型');
      }

      return {
        horseId: horse.id,
        horseName: horse.name,
        matchScore: score,
        reasons,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);

  return results;
};

export const generateAlternatives = (memberId: string, courseType: string, preferredDate: string): AlternativeOption[] => {
  const alternatives: AlternativeOption[] = [];
  const timeSlots = ['08:00', '09:00', '10:00', '14:00', '15:00', '16:00'];
  const availableHorses = mockHorses.filter((h) => h.healthStatus === 'healthy');
  const availableCoaches = mockCoaches.filter((c) => c.level !== 'assistant' || courseType === 'basic');

  for (let i = 0; i < 3; i++) {
    const dateOffset = Math.floor(i / 2);
    const slotIndex = i % timeSlots.length;
    const horse = availableHorses[i % availableHorses.length];
    const coach = availableCoaches[i % availableCoaches.length];
    const startTime = timeSlots[slotIndex];
    const endHour = parseInt(startTime.split(':')[0]) + 1;
    const endTime = `${endHour.toString().padStart(2, '0')}:00`;
    const feeMap: Record<string, number> = { basic: 480, dressage: 680, jumping: 880, crossCountry: 1280 };

    alternatives.push({
      id: `alt-${uuidv4()}`,
      date: format(addDays(new Date(preferredDate), dateOffset + 1), 'yyyy-MM-dd'),
      startTime,
      endTime,
      coachId: coach.id,
      coachName: coach.name,
      horseId: horse.id,
      horseName: horse.name,
      arena: arenas[i % arenas.length],
      fee: feeMap[courseType] || 480,
    });
  }

  return alternatives;
};
