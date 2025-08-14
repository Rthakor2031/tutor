'use client';

import React from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import ReminderForm from '@/components/ReminderForm';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

function NewReminderPage() {
  const router = useRouter();
  
  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => router.back()} 
          className="mr-4 p-2 rounded-full hover:bg-gray-100"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold">New Reminder</h1>
          <p className="text-gray-600">Create a new reminder</p>
        </div>
      </div>
      
      <ReminderForm />
    </div>
  );
}

export default function ProtectedNewReminderPage() {
  return (
    <ProtectedRoute>
      <NewReminderPage />
    </ProtectedRoute>
  );
}