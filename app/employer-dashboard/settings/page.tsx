'use client';

import { EmployerSidebar } from '@/components/EmployerSidebar';
import { EmployerDashboardHeader } from '@/components/EmployerDashboardHeader';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <div className="hidden sm:flex">
        <EmployerSidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <EmployerDashboardHeader />

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto p-4 sm:p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-gray-700">Email notifications</span>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-gray-700">Application updates</span>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" className="rounded" />
                      <span className="text-gray-700">Weekly digest</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Privacy</h2>
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-gray-700">Public profile</span>
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-gray-700">Show company info</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
