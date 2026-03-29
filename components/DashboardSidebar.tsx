'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Search,
  Building2,
  User,
  Settings,
  HelpCircle,
  LogOut,
} from 'lucide-react';

export function DashboardSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/employerdashboard' },
    { icon: MessageSquare, label: 'Messages', href: '/employerdashboard/messages', badge: 1 },
    { icon: FileText, label: 'My Applications', href: '/employerdashboard/applications' },
    { icon: Search, label: 'Find Jobs', href: '/employerdashboard/find-jobs' },
    { icon: Building2, label: 'Browse Companies', href: '/employerdashboard/companies' },
    { icon: User, label: 'My Public Profile', href: '/employerdashboard/profile' },
  ];

  const settingsItems = [
    { icon: Settings, label: 'Settings', href: '/employerdashboard/settings' },
    { icon: HelpCircle, label: 'Help Center', href: '/employerdashboard/help' },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <aside className="w-full sm:w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Logo */}
      <div className="hidden sm:flex items-center gap-2 px-6 py-4 border-b border-gray-200">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
          IJ
        </div>
        <span className="font-bold text-lg text-gray-900">IDD Jobs</span>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto px-3 sm:px-0 py-4">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  active
                    ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon size={20} />
                <span className="hidden sm:inline text-sm font-medium">{item.label}</span>
                {item.badge && (
                  <span className="ml-auto hidden sm:flex items-center justify-center w-6 h-6 bg-red-500 text-white text-xs rounded-full font-bold">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Settings Section */}
        <div className="mt-8">
          <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 hidden sm:block">
            Settings
          </p>
          <div className="space-y-1">
            {settingsItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={20} />
                  <span className="hidden sm:inline text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* User Profile */}
      <div className="border-t border-gray-200 p-3 sm:p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div className="hidden sm:block flex-1">
            <p className="text-sm font-semibold text-gray-900">{user?.fullName || 'User'}</p>
            <p className="text-xs text-gray-500">{user?.email || 'user@email.com'}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-red-50 rounded-lg transition-colors text-sm"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </aside>
  );
}
