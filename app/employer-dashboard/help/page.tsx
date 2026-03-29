'use client';

import { EmployerSidebar } from '@/components/EmployerSidebar';
import { EmployerDashboardHeader } from '@/components/EmployerDashboardHeader';
import { HelpCircle } from 'lucide-react';

export default function HelpPage() {
  const faqs = [
    {
      question: 'How do I post a new job?',
      answer: 'Click on "Post Job" button in the header and fill in the job details form. You can save it as draft or publish immediately.',
    },
    {
      question: 'How do I manage applications?',
      answer: 'Go to "My Applications" section to view and manage all incoming applications from candidates.',
    },
    {
      question: 'Can I edit a posted job?',
      answer: 'Yes, you can edit any of your posted jobs from the dashboard. Click on the job and make your changes.',
    },
    {
      question: 'How do I contact a candidate?',
      answer: 'You can send messages to candidates directly from their application. Use the messaging feature to communicate.',
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="hidden sm:flex">
        <EmployerSidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <EmployerDashboardHeader />

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto p-4 sm:p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Help Center</h1>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-blue-50 rounded-lg border border-blue-200 p-8 text-center">
              <HelpCircle size={48} className="mx-auto text-blue-600 mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Need more help?</h2>
              <p className="text-gray-600 mb-4">Contact our support team for assistance with your account.</p>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
