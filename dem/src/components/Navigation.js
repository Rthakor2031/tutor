'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut, User, Home, Calendar, Users, FileText, Settings } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const isActive = (path) => {
    return pathname === path;
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <Home size={20} /> },
    { name: 'Patients', path: '/patients', icon: <Users size={20} /> },
    { name: 'Reminders', path: '/reminders', icon: <Calendar size={20} /> },
    { name: 'Reports', path: '/reports', icon: <FileText size={20} /> },
    { name: 'Test Connection', path: '/test-connection', icon: <Settings size={20} /> },
  ];

  if (!user) {
    return null;
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="text-xl font-bold text-blue-600">
              Tutor DEM
            </Link>
            
            <div className="hidden md:flex space-x-4 ml-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center px-3 py-2 rounded-md ${isActive(item.path) 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  <span className="mr-2">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {user && (
              <div className="flex items-center">
                <div className="hidden md:block mr-4">
                  <div className="text-sm text-gray-700">
                    Signed in as:
                  </div>
                  <div className="font-medium truncate max-w-[200px]">
                    {user.email}
                  </div>
                </div>
                
                <button
                  onClick={signOut}
                  className="flex items-center px-3 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                >
                  <LogOut size={18} className="mr-2" />
                  <span className="hidden md:inline">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div className="md:hidden border-t">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center justify-center py-2 ${isActive(item.path) 
                ? 'text-blue-700' 
                : 'text-gray-600'}`}
            >
              <div>{item.icon}</div>
              <span className="text-xs mt-1">{item.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}