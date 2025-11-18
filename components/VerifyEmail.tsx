
import React, { useState } from 'react';
import { api } from '../services/api';

interface VerifyEmailProps {
  email: string;
  onVerifySuccess: () => void;
}

const VerifyEmail: React.FC<VerifyEmailProps> = ({ email, onVerifySuccess }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.verifyEmail(email, code);
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      onVerifySuccess();
    } catch (err) {
      setError('Invalid verification code.');
    } finally {
      setLoading(false);
    }
  };

  // Mock resend function - in real app would call api.resendCode(email)
  const handleResend = () => {
     alert(`Verification code resent to ${email}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/50 text-center">
        <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-bunyodkor-blue mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Verify Your Email</h2>
            <p className="text-gray-500 mt-2">We sent a code to <span className="font-medium text-gray-700">{email}</span></p>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            maxLength={6}
            placeholder="Enter 4-digit code"
            className="w-full text-center text-2xl tracking-widest py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-bunyodkor-blue outline-none font-mono"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-bunyodkor-blue hover:bg-bunyodkor-dark text-white font-bold rounded-xl shadow-lg transition-all"
          >
            {loading ? 'Verifying...' : 'Verify Account'}
          </button>
        </form>
        
        <div className="mt-6 text-sm text-gray-500">
            Didn't receive code? <button onClick={handleResend} className="text-bunyodkor-blue font-semibold hover:underline">Resend</button>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
