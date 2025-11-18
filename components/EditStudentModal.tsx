
import React, { useState, useEffect } from 'react';
import type { ApiGroup, ApiStudent } from '../types';

interface EditStudentModalProps {
  student: ApiStudent;
  onClose: () => void;
  onUpdateStudent: (id: number, student: any) => void;
  groups: ApiGroup[];
}

const EditStudentModal: React.FC<EditStudentModalProps> = ({ student, onClose, onUpdateStudent, groups }) => {
  const [formData, setFormData] = useState({
    full_name: '',
    group_id: 0,
    is_active: true,
  });

  useEffect(() => {
    if (student) {
        setFormData({
            full_name: student.full_name,
            group_id: student.group_id || 0,
            is_active: student.is_active
        });
    }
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
  }, [onClose, student]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'group_id' ? Number(value) : name === 'is_active' ? value === 'true' : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStudent(student.id, {
        ...formData,
        group_id: formData.group_id === 0 ? null : formData.group_id
    });
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose} role="dialog" aria-modal="true">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg border border-gray-100" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                 <h2 className="text-2xl font-bold text-gray-900">Edit Student</h2>
                 <p className="text-gray-500 text-sm mt-1">Update {student.full_name}'s details.</p>
              </div>
              <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 p-2 rounded-full hover:bg-gray-100">
                <XIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
                <Input label="Full Name" name="full_name" value={formData.full_name} onChange={handleChange} required />
                
                <Select label="Group" name="group_id" value={formData.group_id} onChange={handleChange}>
                    <option value={0}>No Group</option>
                    {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                </Select>

                <Select label="Status" name="is_active" value={String(formData.is_active)} onChange={handleChange}>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                </Select>
            </div>

            <div className="mt-10 flex justify-end space-x-4 pt-6 border-t border-gray-50">
              <button type="button" onClick={onClose} className="bg-white border border-gray-200 text-gray-700 font-semibold py-2.5 px-5 rounded-xl hover:bg-gray-50 transition-all duration-200">
                Cancel
              </button>
              <button type="submit" className="bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-semibold py-2.5 px-5 rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-200 transform active:scale-95">
                Save Changes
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

export default EditStudentModal;
