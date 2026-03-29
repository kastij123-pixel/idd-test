'use client';

import { Search, Bell, Mail } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

export function DashboardTopBar() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
      {/* Search Bar */}
      <div className="flex-1 max-w-md hidden sm:flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent outline-none text-sm w-full"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 ml-auto">
        {/* Mail Icon */}
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Mail size={20} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Bell Icon */}
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 hover:bg-gray-100 rounded-lg px-2 py-1 transition-colors"
          >
            <Image
              src="/placeholder-user.jpg"
              alt="User"
              width={32}
              height={32}
              className="rounded-full"
            />
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-gray-900">Joyce Manuel</p>
              <p className="text-xs text-gray-500">HR Manager</p>
            </div>
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
              <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm">
                Profile
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm">
                Settings
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm border-t border-gray-200 text-red-600">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
