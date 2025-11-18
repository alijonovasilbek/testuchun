import React, { useState, useEffect } from 'react';

interface AddGroupModalProps {
  onClose: () => void;
  onAddGroup: (group: any) => void;
}

const AddGroupModal: React.FC<AddGroupModalProps> = ({ onClose, onAddGroup }) => {
  const [name, setName] = useState('');
  const [coach, setCoach] = useState('');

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !coach) return;
    onAddGroup({ name, coach });
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="add-group-title">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-gray-100" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                  <h2 id="add-group-title" className="text-2xl font-bold text-gray-900">Add New Group</h2>
                  <p className="text-gray-500 text-sm mt-1">Create a team structure</p>
              </div>
              <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 p-2 rounded-full hover:bg-gray-100" aria-label="Close modal">
                <XIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <Input label="Group Name" placeholder="e.g. U-12 Tigers" value={name} onChange={e => setName(e.target.value)} required />
              <Input label="Coach Name" placeholder="e.g. Alex Ferguson" value={coach} onChange={e => setCoach(e.target.value)} required />
            </div>

            <div className="mt-10 flex justify-end space-x-4 pt-6 border-t border-gray-50">
              <button type="button" onClick={onClose} className="bg-white border border-gray-200 text-gray-700 font-semibold py-2.5 px-5 rounded-xl hover:bg-gray-50 transition-all duration-200">
                Cancel
              </button>
              <button type="submit" className="bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-semibold py-2.5 px-5 rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-200 transform active:scale-95">
                Add Group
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

const XIcon = ({ className = "w-6 h-6" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;

export default AddGroupModal;