
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Groups from './components/Groups';
import Payments from './components/Payments';
import StudentPortal from './components/StudentPortal';
import Login from './components/Login';
import Register from './components/Register';
import VerifyEmail from './components/VerifyEmail';
import { api } from './services/api';
import type { Page, ApiStudent, ApiGroup, ApiPayment } from './types';

type AuthState = 'login' | 'register' | 'verify' | 'authenticated';

const App: React.FC = () => {
  const [authState, setAuthState] = useState<AuthState>(() => {
      return localStorage.getItem('access_token') ? 'authenticated' : 'login';
  });
  const [pendingEmail, setPendingEmail] = useState('');

  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [students, setStudents] = useState<ApiStudent[]>([]);
  const [groups, setGroups] = useState<ApiGroup[]>([]);
  const [payments, setPayments] = useState<ApiPayment[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [groupsData, studentsData] = await Promise.all([
        api.getGroups(),
        api.getStudents()
      ]);
      
      // Transform API data to include UI specific mocks
      const transformedGroups = groupsData.groups.map((g: any) => ({
          ...g,
          // Mock UI data
          coach: 'Coach Name', 
          monthlyFee: 500000,
          studentIds: []
      }));

      const transformedStudents = studentsData.students.map((s: any) => ({
          ...s,
          // Mock UI data
          avatarUrl: `https://picsum.photos/seed/${s.id}/200`,
          contact: { phone: '998-90-XXX-XX-XX', email: `student${s.id}@example.com`, address: 'Tashkent' },
          performance: { goals: Math.floor(Math.random() * 20), assists: Math.floor(Math.random() * 15), attendance: 90 + Math.floor(Math.random() * 10) }
      }));
      
      // Map students to groups for UI counts
      transformedStudents.forEach((s: ApiStudent) => {
          const grp = transformedGroups.find((g: ApiGroup) => g.id === s.group_id);
          if (grp) grp.studentIds?.push(s.id);
      });

      setGroups(transformedGroups);
      setStudents(transformedStudents);
      
    } catch (error) {
      console.error("Failed to fetch data", error);
      if ((error as Error).message === 'Failed to fetch user' || (error as Error).message.includes('401')) {
          handleLogout();
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (authState === 'authenticated') {
      fetchData();
    }
  }, [authState]);

  const handleLogout = () => {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      setAuthState('login');
  };

  const handleAddStudent = async (newStudentData: any) => {
     try {
         await api.createStudent({
             full_name: newStudentData.name, // Map form 'name' to API 'full_name'
             year: new Date(newStudentData.dob).getFullYear(),
             group_id: newStudentData.groupId,
             is_active: newStudentData.status === 'Active'
         });
         fetchData(); // Refresh list
     } catch (e) {
         alert("Error adding student");
     }
  };

  const handleUpdateStudent = async (id: number, studentData: any) => {
      try {
          await api.updateStudent(id, studentData);
          fetchData();
      } catch (e) {
          alert("Error updating student");
      }
  }

  const handleAddGroup = async (groupData: any) => {
      try {
          await api.createGroup({
              name: groupData.name,
              description: `Coach: ${groupData.coach}`,
              is_active: true
          });
          fetchData();
      } catch (e) {
          alert("Error adding group");
      }
  };
  
  const handleAddStudentToGroup = async (studentId: number, groupId: number) => {
     try {
         await api.updateStudent(studentId, { group_id: groupId });
         fetchData();
     } catch (e) {
         alert("Error adding student to group");
     }
  };

  const handleRecordPayment = async (newPayment: any) => {
      try {
          await api.createPayment({
            student_id: newPayment.studentId,
            year: new Date(newPayment.dueDate).getFullYear(),
            month: new Date(newPayment.dueDate).getMonth() + 1,
            amount: newPayment.amount,
            payment_date: newPayment.date || new Date().toISOString().split('T')[0],
            status: newPayment.status,
            source: 'manual',
            transaction_id: `MANUAL-${Date.now()}`
          });
          alert("Payment recorded successfully");
          fetchData(); // Ideally this just invalidates specific cache
      } catch(e) {
          alert("Error recording payment");
      }
  };
  
  const handleGenerateInvoices = () => {
      alert("Auto-invoicing is handled by the backend scheduler.");
  };


  const renderContent = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard students={students} groups={groups} payments={payments} />;
      case 'Students':
        return <Students students={students} groups={groups} onAddStudent={handleAddStudent} onUpdateStudent={handleUpdateStudent} />;
      case 'Groups':
        return <Groups groups={groups} students={students} onAddGroup={handleAddGroup} onAddStudentToGroup={handleAddStudentToGroup} />;
      case 'Payments':
        return <Payments payments={payments} students={students} groups={groups} onRecordPayment={handleRecordPayment} onGenerateInvoices={handleGenerateInvoices} />;
      case 'StudentPortal':
        return <StudentPortal />;
      default:
        return <Dashboard students={students} groups={groups} payments={payments}/>;
    }
  };

  // Auth Routing
  if (authState === 'login') {
      return <Login onLoginSuccess={() => setAuthState('authenticated')} onNavigateToRegister={() => setAuthState('register')} />;
  }

  if (authState === 'register') {
      return <Register onRegisterSuccess={(email) => { setPendingEmail(email); setAuthState('verify'); }} onNavigateToLogin={() => setAuthState('login')} />;
  }

  if (authState === 'verify') {
      return <VerifyEmail email={pendingEmail} onVerifySuccess={() => setAuthState('authenticated')} />;
  }

  // Authenticated App
  const pageTitle = currentPage === 'StudentPortal' ? 'Student Portal' : currentPage;

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={(page) => {
          setCurrentPage(page);
          setIsSidebarOpen(false);
        }}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="md:hidden flex justify-between items-center bg-card p-4 border-b z-10">
          <button onClick={() => setIsSidebarOpen(true)} aria-label="Open sidebar">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="text-lg font-bold text-bunyodkor-blue">{pageTitle}</h1>
          <div className="w-6"></div>
        </header>
        <div className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-4 sm:p-6 lg:p-8">
            {isLoading ? (
                <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-bunyodkor-blue"></div>
                </div>
            ) : renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
