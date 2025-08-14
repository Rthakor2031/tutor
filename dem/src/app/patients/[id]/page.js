'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import PatientForm from '@/components/PatientForm';
import { useSupabasePatient } from '@/hooks/useSupabasePatients';
import { Loader, ArrowLeft } from 'lucide-react';

function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { patient, loading, error } = useSupabasePatient(params.id);
  
  if (loading) {
    return (
      <div className="container mx-auto p-6 flex justify-center items-center min-h-[50vh]">
        <div className="flex flex-col items-center">
          <Loader size={36} className="animate-spin text-blue-500 mb-4" />
          <p>Loading patient data...</p>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="container mx-auto p-6">
        <div className="bg-red-50 text-red-600 p-4 rounded-md mb-4">
          Error loading patient: {error}
        </div>
        <button 
          onClick={() => router.push('/patients')} 
          className="flex items-center text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={16} className="mr-1" /> Back to patients
        </button>
      </div>
    );
  }
  
  if (!patient) {
    return (
      <div className="container mx-auto p-6">
        <div className="bg-yellow-50 text-yellow-700 p-4 rounded-md mb-4">
          Patient not found
        </div>
        <button 
          onClick={() => router.push('/patients')} 
          className="flex items-center text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={16} className="mr-1" /> Back to patients
        </button>
      </div>
    );
  }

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
          <h1 className="text-2xl font-bold">Edit Patient</h1>
          <p className="text-gray-600">Update patient information</p>
        </div>
      </div>
      
      <PatientForm patient={patient} />
    </div>
  );
}

export default function ProtectedPatientDetailPage() {
  return (
    <ProtectedRoute>
      <PatientDetailPage />
    </ProtectedRoute>
  );
}