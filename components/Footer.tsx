'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Instagram, Globe, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-base sm:text-lg font-bold mb-4">IDD Job Platform</h3>
            <p className="text-gray-400 text-xs sm:text-sm">
              Great platform for the job seeker that passionate about startups. Find your dream job easier.
            </p>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">About</h4>
            <ul className="space-y-2 text-gray-400 text-xs sm:text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Companies
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Advice
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Resources</h4>
            <ul className="space-y-2 text-gray-400 text-xs sm:text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  CSS
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Help Docs
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Guide
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Updates
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Get job notifications</h4>
            <p className="text-gray-400 text-xs sm:text-sm mb-4">
              The latest job news, articles, sent to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                type="email"
                placeholder="Email Address"
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 text-sm flex-1"
              />
              <Button className="bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap text-sm px-3 sm:px-4">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
            2025 IDD - Job Platform | All rights reserved
          </p>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-gray-400 hover:text-white transition-colors">
              <Facebook size={18} className="sm:w-5 sm:h-5" />
            </Link>
            <Link href="/" className="text-gray-400 hover:text-white transition-colors">
              <Instagram size={18} className="sm:w-5 sm:h-5" />
            </Link>
            <Link href="/" className="text-gray-400 hover:text-white transition-colors">
              <Globe size={18} className="sm:w-5 sm:h-5" />
            </Link>
            <Link href="/" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin size={18} className="sm:w-5 sm:h-5" />
            </Link>
            <Link href="/" className="text-gray-400 hover:text-white transition-colors">
              <Twitter size={18} className="sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
