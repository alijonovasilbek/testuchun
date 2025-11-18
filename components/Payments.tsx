
import React, { useState, useMemo } from 'react';
import { PaymentStatus } from '../types';
import type { ApiStudent, ApiPayment, ApiGroup } from '../types';
import StudentProfile from './StudentProfile';
import RecordPaymentModal from './RecordPaymentModal';

interface PaymentsProps {
  payments: ApiPayment[];
  students: ApiStudent[];
  groups: ApiGroup[];
  onRecordPayment: (paymentData: any) => void;
  onGenerateInvoices: () => void;
}

const Payments: React.FC<PaymentsProps> = ({ payments, students, groups, onRecordPayment, onGenerateInvoices }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [viewedStudent, setViewedStudent] = useState<ApiStudent | null>(null);
    const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);

    const filteredStudents = useMemo(() => {
        return students.filter(s => 
            s.full_name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [students, searchTerm]);

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                 <div>
                    <h1 className="text-3xl font-bold text-text-primary tracking-tight">Payments & Debts</h1>
                    <p className="text-text-secondary mt-1">Financial records and status</p>
                 </div>
                 <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <button onClick={onGenerateInvoices} className="bg-white border border-gray-200 text-gray-400 font-semibold py-2.5 px-5 rounded-xl transition-all duration-200 flex items-center justify-center cursor-not-allowed shadow-sm" disabled>
                        <InvoiceIcon className="w-5 h-5 mr-2" />
                        Generate Invoices
                    </button>
                    <button onClick={() => setIsRecordModalOpen(true)} className="bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-semibold py-2.5 px-5 rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-200 flex items-center justify-center transform active:scale-95">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Record Payment
                    </button>
                 </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
                <div className="relative group max-w-md">
                     <input
                        type="text"
                        placeholder="Search by student name..."
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:bg-white focus:ring-2 focus:ring-bunyodkor-blue/20 focus:border-bunyodkor-blue transition-all duration-200 outline-none"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                    <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-bunyodkor-blue transition-colors" />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50/80 border-b border-gray-100">
                            <tr>
                                <th className="py-4 px-6 font-semibold text-sm text-text-secondary uppercase tracking-wider">Student</th>
                                <th className="py-4 px-6 font-semibold text-sm text-text-secondary uppercase tracking-wider">Group</th>
                                <th className="py-4 px-6 font-semibold text-sm text-text-secondary uppercase tracking-wider">Status</th>
                                <th className="py-4 px-6 font-semibold text-sm text-text-secondary uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredStudents.slice(0, 10).map(s => (
                                <tr key={s.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="py-4 px-6 flex items-center">
                                         <div className="w-10 h-10 rounded-full mr-4 overflow-hidden ring-2 ring-gray-100">
                                            <img src={s.avatarUrl || `https://picsum.photos/seed/${s.id}/200`} alt={s.full_name} className="w-full h-full object-cover" />
                                         </div>
                                        <div>
                                            <p className="font-semibold text-text-primary">{s.full_name}</p>
                                            <p className="text-xs text-text-secondary">ID: #{s.id}</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-text-secondary font-medium">
                                        {groups.find(g => g.id === s.group_id)?.name || 'No Group'}
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className={`px-3 py-1 text-xs font-bold rounded-full border ${s.is_active ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                                            {s.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <button onClick={() => setViewedStudent(s)} className="text-bunyodkor-blue hover:text-bunyodkor-dark font-medium text-sm px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors">
                                            View History
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {viewedStudent && (
                 <StudentProfile student={viewedStudent} group={groups.find(g => g.id === viewedStudent.group_id)} onClose={() => setViewedStudent(null)} />
            )}
            {isRecordModalOpen && (
                <RecordPaymentModal onClose={() => setIsRecordModalOpen(false)} onRecordPayment={onRecordPayment} students={students} groups={groups} />
            )}
        </div>
    );
};

const PlusIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const SearchIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const InvoiceIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;

export default Payments;
