import React, { useState } from 'react';
import type { ApiGroup, ApiStudent } from '../types';
import GroupDetailsModal from './GroupDetailsModal';
import AddGroupModal from './AddGroupModal';

interface GroupsProps {
  groups: ApiGroup[];
  students: ApiStudent[];
  onAddGroup: (groupData: any) => void;
  onAddStudentToGroup: (studentId: number, groupId: number) => void;
}

const Groups: React.FC<GroupsProps> = ({ groups, students, onAddGroup, onAddStudentToGroup }) => {
  const [selectedGroup, setSelectedGroup] = useState<ApiGroup | null>(null);
  const [isAddGroupModalOpen, setIsAddGroupModalOpen] = useState(false);

  const handleAddGroup = (groupData: any) => {
    onAddGroup(groupData);
    setIsAddGroupModalOpen(false);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
         <div>
            <h1 className="text-3xl font-bold text-text-primary tracking-tight">Training Groups</h1>
            <p className="text-text-secondary mt-1">Organize teams and squads</p>
         </div>
        <button onClick={() => setIsAddGroupModalOpen(true)} className="bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-semibold py-2.5 px-5 rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-200 flex items-center transform active:scale-95">
            <PlusIcon className="w-5 h-5 mr-2" />
            Add Group
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map(group => {
            // Calculate count dynamically based on student's group_id
            const groupStudentCount = students.filter(s => s.group_id === group.id).length;
            const groupMembers = students.filter(s => s.group_id === group.id).slice(0, 5);
            
            return (
                <div key={group.id} className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div>
                        <div className="flex justify-between items-start mb-3">
                           <h2 className="text-xl font-bold text-gray-900">{group.name}</h2>
                           <div className="flex items-center text-xs font-bold bg-blue-50 text-bunyodkor-blue px-2.5 py-1 rounded-lg border border-blue-100">
                               <UsersIcon className="w-3.5 h-3.5 mr-1.5" />
                               {groupStudentCount}
                           </div>
                        </div>
                        <div className="flex items-center text-sm text-text-secondary mb-6">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                                <span role="img" aria-label="coach">🧢</span>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-semibold tracking-wide">Head Coach</p>
                                <p className="font-medium text-gray-900">{group.coach || 'N/A'}</p>
                            </div>
                        </div>
                        
                        <div className="mt-4 border-t border-gray-100 pt-4">
                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Team Members</h3>
                            <div className="flex items-center">
                                <div className="flex -space-x-3">
                                    {groupMembers.map(student => (
                                        <img 
                                            key={student.id}
                                            className="w-9 h-9 rounded-full border-2 border-white ring-1 ring-gray-100 object-cover"
                                            src={student.avatarUrl}
                                            alt={student.full_name}
                                            title={student.full_name}
                                        />
                                    ))}
                                </div>
                                {groupStudentCount > 5 && (
                                    <div className="w-9 h-9 rounded-full bg-gray-50 border-2 border-white ring-1 ring-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 ml-[-10px] z-10">
                                        +{groupStudentCount - 5}
                                    </div>
                                )}
                                {groupStudentCount === 0 && <span className="text-sm text-gray-400 italic">No members yet</span>}
                            </div>
                        </div>
                    </div>
                    <div className="mt-6">
                         <button onClick={() => setSelectedGroup(group)} className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold py-2.5 px-4 rounded-xl border border-gray-200 transition-all duration-200">
                            Manage Group
                        </button>
                    </div>
                </div>
            )
        })}
      </div>
      {selectedGroup && <GroupDetailsModal group={selectedGroup} students={students} onAddStudentToGroup={onAddStudentToGroup} onClose={() => setSelectedGroup(null)} />}
      {isAddGroupModalOpen && <AddGroupModal onClose={() => setIsAddGroupModalOpen(false)} onAddGroup={handleAddGroup} />}
    </div>
  );
};

const PlusIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const UsersIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-6-6h6a6 6 0 006 6" /></svg>;

export default Groups;