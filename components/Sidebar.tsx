import React from 'react';
import type { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, isOpen, setIsOpen }) => {
  
  const navItems: { name: Page; icon: React.ReactElement }[] = [
    { name: 'Dashboard', icon: <HomeIcon /> },
    { name: 'Students', icon: <UsersIcon /> },
    { name: 'Groups', icon: <CollectionIcon /> },
    { name: 'Payments', icon: <CreditCardIcon /> },
    { name: 'StudentPortal', icon: <UserCircleIcon /> },
  ];

  const NavLink: React.FC<{item: {name: Page, icon: React.ReactElement}}> = ({ item }) => {
    const isActive = currentPage === item.name;
    return (
      <button
        onClick={() => setCurrentPage(item.name)}
        className={`flex items-center w-full px-4 py-3.5 text-sm font-medium transition-all duration-200 rounded-xl mb-1 ${
          isActive
            ? 'bg-white/10 text-white shadow-inner'
            : 'text-blue-100 hover:bg-white/5 hover:text-white'
        }`}
      >
        <span className={`w-5 h-5 mr-3 ${isActive ? 'text-bunyodkor-yellow' : 'text-blue-300'}`}>{item.icon}</span>
        <span>{item.name === 'StudentPortal' ? 'Student Portal' : item.name}</span>
        {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-bunyodkor-yellow shadow-[0_0_8px_rgba(255,209,0,0.8)]"></div>}
      </button>
    );
  };
  
  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      ></div>
      <aside className={`w-72 flex-shrink-0 bg-gradient-to-b from-bunyodkor-blue to-bunyodkor-dark text-white flex flex-col p-5 fixed inset-y-0 left-0 z-40 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-out shadow-xl`}>
        <div className="flex items-center mb-10 px-2 pt-2">
           <div className="bg-white/10 p-2 rounded-xl">
              <svg className="w-8 h-8 text-bunyodkor-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a10 10 0 00-9.4 13.57l5.9 5.9a10 10 0 0013.57 0l5.9-5.9A10 10 0 0012 2zm-1.06 9.54L9 13.5l1.06 1.06L12 12.5l1.94 1.94L15 13.5l-1.94-1.94L15 9.5l-1.06-1.06L12 10.5l-1.94-1.94L9 9.5l1.94 1.94z" />
              </svg>
           </div>
          <div className="ml-3">
              <h1 className="text-lg font-bold tracking-wide">Bunyodkor</h1>
              <p className="text-xs text-blue-200 font-medium opacity-80">Academy CRM</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems.map(item => <NavLink key={item.name} item={item} />)}
        </nav>
        <div className="mt-auto pt-6 border-t border-white/10">
            <div className="text-xs text-blue-200/60 text-center">
                <p>&copy; {new Date().getFullYear()} Bunyodkor FC</p>
                <p className="mt-1">v1.2.0</p>
            </div>
        </div>
      </aside>
    </>
  );
};


// Icons
const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-6-6h6a6 6 0 006 6" />
  </svg>
);
const CollectionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v2m14 0a2 2 0 002 2m0 0V9a2 2 0 01-2-2m-2 11v-2a2 2 0 00-2-2H7a2 2 0 00-2 2v2" />
  </svg>
);
const CreditCardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);
const UserCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export default Sidebar;