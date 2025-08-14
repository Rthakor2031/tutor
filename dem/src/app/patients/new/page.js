'use client';

import React from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import PatientForm from '@/components/PatientForm';

function NewPatientPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Add New Patient</h1>
        <p className="text-gray-600">Fill in the patient details below</p>
      </div>
      
      <PatientForm />
    </div>
  );
}

export default function ProtectedNewPatientPage() {
  return (
    <ProtectedRoute>
      <NewPatientPage />
    </ProtectedRoute>
  );
}