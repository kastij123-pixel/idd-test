'use client';

import { EmployerSidebar } from '@/components/EmployerSidebar';
import { EmployerDashboardHeader } from '@/components/EmployerDashboardHeader';
import { Building2 } from 'lucide-react';

export default function CompaniesPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <div className="hidden sm:flex">
        <EmployerSidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <EmployerDashboardHeader />

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Browse Companies</h1>
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <Building2 size={48} className="mx-auto text-gray-400 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Companies</h2>
                <p className="text-gray-600">Explore companies and their job openings.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
