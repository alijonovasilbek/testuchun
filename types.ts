
export enum PaymentStatus {
  Paid = 'paid',
  Pending = 'pending',
  Cancelled = 'cancelled',
  Overdue = 'overdue',
  Due = 'due',
}

export enum StudentStatus {
  Active = 'Active',
  Inactive = 'Inactive',
}

export interface ApiGroup {
  id: number;
  name: string;
  description?: string;
  is_active: boolean;
  created_at?: string;
  // UI Mock fields
  coach?: string;
  monthlyFee?: number;
  studentIds?: number[];
}

export interface ApiStudent {
  id: number;
  year: number;
  full_name: string;
  group_id: number | null;
  group_name?: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
  // UI Mock fields
  avatarUrl?: string;
  contact?: {
    phone: string;
    email: string;
    address: string;
  };
  performance?: {
    goals: number;
    assists: number;
    attendance: number;
  };
}

export interface ApiPayment {
  id: number;
  student_id?: number;
  year: number;
  month: number;
  amount: number | string; // API might return string "600000.00"
  payment_date: string;
  status: PaymentStatus;
  source?: string;
  transaction_id?: string;
  note?: string;
  created_at?: string;
}

export interface ApiContract {
  id: number;
  student_id?: number;
  contract_number: number;
  contract_date: string;
  expiry_date: string | null;
  is_active: boolean;
  responsible_person_id?: number | null;
  expiry_reason?: string | null;
}

export interface StudentDetailResponse {
  student: ApiStudent;
  contract: ApiContract | null;
  payments: ApiPayment[];
}

export interface SuperuserDashboardResponse {
  users: User[];
  statistics: {
    user_count: number;
    active_user_count: number;
    inactive_user_count: number;
  };
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface User {
  id: number;
  email: string;
  name: string;
  surname: string;
  is_active: boolean;
}

export type Page = 'Dashboard' | 'Students' | 'Groups' | 'Payments' | 'Contracts' | 'StudentPortal';

// Interfaces for UI Mocks and constants
export interface Group {
  id: number;
  name: string;
  coach: string;
  studentIds: number[];
  monthlyFee: number;
}

export interface Student {
  id: number;
  name: string;
  dob: string;
  groupId: number;
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  status: StudentStatus;
  joinedDate: string;
  avatarUrl: string;
  performance: {
    goals: number;
    assists: number;
    attendance: number;
  };
}

export interface Payment {
  id: string;
  studentId: number;
  amount: number;
  date: string;
  dueDate: string;
  status: PaymentStatus;
}

export interface Contract {
  id: string;
  studentId: number;
  startDate: string;
  endDate: string;
  contractUrl: string;
}
