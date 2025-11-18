
import React, { useMemo, useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import type { ApiStudent, ApiPayment, ApiGroup, SuperuserDashboardResponse } from '../types';
import { api } from '../services/api';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactElement; color: string; bg: string }> = ({ title, value, icon, color, bg }) => (
    <div className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100 flex items-start justify-between transition-transform hover:-translate-y-1 duration-300">
        <div>
            <p className="text-sm font-medium text-text-secondary mb-1">{title}</p>
            <p className="text-3xl font-bold text-text-primary tracking-tight">{value}</p>
        </div>
        <div className={`p-3 rounded-xl ${bg} ${color}`}>
            {icon}
        </div>
    </div>
);

interface DashboardProps {
    students: ApiStudent[];
    groups: ApiGroup[];
    payments: ApiPayment[];
}

const Dashboard: React.FC<DashboardProps> = ({ students, groups, payments }) => {
    const [monthlyStats, setMonthlyStats] = useState<any>(null);
    const [superuserStats, setSuperuserStats] = useState<SuperuserDashboardResponse | null>(null);
    
    useEffect(() => {
        // Fetch stats for current month
        const date = new Date();
        api.getMonthlyStats(date.getFullYear(), date.getMonth() + 1)
           .then(setMonthlyStats)
           .catch(console.error);

        api.getSuperuserDashboard()
            .then(setSuperuserStats)
            .catch(console.error);
    }, []);

    const totalStudents = students.length;
    const activeStudents = students.filter(s => s.is_active).length;
    
    const totalRevenue = monthlyStats ? monthlyStats.total_amount_paid : 0;
    const paymentsDue = monthlyStats ? monthlyStats.pending_count : 0;
    
    const monthlyRevenueData = [
        { name: 'Sep', revenue: 15 },
        { name: 'Oct', revenue: 18 },
        { name: 'Nov', revenue: totalRevenue / 1000000 }, // Current month
    ];

    const groupDistributionData = useMemo(() => 
        groups.map(group => ({
            name: group.name,
            value: students.filter(s => s.group_id === group.id).length
        })), 
    [groups, students]);

    const COLORS = ['#00529B', '#3B82F6', '#60A5FA', '#93C5FD', '#FFD100'];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold text-text-primary tracking-tight">Dashboard</h1>
                <p className="text-text-secondary mt-1">Overview of your academy performance</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Students" value={totalStudents.toString()} icon={<UsersIcon />} color="text-blue-600" bg="bg-blue-50" />
                <StatCard title="Active Students" value={activeStudents.toString()} icon={<UserCheckIcon />} color="text-emerald-600" bg="bg-emerald-50" />
                <StatCard title="Revenue (Month)" value={`${(totalRevenue / 1000000).toFixed(1)}M`} icon={<CashIcon />} color="text-amber-600" bg="bg-amber-50" />
                <StatCard title="Pending Payments" value={paymentsDue.toString()} icon={<ExclamationIcon />} color="text-rose-600" bg="bg-rose-50" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-soft border border-gray-100">
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-text-primary">Monthly Revenue</h2>
                        <p className="text-sm text-text-secondary">Financial performance in millions UZS</p>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={monthlyRevenueData} barSize={40}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} dy={10} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} dx={-10} />
                            <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}/>
                            <Bar dataKey="revenue" fill="#00529B" name="Revenue" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-soft border border-gray-100">
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-text-primary">Student Distribution</h2>
                        <p className="text-sm text-text-secondary">Students per age group</p>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={groupDistributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5}>
                                {groupDistributionData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}/>
                            <Legend verticalAlign="bottom" height={36} iconType="circle" />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-soft border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                     <div>
                        <h2 className="text-lg font-bold text-text-primary">System Users</h2>
                        <p className="text-sm text-text-secondary">Admin and staff management</p>
                     </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     {superuserStats && superuserStats.users.map(user => (
                        <div key={user.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex items-center">
                            <div className="w-10 h-10 rounded-full bg-blue-100 text-bunyodkor-blue flex items-center justify-center font-bold mr-3">
                                {user.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900">{user.email}</p>
                                <p className="text-xs text-gray-500">{user.is_active ? 'Active' : 'Inactive'}</p>
                            </div>
                        </div>
                     ))}
                     {!superuserStats && <p className="text-gray-400">Loading users...</p>}
                </div>
            </div>
        </div>
    );
};

const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-6-6h6a6 6 0 006 6" /></svg>;
const UserCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const CashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const ExclamationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;

export default Dashboard;
