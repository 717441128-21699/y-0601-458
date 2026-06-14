## 1. 架构设计

系统采用前后端分离架构，前端基于React构建单页应用，后端使用Express提供RESTful API服务，数据存储采用SQLite轻量级数据库。整体架构层次清晰，各模块职责分明，便于维护和扩展。

```mermaid
graph TD
    subgraph "前端层"
        A["React SPA"] --> B["状态管理 (Zustand)"]
        A --> C["路由管理 (React Router)"]
        A --> D["UI组件库 (Tailwind CSS)"]
        A --> E["图表可视化 (Recharts)"]
        A --> F["PDF生成 (jsPDF)"]
    end

    subgraph "接口层"
        G["RESTful API"] --> H["认证中间件"]
        G --> I["权限校验"]
    end

    subgraph "后端服务层"
        J["Express 服务"] --> K["业务逻辑层"]
        K --> L["智能匹配引擎"]
        K --> M["排程算法模块"]
        K --> N["计费计算引擎"]
        K --> O["健康监测服务"]
        K --> P["库存预警服务"]
    end

    subgraph "数据层"
        Q["SQLite 数据库"] --> R["业务数据表"]
        S["本地Mock数据"] --> T["初始化数据脚本"]
    end

    subgraph "外部服务"
        U["通知服务"] --> V["短信/邮件"]
        W["文件导出"] --> X["PDF报告"]
    end
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript@5
- **构建工具**：Vite@5
- **状态管理**：Zustand@4
- **路由管理**：React Router DOM@6
- **样式方案**：Tailwind CSS@3
- **图表组件**：Recharts@2
- **图标库**：Lucide React@0.344
- **PDF生成**：jsPDF@2 + html2canvas@1
- **日期处理**：date-fns@3
- **后端框架**：Express@4
- **数据库**：SQLite3 + better-sqlite3
- **HTTP客户端**：Axios@1
- **数据校验**：Zod@3

## 3. 路由定义

| 路由路径 | 页面名称 | 功能说明 |
|----------|----------|----------|
| /dashboard | 总览仪表盘 | 系统关键指标概览、实时预警、快捷操作 |
| /horses | 马匹健康档案 | 马匹列表、健康监测、诊疗记录、智能匹配 |
| /horses/:id | 马匹详情 | 单匹马匹的完整健康档案和历史记录 |
| /coaches | 教练排班管理 | 教练列表、排班日历、资质管理 |
| /bookings | 课程预约系统 | 预约列表、智能排程、课程管理 |
| /inventory | 马具装备库存 | 库存总览、出入库管理、采购订单 |
| /members | 会员计费管理 | 会员列表、账户管理、账单催缴 |
| /competitions | 赛事管理系统 | 赛事列表、分组管理、赛程排名 |
| /reports | 统计报表中心 | 多维统计、图表展示、PDF导出 |
| /stable-map | 马房热力图 | 马房平面图、实时热力分布 |
| /settings | 系统设置 | 基础配置、用户管理、数据备份 |
| /login | 登录页面 | 用户认证登录 |

## 4. API 定义

### 4.1 类型定义

```typescript
// 马匹实体
interface Horse {
  id: string;
  name: string;
  breed: string;
  age: number;
  gender: 'male' | 'female';
  temperament: 'calm' | 'energetic' | 'sensitive' | 'steady';
  skillLevel: 1 | 2 | 3 | 4 | 5;
  healthStatus: 'healthy' | 'monitoring' | 'sick' | 'injured';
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

// 教练实体
interface Coach {
  id: string;
  name: string;
  gender: 'male' | 'female';
  level: 'assistant' | 'intermediate' | 'senior' | 'master';
  specialties: string[];
  certification: string[];
  rating: number;
  avatar: string;
  phone: string;
  email: string;
  schedule: ScheduleItem[];
}

// 会员实体
interface Member {
  id: string;
  name: string;
  gender: 'male' | 'female';
  phone: string;
  email: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'professional';
  balance: number;
  membershipType: 'monthly' | 'quarterly' | 'yearly';
  membershipExpiry: string;
  totalClasses: number;
  completedClasses: number;
  avatar: string;
  createdAt: string;
}

// 课程预约实体
interface Booking {
  id: string;
  memberId: string;
  horseId: string;
  coachId: string;
  courseType: 'basic' | 'dressage' | 'jumping' | 'crossCountry';
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'locked';
  arena: string;
  fee: number;
  notes: string;
  healthCheckPassed: boolean;
  createdAt: string;
}

// 装备库存实体
interface Equipment {
  id: string;
  name: string;
  category: 'saddle' | 'bridle' | 'protector' | 'grooming' | 'other';
  brand: string;
  model: string;
  size: string;
  quantity: number;
  minStock: number;
  unit: string;
  location: string;
  purchaseDate: string;
  lastMaintenance: string;
  status: 'available' | 'lowStock' | 'outOfStock' | 'maintenance';
  image: string;
}

// 赛事实体
interface Competition {
  id: string;
  name: string;
  type: 'dressage' | 'jumping' | 'eventing' | 'endurance';
  level: 'beginner' | 'intermediate' | 'advanced';
  date: string;
  location: string;
  maxParticipants: number;
  participants: CompetitionParticipant[];
  groups: CompetitionGroup[];
  schedule: CompetitionScheduleItem[];
  status: 'upcoming' | 'ongoing' | 'completed';
  createdAt: string;
}

// 账单实体
interface Bill {
  id: string;
  memberId: string;
  type: 'classFee' | 'membership' | 'overtime' | 'equipment' | 'other';
  amount: number;
  dueDate: string;
  paidDate: string | null;
  status: 'pending' | 'paid' | 'overdue' | 'writtenOff';
  items: BillItem[];
  createdAt: string;
}
```

### 4.2 接口列表

| 方法 | 路径 | 说明 | 请求参数 | 返回数据 |
|------|------|------|----------|----------|
| GET | /api/horses | 获取马匹列表 | page, pageSize, healthStatus, search | Horse[] |
| POST | /api/horses | 创建马匹档案 | Horse | Horse |
| GET | /api/horses/:id | 获取马匹详情 | id | Horse |
| PUT | /api/horses/:id | 更新马匹信息 | id, Horse | Horse |
| GET | /api/horses/:id/health | 获取健康记录 | id, startDate, endDate | HealthRecord[] |
| POST | /api/horses/:id/health-check | 执行健康检查 | id | HealthCheckResult |
| GET | /api/horses/match | 智能匹配马匹 | memberId, courseType, date | HorseMatchResult[] |
| GET | /api/coaches | 获取教练列表 | page, pageSize, level | Coach[] |
| GET | /api/coaches/:id/schedule | 获取教练排班 | id, month, year | ScheduleItem[] |
| PUT | /api/coaches/:id/schedule | 更新排班 | id, ScheduleItem[] | ScheduleItem[] |
| GET | /api/bookings | 获取预约列表 | page, pageSize, status, dateRange | Booking[] |
| POST | /api/bookings | 创建预约 | BookingCreateInput | Booking |
| PUT | /api/bookings/:id | 更新预约 | id, BookingUpdateInput | Booking |
| PUT | /api/bookings/:id/cancel | 取消预约 | id, reason | Booking |
| POST | /api/bookings/auto-schedule | 智能排程 | AutoScheduleInput | ScheduleResult |
| GET | /api/inventory | 获取库存列表 | page, pageSize, category, status | Equipment[] |
| POST | /api/inventory/:id/consume | 领用装备 | id, quantity, memberId | Equipment |
| POST | /api/inventory/:id/restock | 入库装备 | id, quantity, supplierId | Equipment |
| GET | /api/inventory/alerts | 获取库存预警 | - | Equipment[] |
| POST | /api/purchase-orders | 创建采购订单 | PurchaseOrderInput | PurchaseOrder |
| GET | /api/members | 获取会员列表 | page, pageSize, level, search | Member[] |
| GET | /api/members/:id | 获取会员详情 | id | MemberDetail |
| POST | /api/members/:id/recharge | 会员充值 | id, amount | Member |
| GET | /api/bills | 获取账单列表 | page, pageSize, status, memberId | Bill[] |
| GET | /api/bills/overdue | 获取欠费账单 | daysOverdue | Bill[] |
| POST | /api/bills/:id/pay | 支付账单 | id, paymentMethod | Bill |
| GET | /api/competitions | 获取赛事列表 | page, pageSize, status | Competition[] |
| POST | /api/competitions | 创建赛事 | CompetitionCreateInput | Competition |
| POST | /api/competitions/:id/auto-group | 自动分组 | id | CompetitionGroup[] |
| POST | /api/competitions/:id/schedule | 生成赛程 | id | CompetitionScheduleItem[] |
| PUT | /api/competitions/:id/results | 更新比赛结果 | id, results | Competition |
| GET | /api/reports/overview | 获取总览统计 | startDate, endDate | OverviewReport |
| GET | /api/reports/income | 收入统计 | startDate, endDate, groupBy | IncomeReportItem[] |
| GET | /api/reports/horse-utilization | 马匹利用率 | startDate, endDate | HorseUtilization[] |
| GET | /api/reports/member-satisfaction | 会员满意度 | startDate, endDate | SatisfactionReport |
| POST | /api/reports/export-pdf | 导出PDF报告 | reportType, startDate, endDate | file |
| GET | /api/stable-map/heatmap | 获取热力数据 | date | HeatmapData |

## 5. 服务器架构图

```mermaid
graph TD
    subgraph "客户端"
        A["浏览器 / 桌面应用"]
    end

    subgraph "Express 服务器"
        B["HTTP 服务器"] --> C["CORS / 静态文件"]
        C --> D["认证中间件 (JWT)"]
        D --> E["路由分发器"]
        E --> F["控制器层"]
    end

    subgraph "业务逻辑层"
        G["服务层"]
        F --> G
        G --> H["智能匹配服务"]
        G --> I["排程引擎服务"]
        G --> J["计费计算服务"]
        G --> K["健康监测服务"]
        G --> L["库存预警服务"]
        G --> M["报表生成服务"]
    end

    subgraph "数据访问层"
        N["数据访问对象 (DAO)"]
        G --> N
        N --> O["SQLite 连接池"]
    end

    subgraph "数据存储"
        P["SQLite 数据库文件"]
        O --> P
    end

    subgraph "辅助服务"
        Q["定时任务调度器"]
        Q --> R["课前健康检查"]
        Q --> S["欠费自动催缴"]
        Q --> T["库存预警检测"]
    end
```

## 6. 数据模型

### 6.1 实体关系图

```mermaid
erDiagram
    HORSE ||--o{ HEALTH_RECORD : has
    HORSE ||--o{ BOOKING : "assigned to"
    HORSE ||--o{ MATCH_HISTORY : "matched in"
    COACH ||--o{ SCHEDULE_ITEM : has
    COACH ||--o{ BOOKING : "teaches"
    MEMBER ||--o{ BOOKING : "makes"
    MEMBER ||--o{ BILL : "receives"
    MEMBER ||--o{ MEMBER_PAYMENT : makes
    MEMBER ||--o{ COMPETITION_PARTICIPANT : joins
    BOOKING }o--|| COURSE_TYPE : "is of"
    BOOKING }o--|| ARENA : "uses"
    EQUIPMENT ||--o{ INVENTORY_LOG : "tracked in"
    EQUIPMENT ||--o{ PURCHASE_ORDER_ITEM : "ordered in"
    SUPPLIER ||--o{ PURCHASE_ORDER : "receives"
    PURCHASE_ORDER ||--o{ PURCHASE_ORDER_ITEM : contains
    COMPETITION ||--o{ COMPETITION_GROUP : has
    COMPETITION ||--o{ COMPETITION_SCHEDULE : has
    COMPETITION ||--o{ COMPETITION_PARTICIPANT : has
    COMPETITION_GROUP ||--o{ COMPETITION_PARTICIPANT : contains
    COMPETITION_SCHEDULE ||--o{ COMPETITION_RESULT : produces
    COMPETITION_PARTICIPANT ||--o{ COMPETITION_RESULT : has
```

### 6.2 数据库表定义

```sql
-- 马匹表
CREATE TABLE horses (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    breed VARCHAR(100),
    age INTEGER,
    gender VARCHAR(10),
    temperament VARCHAR(20),
    skill_level INTEGER CHECK (skill_level BETWEEN 1 AND 5),
    health_status VARCHAR(20) DEFAULT 'healthy',
    heart_rate INTEGER,
    temperature DECIMAL(4,2),
    weight DECIMAL(6,2),
    last_checkup DATE,
    next_vaccination DATE,
    avatar TEXT,
    pedigree TEXT,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 健康记录表
CREATE TABLE health_records (
    id VARCHAR(36) PRIMARY KEY,
    horse_id VARCHAR(36) NOT NULL,
    check_type VARCHAR(50) NOT NULL,
    heart_rate INTEGER,
    temperature DECIMAL(4,2),
    weight DECIMAL(6,2),
    lameness_detected BOOLEAN DEFAULT FALSE,
    lameness_severity INTEGER,
    vet_id VARCHAR(36),
    diagnosis TEXT,
    treatment TEXT,
    medication TEXT,
    follow_up_date DATE,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (horse_id) REFERENCES horses(id)
);

-- 教练表
CREATE TABLE coaches (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    gender VARCHAR(10),
    level VARCHAR(20) NOT NULL,
    rating DECIMAL(3,2) DEFAULT 5.0,
    avatar TEXT,
    phone VARCHAR(20),
    email VARCHAR(100),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 教练专长表
CREATE TABLE coach_specialties (
    coach_id VARCHAR(36),
    specialty VARCHAR(50),
    PRIMARY KEY (coach_id, specialty),
    FOREIGN KEY (coach_id) REFERENCES coaches(id)
);

-- 排班表
CREATE TABLE schedule_items (
    id VARCHAR(36) PRIMARY KEY,
    coach_id VARCHAR(36) NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    type VARCHAR(20) NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (coach_id) REFERENCES coaches(id)
);

-- 会员表
CREATE TABLE members (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    gender VARCHAR(10),
    phone VARCHAR(20),
    email VARCHAR(100),
    level VARCHAR(20) NOT NULL,
    balance DECIMAL(10,2) DEFAULT 0,
    membership_type VARCHAR(20),
    membership_expiry DATE,
    total_classes INTEGER DEFAULT 0,
    completed_classes INTEGER DEFAULT 0,
    avatar TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 课程预约表
CREATE TABLE bookings (
    id VARCHAR(36) PRIMARY KEY,
    member_id VARCHAR(36) NOT NULL,
    horse_id VARCHAR(36) NOT NULL,
    coach_id VARCHAR(36) NOT NULL,
    course_type VARCHAR(20) NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    duration INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    arena VARCHAR(50),
    fee DECIMAL(10,2) NOT NULL,
    notes TEXT,
    health_check_passed BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES members(id),
    FOREIGN KEY (horse_id) REFERENCES horses(id),
    FOREIGN KEY (coach_id) REFERENCES coaches(id)
);

-- 装备库存表
CREATE TABLE equipment (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(20) NOT NULL,
    brand VARCHAR(100),
    model VARCHAR(100),
    size VARCHAR(20),
    quantity INTEGER DEFAULT 0,
    min_stock INTEGER DEFAULT 5,
    unit VARCHAR(20),
    location VARCHAR(50),
    purchase_date DATE,
    last_maintenance DATE,
    status VARCHAR(20) DEFAULT 'available',
    image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 库存变动日志表
CREATE TABLE inventory_logs (
    id VARCHAR(36) PRIMARY KEY,
    equipment_id VARCHAR(36) NOT NULL,
    type VARCHAR(20) NOT NULL,
    quantity INTEGER NOT NULL,
    member_id VARCHAR(36),
    coach_id VARCHAR(36),
    supplier_id VARCHAR(36),
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (equipment_id) REFERENCES equipment(id)
);

-- 采购订单表
CREATE TABLE purchase_orders (
    id VARCHAR(36) PRIMARY KEY,
    supplier_id VARCHAR(36),
    order_date DATE NOT NULL,
    expected_date DATE,
    status VARCHAR(20) DEFAULT 'pending',
    total_amount DECIMAL(12,2),
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 采购订单明细表
CREATE TABLE purchase_order_items (
    id VARCHAR(36) PRIMARY KEY,
    order_id VARCHAR(36) NOT NULL,
    equipment_id VARCHAR(36) NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES purchase_orders(id),
    FOREIGN KEY (equipment_id) REFERENCES equipment(id)
);

-- 账单表
CREATE TABLE bills (
    id VARCHAR(36) PRIMARY KEY,
    member_id VARCHAR(36) NOT NULL,
    type VARCHAR(20) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    due_date DATE NOT NULL,
    paid_date DATE,
    status VARCHAR(20) DEFAULT 'pending',
    late_fee DECIMAL(10,2) DEFAULT 0,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES members(id)
);

-- 账单明细表
CREATE TABLE bill_items (
    id VARCHAR(36) PRIMARY KEY,
    bill_id VARCHAR(36) NOT NULL,
    description VARCHAR(200) NOT NULL,
    quantity INTEGER DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    booking_id VARCHAR(36),
    FOREIGN KEY (bill_id) REFERENCES bills(id)
);

-- 赛事表
CREATE TABLE competitions (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    type VARCHAR(20) NOT NULL,
    level VARCHAR(20) NOT NULL,
    date DATE NOT NULL,
    location VARCHAR(200),
    max_participants INTEGER,
    status VARCHAR(20) DEFAULT 'upcoming',
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 赛事分组表
CREATE TABLE competition_groups (
    id VARCHAR(36) PRIMARY KEY,
    competition_id VARCHAR(36) NOT NULL,
    name VARCHAR(50) NOT NULL,
    level_range VARCHAR(50),
    FOREIGN KEY (competition_id) REFERENCES competitions(id)
);

-- 赛事参与者表
CREATE TABLE competition_participants (
    id VARCHAR(36) PRIMARY KEY,
    competition_id VARCHAR(36) NOT NULL,
    group_id VARCHAR(36),
    member_id VARCHAR(36) NOT NULL,
    horse_id VARCHAR(36) NOT NULL,
    registration_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (competition_id) REFERENCES competitions(id),
    FOREIGN KEY (group_id) REFERENCES competition_groups(id),
    FOREIGN KEY (member_id) REFERENCES members(id),
    FOREIGN KEY (horse_id) REFERENCES horses(id)
);

-- 赛事赛程表
CREATE TABLE competition_schedule (
    id VARCHAR(36) PRIMARY KEY,
    competition_id VARCHAR(36) NOT NULL,
    group_id VARCHAR(36),
    round_number INTEGER,
    start_time DATETIME NOT NULL,
    arena VARCHAR(50),
    FOREIGN KEY (competition_id) REFERENCES competitions(id),
    FOREIGN KEY (group_id) REFERENCES competition_groups(id)
);

-- 比赛结果表
CREATE TABLE competition_results (
    id VARCHAR(36) PRIMARY KEY,
    schedule_id VARCHAR(36) NOT NULL,
    participant_id VARCHAR(36) NOT NULL,
    score DECIMAL(8,4),
    penalties INTEGER DEFAULT 0,
    time_used DECIMAL(8,2),
    rank INTEGER,
    notes TEXT,
    FOREIGN KEY (schedule_id) REFERENCES competition_schedule(id),
    FOREIGN KEY (participant_id) REFERENCES competition_participants(id)
);

-- 马房区域表
CREATE TABLE stable_areas (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(20) NOT NULL,
    x INTEGER NOT NULL,
    y INTEGER NOT NULL,
    width INTEGER NOT NULL,
    height INTEGER NOT NULL,
    capacity INTEGER,
    status VARCHAR(20) DEFAULT 'available'
);

-- 索引
CREATE INDEX idx_bookings_date ON bookings(date);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bills_status ON bills(status);
CREATE INDEX idx_bills_due_date ON bills(due_date);
CREATE INDEX idx_health_records_horse ON health_records(horse_id);
CREATE INDEX idx_equipment_status ON equipment(status);
CREATE INDEX idx_competitions_date ON competitions(date);
```
