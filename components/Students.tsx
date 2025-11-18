
import React, { useState, useMemo } from 'react';
import type { ApiStudent, ApiGroup } from '../types';
import StudentProfile from './StudentProfile';
import AddStudentModal from './AddStudentModal';
import EditStudentModal from './EditStudentModal';

interface StudentsProps {
  students: ApiStudent[];
  groups: ApiGroup[];
  onAddStudent: (studentData: any) => void;
  onUpdateStudent: (id: number, studentData: any) => void;
}

const Students: React.FC<StudentsProps> = ({ students, groups, onAddStudent, onUpdateStudent }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<'active' | 'inactive' | 'all'>('all');
    const [groupFilter, setGroupFilter] = useState<number | 'all'>('all');
    const [selectedStudent, setSelectedStudent] = useState<ApiStudent | null>(null);
    const [editingStudent, setEditingStudent] = useState<ApiStudent | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const filteredStudents = useMemo(() => {
        return students.filter(student => {
            const matchesSearch = student.full_name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === 'all' || (statusFilter === 'active' ? student.is_active : !student.is_active);
            const matchesGroup = groupFilter === 'all' || student.group_id === groupFilter;
            return matchesSearch && matchesStatus && matchesGroup;
        });
    }, [searchTerm, statusFilter, groupFilter, students]);
    
    const handleAddStudent = (newStudentData: any) => {
        onAddStudent(newStudentData);
        setIsAddModalOpen(false);
    };

    const handleUpdateStudent = (id: number, data: any) => {
        onUpdateStudent(id, data);
        setEditingStudent(null);
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                 <div>
                    <h1 className="text-3xl font-bold text-text-primary tracking-tight">Students</h1>
                    <p className="text-text-secondary mt-1">Manage your student database</p>
                 </div>
                 <button onClick={() => setIsAddModalOpen(true)} className="bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-semibold py-2.5 px-5 rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-200 flex items-center transform active:scale-95">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Add Student
                </button>
            </div>
           
            <div className="bg-white p-6 rounded-2xl shadow-soft border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="relative group">
                        <input
                            type="text"
                            placeholder="Search by name..."
                            className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:bg-white focus:ring-2 focus:ring-bunyodkor-blue/20 focus:border-bunyodkor-blue transition-all duration-200 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-bunyodkor-blue transition-colors" />
                    </div>
                    <select
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:bg-white focus:ring-2 focus:ring-bunyodkor-blue/20 focus:border-bunyodkor-blue transition-all duration-200 outline-none appearance-none"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as any)}
                    >
                        <option value="all">All Statuses</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                    <select
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:bg-white focus:ring-2 focus:ring-bunyodkor-blue/20 focus:border-bunyodkor-blue transition-all duration-200 outline-none appearance-none"
                        value={groupFilter}
                        onChange={(e) => setGroupFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                    >
                        <option value="all">All Groups</option>
                        {groups.map(group => (
                            <option key={group.id} value={group.id}>{group.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
                 <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50/80 border-b border-gray-100">
                            <tr>
                                <th className="py-4 px-6 font-semibold text-sm text-text-secondary uppercase tracking-wider">Name</th>
                                <th className="py-4 px-6 font-semibold text-sm text-text-secondary uppercase tracking-wider">Year</th>
                                <th className="py-4 px-6 font-semibold text-sm text-text-secondary uppercase tracking-wider">Group</th>
                                <th className="py-4 px-6 font-semibold text-sm text-text-secondary uppercase tracking-wider">Status</th>
                                <th className="py-4 px-6 font-semibold text-sm text-text-secondary uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredStudents.map(student => {
                                const group = groups.find(g => g.id === student.group_id);
                                return (
                                <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="py-4 px-6 flex items-center">
                                        <div className="w-10 h-10 rounded-full mr-4 overflow-hidden ring-2 ring-gray-100">
                                             <img src={student.avatarUrl} alt={student.full_name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-text-primary">{student.full_name}</p>
                                            <p className="text-xs text-text-secondary">ID: #{student.id}</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-text-secondary font-medium">{student.year}</td>
                                    <td className="py-4 px-6 text-text-secondary">
                                        <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-lg text-sm font-medium">
                                            {group?.name || student.group_name || 'No Group'}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className={`px-3 py-1 text-xs font-bold rounded-full border ${
                                            student.is_active 
                                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                                            : 'bg-gray-50 text-gray-600 border-gray-200'
                                        }`}>{student.is_active ? 'Active' : 'Inactive'}</span>
                                    </td>
                                    <td className="py-4 px-6 text-right space-x-2">
                                        <button onClick={() => setSelectedStudent(student)} className="text-bunyodkor-blue hover:text-bunyodkor-dark font-medium text-sm px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors">
                                            View
                                        </button>
                                        <button onClick={() => setEditingStudent(student)} className="text-gray-600 hover:text-gray-900 font-medium text-sm px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            )})}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedStudent && (
                 <StudentProfile student={selectedStudent} group={groups.find(g => g.id === selectedStudent.group_id)} onClose={() => setSelectedStudent(null)} />
            )}
            {editingStudent && (
                <EditStudentModal student={editingStudent} groups={groups} onClose={() => setEditingStudent(null)} onUpdateStudent={handleUpdateStudent} />
            )}
            {isAddModalOpen && (
                <AddStudentModal onClose={() => setIsAddModalOpen(false)} onAddStudent={handleAddStudent} groups={groups} />
            )}
        </div>
    );
};

const PlusIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const SearchIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;

export default Students;
