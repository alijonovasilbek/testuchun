
import React, { useState, useEffect, useMemo } from 'react';
import { PaymentStatus } from '../types';
import type { ApiStudent, ApiGroup } from '../types';

interface RecordPaymentModalProps {
  onClose: () => void;
  onRecordPayment: (payment: any) => void;
  students: ApiStudent[];
  groups: ApiGroup[];
}

const RecordPaymentModal: React.FC<RecordPaymentModalProps> = ({ onClose, onRecordPayment, students, groups }) => {
  const sortedStudents = useMemo(() => [...students].sort((a,b) => a.full_name.localeCompare(b.full_name)), [students]);
  
  const [studentId, setStudentId] = useState<string>(sortedStudents[0]?.id.toString() || '');
  const [amount, setAmount] = useState<number>(0);
  const [date, setDate] = useState<string>('');
  const [dueDate, setDueDate] = useState<string>(new Date().toISOString().split('T')[0]); // Used to extract month/year
  const [status, setStatus] = useState<PaymentStatus>(PaymentStatus.Paid);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
            onClose();
        }
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    
    return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  useEffect(() => {
    if (studentId) {
      const student = students.find(s => s.id === Number(studentId));
      if (student) {
        const group = groups.find(g => g.id === student.group_id);
        if (group && group.monthlyFee) {
          setAmount(group.monthlyFee);
        }
      }
    }
  }, [studentId, students, groups]);
  
  useEffect(() => {
    if(status === PaymentStatus.Paid && !date) {
        setDate(new Date().toISOString().split('T')[0]);
    } else if (status !== PaymentStatus.Paid) {
        setDate('');
    }
  }, [status, date]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !amount || !dueDate) return;
    onRecordPayment({ 
        studentId: Number(studentId), 
        amount, 
        date, 
        dueDate, 
        status 
    });
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="record-payment-title">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-gray-100" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 id="record-payment-title" className="text-2xl font-bold text-gray-900">Record Payment</h2>
                <p className="text-gray-500 text-sm mt-1">Enter transaction details</p>
              </div>
              <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 p-2 rounded-full hover:bg-gray-100" aria-label="Close modal">
                <XIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <Select label="Student" value={studentId} onChange={e => setStudentId(e.target.value)} required>
                <option value="" disabled>Select Student</option>
                {sortedStudents.map(s => <option key={s.id} value={s.id}>{s.full_name}</option>)}
              </Select>
              <Input label="Amount (UZS)" type="number" value={amount} onChange={e => setAmount(Number(e.target.value))} required />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Select label="Status" value={status} onChange={e => setStatus(e.target.value as PaymentStatus)} required>
                    <option value={PaymentStatus.Paid}>Paid</option>
                    <option value={PaymentStatus.Pending}>Pending</option>
                    <option value={PaymentStatus.Cancelled}>Cancelled</option>
                </Select>
                <Input label="For Month (Date)" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required />
              </div>
              {status === PaymentStatus.Paid && (
                  <Input label="Payment Date" type="date" value={date} onChange={e => setDate(e.target.value)} required />
              )}
            </div>

            <div className="mt-10 flex justify-end space-x-4 pt-6 border-t border-gray-50">
              <button type="button" onClick={onClose} className="bg-white border border-gray-200 text-gray-700 font-semibold py-2.5 px-5 rounded-xl hover:bg-gray-50 transition-all duration-200">
                Cancel
              </button>
              <button type="submit" className="bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-semibold py-2.5 px-5 rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-200 transform active:scale-95">
                Record Payment
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
    <div className="flex flex-col">
        <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
        <input {...props} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:bg-white focus:ring-2 focus:ring-bunyodkor-blue/20 focus:border-bunyodkor-blue transition-all duration-200 outline-none" />
    </div>
);
const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label: string }> = ({ label, children, ...props }) => (
    <div className="flex flex-col">
        <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
        <select {...props} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:bg-white focus:ring-2 focus:ring-bunyodkor-blue/20 focus:border-bunyodkor-blue transition-all duration-200 outline-none appearance-none">
            {children}
        </select>
    </div>
);

const XIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;

export default RecordPaymentModal;
