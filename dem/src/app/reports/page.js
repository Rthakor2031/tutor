'use client';

import React from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { BarChart, PieChart, Calendar, Users, Clock } from 'lucide-react';

function ReportsPage() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Reports</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <BarChart className="text-blue-500 mr-3" size={24} />
            <h2 className="text-xl font-semibold">Patient Statistics</h2>
          </div>
          <p className="text-gray-600 mb-4">View statistics about patient demographics, visits, and treatments.</p>
          <div className="bg-gray-100 p-8 rounded-md flex items-center justify-center">
            <p className="text-gray-500 italic">Patient statistics visualization will appear here</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <PieChart className="text-purple-500 mr-3" size={24} />
            <h2 className="text-xl font-semibold">Reminder Analytics</h2>
          </div>
          <p className="text-gray-600 mb-4">Track reminder completion rates and overdue statistics.</p>
          <div className="bg-gray-100 p-8 rounded-md flex items-center justify-center">
            <p className="text-gray-500 italic">Reminder analytics visualization will appear here</p>
          </div>
        </div>
      </div>
      
      <h2 className="text-xl font-semibold mb-4">Quick Reports</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="bg-white rounded-lg shadow-md p-4 hover:bg-blue-50 transition-colors flex items-center">
          <Calendar className="text-blue-500 mr-3" size={20} />
          <span>Monthly Patient Summary</span>
        </button>
        
        <button className="bg-white rounded-lg shadow-md p-4 hover:bg-blue-50 transition-colors flex items-center">
          <Users className="text-green-500 mr-3" size={20} />
          <span>Patient Demographics</span>
        </button>
        
        <button className="bg-white rounded-lg shadow-md p-4 hover:bg-blue-50 transition-colors flex items-center">
          <Clock className="text-orange-500 mr-3" size={20} />
          <span>Overdue Reminders</span>
        </button>
      </div>
      
      <div className="mt-8 bg-blue-50 p-4 rounded-md">
        <p className="text-blue-700">Note: This is a placeholder for the reports feature. In a complete implementation, this page would include data visualization components and downloadable reports.</p>
      </div>
    </div>
  );
}

export default function ProtectedReportsPage() {
  return (
    <ProtectedRoute>
      <ReportsPage />
    </ProtectedRoute>
  );
}