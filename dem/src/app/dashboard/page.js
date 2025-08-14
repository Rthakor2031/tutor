'use client';

import React from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { user, signOut } = useAuth();

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          onClick={signOut}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Sign Out
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Welcome, {user?.email}</h2>
        <p className="mb-4">You are now signed in to the Patient Management System.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <DashboardCard 
            title="Patients" 
            count="0" 
            link="/patients" 
            color="bg-blue-500"
          />
          <DashboardCard 
            title="Reminders" 
            count="0" 
            link="/reminders" 
            color="bg-green-500"
          />
          <DashboardCard 
            title="Reports" 
            count="0" 
            link="/reports" 
            color="bg-purple-500"
          />
        </div>
      </div>
    </div>
  );
}

function DashboardCard({ title, count, link, color }) {
  return (
    <a 
      href={link}
      className="block p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className={`${color} w-12 h-12 rounded-full flex items-center justify-center mb-4`}>
        <span className="text-white text-xl font-bold">{count}</span>
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-600">View all {title.toLowerCase()}</p>
    </a>
  );
}