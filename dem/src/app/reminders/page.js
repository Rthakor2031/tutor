'use client';

import React, { useState } from 'react';
import { useSupabaseReminders } from '@/hooks/useSupabaseReminders';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Plus, Search, Edit, Trash2, Loader, Calendar, Bell, Check } from 'lucide-react';

function RemindersPage() {
  const [page, setPage] = useState(0);
  const [limit] = useState(10);
  const { reminders, loading, error, count, updateReminder, deleteReminder } = useSupabaseReminders({
    limit,
    page
  });

  const handleMarkComplete = async (id) => {
    const result = await updateReminder(id, { status: 'completed', completed_at: new Date().toISOString() });
    if (!result.success) {
      alert(`Failed to update: ${result.error}`);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this reminder?')) {
      const result = await deleteReminder(id);
      if (!result.success) {
        alert(`Failed to delete: ${result.error}`);
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const totalPages = Math.ceil(count / limit);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Reminders</h1>
        <a 
          href="/reminders/new" 
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center"
        >
          <Plus size={18} className="mr-2" />
          Add Reminder
        </a>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader size={24} className="animate-spin text-blue-500" />
            <span className="ml-2">Loading reminders...</span>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-500 p-4 rounded-md">
            Error loading reminders: {error}
          </div>
        ) : reminders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No reminders found. Add your first reminder to get started.
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Due Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Patient
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {reminders.map((reminder) => (
                    <tr key={reminder.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900 flex items-center">
                          <Bell size={16} className="mr-2 text-blue-500" />
                          {reminder.title}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-2 text-gray-400" />
                          {formatDate(reminder.due_date)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        {reminder.follow_ups?.patient_name || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${reminder.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                          {reminder.status || 'pending'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        {reminder.status !== 'completed' && (
                          <button
                            onClick={() => handleMarkComplete(reminder.id)}
                            className="text-green-600 hover:text-green-900 mr-3"
                            title="Mark as completed"
                          >
                            <Check size={18} className="inline" />
                          </button>
                        )}
                        <a 
                          href={`/reminders/${reminder.id}`}
                          className="text-blue-600 hover:text-blue-900 mr-3"
                        >
                          <Edit size={18} className="inline" />
                        </a>
                        <button
                          onClick={() => handleDelete(reminder.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 size={18} className="inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-6">
                <div className="text-sm text-gray-500">
                  Showing {page * limit + 1} to {Math.min((page + 1) * limit, count)} of {count} reminders
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setPage(Math.max(0, page - 1))}
                    disabled={page === 0}
                    className={`px-3 py-1 rounded ${page === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                    disabled={page >= totalPages - 1}
                    className={`px-3 py-1 rounded ${page >= totalPages - 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function ProtectedRemindersPage() {
  return (
    <ProtectedRoute>
      <RemindersPage />
    </ProtectedRoute>
  );
}