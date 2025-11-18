
import React, { useState } from 'react';
import { api } from '../services/api';

interface RegisterProps {
  onRegisterSuccess: (email: string) => void;
  onNavigateToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegisterSuccess, onNavigateToLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    surname: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.register(formData);
      onRegisterSuccess(formData.email);
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/50">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Create Account</h1>
          <p className="text-text-secondary mt-2">Join Bunyodkor Academy CRM</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm flex items-center">
             {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First Name"
              required
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-bunyodkor-blue outline-none"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
             <input
              type="text"
              placeholder="Surname"
              required
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-bunyodkor-blue outline-none"
              value={formData.surname}
              onChange={(e) => setFormData({...formData, surname: e.target.value})}
            />
          </div>
          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-bunyodkor-blue outline-none"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-bunyodkor-blue outline-none"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-bold rounded-xl shadow-lg transition-all disabled:opacity-70"
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
           Already have an account?{' '}
           <button onClick={onNavigateToLogin} className="text-bunyodkor-blue font-semibold hover:underline">Sign In</button>
        </div>
      </div>
    </div>
  );
};

export default Register;
