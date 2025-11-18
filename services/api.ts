
import type { SuperuserDashboardResponse, StudentDetailResponse } from '../types';

const BASE_URL = 'http://127.0.0.1:8000';

export const api = {
  getHeaders: () => {
    const token = localStorage.getItem('access_token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    };
  },

  // --- Auth ---
  
  register: async (data: any) => {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Registration failed');
    return response.json();
  },

  verifyEmail: async (email: string, code: string) => {
    const response = await fetch(`${BASE_URL}/auth/verify-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code }),
    });
    if (!response.ok) throw new Error('Verification failed');
    return response.json();
  },

  login: async (username: string, password: string): Promise<any> => {
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);

    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData,
    });
    if (!response.ok) throw new Error('Login failed');
    return response.json();
  },

  getMe: async () => {
    const response = await fetch(`${BASE_URL}/auth/me`, { headers: api.getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch user');
    return response.json();
  },

  // --- Superuser ---

  getSuperuserDashboard: async (): Promise<SuperuserDashboardResponse> => {
    const response = await fetch(`${BASE_URL}/superuser/dashboard`, { headers: api.getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch dashboard data');
    return response.json();
  },

  // --- Groups ---
  getGroups: async () => {
    const response = await fetch(`${BASE_URL}/students/groups`, { headers: api.getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch groups');
    return response.json();
  },

  createGroup: async (data: { name: string; description: string; is_active: boolean }) => {
    const response = await fetch(`${BASE_URL}/students/groups`, {
      method: 'POST',
      headers: api.getHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create group');
    return response.json();
  },

  // --- Students ---
  getStudents: async () => {
    // Fetching list with a high limit to simulate "all students"
    const response = await fetch(`${BASE_URL}/students/list?limit=1000`, { headers: api.getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch students');
    return response.json();
  },

  getStudentDetail: async (id: number): Promise<StudentDetailResponse> => {
    const response = await fetch(`${BASE_URL}/students/detail/${id}`, { headers: api.getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch student details');
    return response.json();
  },

  createStudent: async (data: { full_name: string; year: number; group_id: number; is_active: boolean }) => {
    const response = await fetch(`${BASE_URL}/students/`, {
      method: 'POST',
      headers: api.getHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create student');
    return response.json();
  },

  updateStudent: async (id: number, data: any) => {
    const response = await fetch(`${BASE_URL}/students/${id}`, {
      method: 'PATCH',
      headers: api.getHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update student');
    return response.json();
  },

  // --- Payments ---
  
  // Note: The /students/detail/{id} endpoint returns payments, but we also keep this for compatibility
  getStudentPayments: async (studentId: number) => {
    const response = await fetch(`${BASE_URL}/students/payments/student/${studentId}`, { headers: api.getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch payments');
    return response.json();
  },

  createPayment: async (data: any) => {
    const response = await fetch(`${BASE_URL}/students/payments`, {
      method: 'POST',
      headers: api.getHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to record payment');
    return response.json();
  },

  // --- Statistics ---
  getMonthlyStats: async (year: number, month: number) => {
    const response = await fetch(`${BASE_URL}/students/statistics/monthly?year=${year}&month=${month}`, { headers: api.getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch stats');
    return response.json();
  }
};
