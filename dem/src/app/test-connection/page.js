'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

export default function TestConnection() {
  const { user } = useAuth();
  const [connectionStatus, setConnectionStatus] = useState('Checking...');
  const [error, setError] = useState(null);
  const [authStatus, setAuthStatus] = useState('Not authenticated');

  useEffect(() => {
    // Test Supabase connection
    const testConnection = async () => {
      try {
        // Simple query to test connection
        const { data, error } = await supabase.from('patients').select('count').limit(1);
        
        if (error) throw error;
        
        setConnectionStatus('Connected to Supabase successfully!');
      } catch (err) {
        console.error('Connection error:', err);
        setConnectionStatus('Failed to connect to Supabase');
        setError(err.message);
      }
    };

    testConnection();
  }, []);

  useEffect(() => {
    if (user) {
      setAuthStatus(`Authenticated as ${user.email}`);
    } else {
      setAuthStatus('Not authenticated');
    }
  }, [user]);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Supabase Connection Test</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Connection Status</h2>
        <div className="mb-4">
          <p className={`font-medium ${connectionStatus.includes('Failed') ? 'text-red-500' : 'text-green-500'}`}>
            {connectionStatus}
          </p>
          {error && (
            <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded">
              <p className="text-red-700">{error}</p>
            </div>
          )}
        </div>

        <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded">
          <p className="text-sm text-gray-600">
            Make sure you've set the correct Supabase URL and API keys in your .env.local file.
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Authentication Status</h2>
        <p className={`font-medium ${user ? 'text-green-500' : 'text-yellow-500'}`}>
          {authStatus}
        </p>
        
        {!user && (
          <div className="mt-4">
            <p className="mb-2">You are not authenticated. Please sign in to test the full functionality.</p>
            <a 
              href="/login" 
              className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Go to Login
            </a>
          </div>
        )}

        {user && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded">
            <h3 className="font-medium text-green-700 mb-2">User Information</h3>
            <pre className="text-sm bg-gray-100 p-2 rounded overflow-x-auto">
              {JSON.stringify(user, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}