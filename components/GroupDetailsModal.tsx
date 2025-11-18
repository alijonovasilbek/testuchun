import React, { useEffect, useState, useMemo } from 'react';
import type { ApiGroup, ApiStudent } from '../types';

interface GroupDetailsModalProps {
  group: ApiGroup;
  students: ApiStudent[];
  onClose: () => void;
  onAddStudentToGroup: (studentId: number, groupId: number) => void;
}

const GroupDetailsModal: React.FC<GroupDetailsModalProps> = ({ group, students, onClose, onAddStudentToGroup }) => {
  const [studentToAdd, setStudentToAdd] = useState('');
  
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = 'auto';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  const groupStudents = useMemo(() => students.filter(s => s.group_id === group.id), [students, group.id]);
  const availableStudents = useMemo(() => students.filter(s => s.group_id !== group.id), [students, group.id]);
  
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentToAdd) {
        onAddStudentToGroup(Number(studentToAdd), group.id);
        setStudentToAdd('');
    }
  }

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-100" onClick={e => e.stopPropagation()}>
        <div className="p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{group.name}</h2>
              <p className="text-lg text-gray-500 mt-1">Coach: <span className="text-gray-800 font-medium">{group.coach}</span></p>
            </div>
            <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 p-2 rounded-full hover:bg-gray-100">
              <XIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                 <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex justify-between">
                    Members
                    <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs">{groupStudents.length}</span>
                </h3>
                <ul className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                  {groupStudents.length > 0 ? groupStudents.map(student => (
                    <li key={student.id} className="flex items-center bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <img src={student.avatarUrl} alt={student.full_name} className="w-10 h-10 rounded-full mr-3 object-cover" />
                      <div>
                        <p className="font-bold text-text-primary text-sm">{student.full_name}</p>
                        <p className="text-xs text-text-secondary font-medium">{student.year}</p>
                      </div>
                    </li>
                  )) : <p className="text-text-secondary italic text-sm text-center py-4">No students in this group yet.</p>}
                </ul>
            </div>
            <div>
                 <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                    Add Member
                </h3>
                <form onSubmit={handleAddStudent} className="space-y-4 bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                    <p className="text-sm text-gray-600">Select a student to move to this group.</p>
                    <div className="relative">
                        <select
                            value={studentToAdd}
                            onChange={e => setStudentToAdd(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:bg-white focus:ring-2 focus:ring-bunyodkor-blue/20 focus:border-bunyodkor-blue transition-all duration-200 outline-none appearance-none"
                            required
                        >
                            <option value="" disabled>Select a student...</option>
                            {availableStudents.map(s => (
                                <option key={s.id} value={s.id}>{s.full_name}</option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" className="w-full bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-semibold py-2.5 px-4 rounded-xl shadow-md shadow-blue-500/20 transition-all duration-200 disabled:opacity-50 transform active:scale-95" disabled={!studentToAdd}>
                        Add to Group
                    </button>
                </form>
            </div>
          </div>

          <div className="mt-8 flex justify-end pt-6 border-t border-gray-50">
            <button onClick={onClose} className="bg-white border border-gray-200 text-gray-700 font-semibold py-2.5 px-5 rounded-xl hover:bg-gray-50 transition-all duration-200">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const XIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;

export default GroupDetailsModal;