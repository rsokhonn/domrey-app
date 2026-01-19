'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [role, setRole] = useState<UserRole>('customer');
  const [name, setName] = useState('');
  const [tableNumber, setTableNumber] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name) {
      alert('Please enter your name');
      return;
    }

    if (role === 'customer') {
      const table = parseInt(tableNumber);
      if (!table || table < 1) {
        alert('Please enter a valid table number');
        return;
      }
      login(name, role, table);
      router.push('/customer');
    } else {
      login(name, role);
      router.push('/cashier');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-2">
            Domrey Lounge
          </h1>
          <p className="text-gray-400 text-sm">Premium Experience Awaits</p>
        </div>

        {/* Login Form */}
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-3xl border border-yellow-900/30 p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Welcome</h2>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label className="block text-gray-400 text-sm mb-3">I am a</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('customer')}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    role === 'customer'
                      ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  Customer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('cashier')}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    role === 'cashier'
                      ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  Cashier
                </button>
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-gray-400 text-sm mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors"
              />
            </div>

            {/* Table Number (only for customers) */}
            {role === 'customer' && (
              <div>
                <label className="block text-gray-400 text-sm mb-2">
                  Table Number
                </label>
                <input
                  type="number"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  placeholder="Enter your table number"
                  min="1"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors"
                />
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-xl hover:from-yellow-600 hover:to-yellow-700 transition-all shadow-lg hover:shadow-yellow-500/50"
            >
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
