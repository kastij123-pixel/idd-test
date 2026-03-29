'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users, ChevronRight, Search } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useEffect, useState } from 'react';

const categories = [
  { id: 1, title: 'Direct Support', roles: '32 roles' },
  { id: 2, title: 'Clinical / Professional', roles: '7 roles' },
  { id: 3, title: 'Registered Nurse', roles: '15 roles' },
  { id: 4, title: 'Administrative', roles: '24 roles' },
  { id: 5, title: 'Administrative', roles: '24 roles' },
  { id: 6, title: 'Administrative', roles: '10 roles' },
  { id: 7, title: 'Quality Improvement Specialist', roles: '' },
];

const featuredJobs = [
  { id: 1, title: 'Direct Support Professional', available: '100 available jobs' },
  { id: 2, title: 'Host Home Provider', available: '100 available jobs' },
  { id: 3, title: 'House keeper', available: '100 available jobs' },
  { id: 4, title: 'Registered Nurse', available: '100 available jobs' },
  { id: 5, title: 'Program Manager', available: '100 available jobs' },
  { id: 6, title: 'Administrative Support Staff', available: '100 available jobs' },
  { id: 7, title: 'Training & Compliance Specialist', available: '100 available jobs' },
  { id: 8, title: 'Surgeon', available: '100 available jobs' },
];



export default function Home() {
  
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://idd-job-backend.onrender.com/api/v1/jobs');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
 console.log('Fetched data:', data);


 
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gray-50 py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 sm:mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-2 sm:mb-4 text-balance">
              Discover over
              <br />
              <span className="text-blue-600">10,000+ Health Jobs</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              The first global platform for health job seekers
            </p>
          </div>

          {/* Search Bar - Centered */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 max-w-2xl mx-auto">
            <div className="flex-1 flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
              <Search size={20} className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="type a job title"
                className="flex-1 outline-none text-gray-700 placeholder:text-gray-400 text-sm sm:text-base"
              />
            </div>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3 flex-shrink-0">
              <Users size={20} className="text-gray-400" />
              <select className="outline-none text-gray-700 bg-white text-sm sm:text-base">
                <option>USA</option>
                <option>France, Italy</option>
                <option>United States</option>
                <option>United Kingdom</option>
              </select>
            </div>
            <Link href="/searchjob" className="flex-shrink-0">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap w-full sm:w-auto">
                Search my job
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Explore by Category */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 sm:mb-12">Explore by category</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((category) => (
              <Link key={category.id} href="/searchjob">
                <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <Users size={32} className="text-blue-600 mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    {category.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">{category.roles}</p>
                    <ChevronRight size={20} className="text-gray-400" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Featured <span className="text-blue-600">Jobs</span>
            </h2>
            <Link href="/searchjob">
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 whitespace-nowrap">
                View all
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredJobs.map((job) => (
              <Link key={job.id} href="/searchjob">
                <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <Users size={32} className="text-blue-600 mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                    {job.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">{job.available}</p>
                    <ChevronRight size={20} className="text-gray-400" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4 text-balance">
                Want to Hire? Start posting jobs today
              </h2>
              <p className="text-blue-100 mb-6 sm:mb-8 text-sm sm:text-base">Start posting jobs right away</p>
              <Link href="/postjob">
                <Button className="bg-white text-blue-600 hover:bg-gray-100">
                  Get started
                </Button>
              </Link>
            </div>
            <div className="hidden md:block overflow-x-auto">
              <div className="bg-white rounded-lg p-4 sm:p-6 shadow-xl">
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded p-4">
                    <p className="text-sm font-semibold text-gray-900">Dashboard Overview</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-blue-100 rounded p-3 text-center">
                      <p className="text-2xl font-bold text-blue-600">76</p>
                      <p className="text-xs text-gray-600">Posted</p>
                    </div>
                    <div className="bg-green-100 rounded p-3 text-center">
                      <p className="text-2xl font-bold text-green-600">3</p>
                      <p className="text-xs text-gray-600">Active</p>
                    </div>
                    <div className="bg-orange-100 rounded p-3 text-center">
                      <p className="text-2xl font-bold text-orange-600">24</p>
                      <p className="text-xs text-gray-600">Pending</p>
                    </div>
                  </div>
                  <div className="h-24 bg-gray-100 rounded flex items-end justify-center gap-1 p-2">
                    {[40, 60, 50, 80, 70, 90, 65].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-blue-600 rounded-t"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-gray-600">Total Applications</p>
                      <p className="text-lg font-bold text-gray-900">2,342</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Success Rate</p>
                      <p className="text-lg font-bold text-gray-900">67%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

