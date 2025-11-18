import React, { useState, useEffect } from 'react';
import type { ApiGroup } from '../types';

interface AddStudentModalProps {
  onClose: () => void;
  onAddStudent: (student: any) => void;
  groups: ApiGroup[];
}

const AddStudentModal: React.FC<AddStudentModalProps> = ({ onClose, onAddStudent, groups }) => {
  const [formData, setFormData] = useState({
    name: '',
    dob: new Date().toISOString().split('T')[0],
    groupId: groups[0]?.id || 1,
    status: 'Active',
  });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'groupId' ? Number(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddStudent(formData);
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="add-student-title">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                 <h2 id="add-student-title" className="text-2xl font-bold text-gray-900">Add New Student</h2>
                 <p className="text-gray-500 text-sm mt-1">Enter the student's details below.</p>
              </div>
              <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 p-2 rounded-full hover:bg-gray-100" aria-label="Close modal">
                <XIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Full Name" name="name" placeholder="e.g. John Doe" value={formData.name} onChange={handleChange} required />
                <Input label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} required />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <Select label="Group" name="groupId" value={formData.groupId} onChange={handleChange}>
                    {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                 </Select>
                 <Select label="Status" name="status" value={formData.status} onChange={handleChange}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                 </Select>
              </div>
            </div>

            <div className="mt-10 flex justify-end space-x-4 pt-6 border-t border-gray-50">
              <button type="button" onClick={onClose} className="bg-white border border-gray-200 text-gray-700 font-semibold py-2.5 px-5 rounded-xl hover:bg-gray-50 transition-all duration-200">
                Cancel
              </button>
              <button type="submit" className="bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-semibold py-2.5 px-5 rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-200 transform active:scale-95">
                Add Student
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

export default AddStudentModal;