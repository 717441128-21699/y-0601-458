export type HorseTemperament = 'calm' | 'energetic' | 'sensitive' | 'steady';
export type HorseHealthStatus = 'healthy' | 'monitoring' | 'sick' | 'injured';
export type CoachLevel = 'assistant' | 'intermediate' | 'senior' | 'master';
export type MemberLevel = 'beginner' | 'intermediate' | 'advanced' | 'professional';
export type CourseType = 'basic' | 'dressage' | 'jumping' | 'crossCountry';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'locked';
export type EquipmentCategory = 'saddle' | 'bridle' | 'protector' | 'grooming' | 'other';
export type EquipmentStatus = 'available' | 'lowStock' | 'outOfStock' | 'maintenance';
export type BillType = 'classFee' | 'membership' | 'overtime' | 'equipment' | 'other';
export type BillStatus = 'pending' | 'paid' | 'overdue' | 'writtenOff';
export type CompetitionType = 'dressage' | 'jumping' | 'eventing' | 'endurance';
export type CompetitionStatus = 'upcoming' | 'ongoing' | 'completed';
export type MembershipType = 'monthly' | 'quarterly' | 'yearly';

export interface Horse {
  id: string;
  name: string;
  breed: string;
  age: number;
  gender: 'male' | 'female';
  temperament: HorseTemperament;
  skillLevel: 1 | 2 | 3 | 4 | 5;
  healthStatus: HorseHealthStatus;
  heartRate: number;
  temperature: number;
  weight: number;
  lastCheckup: string;
  nextVaccination: string;
  avatar: string;
  pedigree: string;
  notes: string;
  createdAt: string;
}

export interface HealthRecord {
  id: string;
  horseId: string;
  checkType: string;
  heartRate: number;
  temperature: number;
  weight: number;
  lamenessDetected: boolean;
  lamenessSeverity?: number;
  vetId?: string;
  diagnosis?: string;
  treatment?: string;
  medication?: string;
  followUpDate?: string;
  notes?: string;
  createdAt: string;
}

export interface Coach {
  id: string;
  name: string;
  gender: 'male' | 'female';
  level: CoachLevel;
  specialties: string[];
  certification: string[];
  rating: number;
  avatar: string;
  phone: string;
  email: string;
}

export interface ScheduleItem {
  id: string;
  coachId: string;
  date: string;
  startTime: string;
  endTime: string;
  type: 'class' | 'training' | 'rest' | 'event';
  isAvailable: boolean;
  bookingId?: string;
  notes?: string;
}

export interface Member {
  id: string;
  name: string;
  gender: 'male' | 'female';
  phone: string;
  email: string;
  level: MemberLevel;
  balance: number;
  membershipType: MembershipType;
  membershipExpiry: string;
  totalClasses: number;
  completedClasses: number;
  avatar: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  memberId: string;
  memberName?: string;
  horseId: string;
  horseName?: string;
  coachId: string;
  coachName?: string;
  courseType: CourseType;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  status: BookingStatus;
  arena: string;
  fee: number;
  notes?: string;
  healthCheckPassed: boolean;
  createdAt: string;
}

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  brand: string;
  model: string;
  size: string;
  quantity: number;
  minStock: number;
  unit: string;
  location: string;
  purchaseDate: string;
  lastMaintenance: string;
  status: EquipmentStatus;
  image: string;
}

export interface InventoryLog {
  id: string;
  equipmentId: string;
  equipmentName?: string;
  type: 'consume' | 'restock' | 'return' | 'maintenance' | 'discard';
  quantity: number;
  memberId?: string;
  memberName?: string;
  coachId?: string;
  coachName?: string;
  supplierId?: string;
  notes?: string;
  createdAt: string;
}

export interface PurchaseOrder {
  id: string;
  supplierId?: string;
  supplierName?: string;
  orderDate: string;
  expectedDate?: string;
  status: 'pending' | 'approved' | 'shipped' | 'received' | 'cancelled';
  totalAmount: number;
  items: PurchaseOrderItem[];
  notes?: string;
  createdAt: string;
}

export interface PurchaseOrderItem {
  id: string;
  orderId: string;
  equipmentId: string;
  equipmentName?: string;
  quantity: number;
  unitPrice: number;
}

export interface Bill {
  id: string;
  memberId: string;
  memberName?: string;
  type: BillType;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: BillStatus;
  lateFee: number;
  items: BillItem[];
  notes?: string;
  createdAt: string;
}

export interface BillItem {
  id: string;
  billId: string;
  description: string;
  quantity: number;
  unitPrice: number;
  bookingId?: string;
}

export interface Competition {
  id: string;
  name: string;
  type: CompetitionType;
  level: MemberLevel;
  date: string;
  location: string;
  maxParticipants: number;
  status: CompetitionStatus;
  description: string;
  participants: CompetitionParticipant[];
  groups: CompetitionGroup[];
  schedule: CompetitionScheduleItem[];
  createdAt: string;
}

export interface CompetitionGroup {
  id: string;
  competitionId: string;
  name: string;
  levelRange: string;
}

export interface CompetitionParticipant {
  id: string;
  competitionId: string;
  groupId?: string;
  memberId: string;
  memberName?: string;
  horseId: string;
  horseName?: string;
  registrationDate: string;
  totalScore?: number;
  finalRank?: number;
}

export interface CompetitionScheduleItem {
  id: string;
  competitionId: string;
  groupId?: string;
  roundNumber: number;
  startTime: string;
  arena: string;
}

export interface CompetitionResult {
  id: string;
  scheduleId: string;
  participantId: string;
  score: number;
  penalties: number;
  timeUsed: number;
  rank: number;
  notes?: string;
}

export interface StableArea {
  id: string;
  name: string;
  type: 'stall' | 'arena' | 'training' | 'grooming' | 'storage';
  x: number;
  y: number;
  width: number;
  height: number;
  capacity: number;
  currentOccupancy: number;
  status: 'available' | 'occupied' | 'maintenance';
  utilizationRate: number;
}

export interface HeatmapData {
  areaId: string;
  areaName: string;
  utilizationRate: number;
  hour: number;
  date: string;
}

export interface MatchResult {
  horseId: string;
  horseName: string;
  matchScore: number;
  reasons: string[];
}

export interface ScheduleConflict {
  type: 'coach' | 'horse' | 'arena';
  id: string;
  name: string;
  conflictingBookingId?: string;
}

export interface AutoScheduleResult {
  success: boolean;
  booking?: Booking;
  alternatives?: AlternativeOption[];
  conflicts?: ScheduleConflict[];
}

export interface AlternativeOption {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  coachId: string;
  coachName: string;
  horseId: string;
  horseName: string;
  arena: string;
  fee: number;
}

export interface OverviewStats {
  todayClasses: number;
  totalHorses: number;
  activeMembers: number;
  pendingAlerts: number;
  monthlyRevenue: number;
  revenueChange: number;
  horseUtilization: number;
  memberSatisfaction: number;
}

export interface IncomeReportItem {
  period: string;
  classFee: number;
  membership: number;
  equipment: number;
  other: number;
  total: number;
}

export interface HorseUtilization {
  horseId: string;
  horseName: string;
  totalHours: number;
  utilizedHours: number;
  utilizationRate: number;
}

export interface SatisfactionReport {
  averageScore: number;
  totalReviews: number;
  byCoach: { coachId: string; coachName: string; score: number; reviews: number }[];
  byCourseType: { type: CourseType; score: number; reviews: number }[];
}

export interface HealthCheckResult {
  horseId: string;
  heartRate: number;
  temperature: number;
  lamenessDetected: boolean;
  lamenessSeverity: number;
  passed: boolean;
  warnings: string[];
  checkedAt: string;
}
