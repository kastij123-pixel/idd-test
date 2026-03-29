'use client';

import { DashboardSidebar } from '@/components/DashboardSidebar';
import { DashboardTopBar } from '@/components/DashboardTopBar';
import { FileText } from 'lucide-react';

export default function ApplicationsPage() {
  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-50">
      <div className="hidden lg:block lg:w-64 overflow-y-auto flex-shrink-0">
        <DashboardSidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardTopBar />

        <div className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <FileText size={32} className="text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center shadow-sm">
              <p className="text-gray-600">Applications feature coming soon</p>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
