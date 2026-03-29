'use client';

import { EmployerSidebar } from '@/components/EmployerSidebar';
import { EmployerDashboardHeader } from '@/components/EmployerDashboardHeader';
import { MessageSquare } from 'lucide-react';

export default function MessagesPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <div className="hidden sm:flex">
        <EmployerSidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <EmployerDashboardHeader />

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-8">
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <MessageSquare size={48} className="mx-auto text-gray-400 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Messages</h2>
                <p className="text-gray-600">No messages yet. Start a conversation with candidates.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
