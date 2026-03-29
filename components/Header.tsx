'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between md:justify-center md:gap-12">
        {/* Logo */}
        <Link href="/" className="text-lg sm:text-xl font-bold text-blue-600 whitespace-nowrap">
          IDD LOGO
        </Link>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 flex-1 justify-center">
          <Link href="/searchjob" className="hover:text-blue-600 transition-colors whitespace-nowrap">
            Find Jobs
          </Link>
          <Link href="/" className="hover:text-blue-600 transition-colors whitespace-nowrap">
            Job categories
          </Link>
        </nav>

        {/* Right side buttons */}
        <div className="flex items-center gap-2 sm:gap-4 ml-auto md:ml-0">
          <Link href="/login">
            <Button variant="ghost" className="text-blue-600 hover:bg-blue-50 text-sm sm:text-base px-2 sm:px-4">
              Login
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="ghost" className="text-blue-600 hover:bg-blue-50 text-sm sm:text-base px-2 sm:px-4">
              Sign Up
            </Button>
          </Link>
          <Link href="/employerdashboard">
            <Button variant="ghost" className="text-blue-600 hover:bg-blue-50 text-sm sm:text-base px-2 sm:px-4">
              Dashboard
            </Button>
          </Link>
          <Link href="/postjob">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base px-3 sm:px-6">
              Post Job
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
