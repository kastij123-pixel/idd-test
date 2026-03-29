'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Briefcase, MapPin, DollarSign, Clock } from 'lucide-react';

export default function PostJobPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <div className="flex-1 px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">Post a New Job</h1>
            <p className="text-sm sm:text-base text-gray-600">
              Fill out the form below to post a new job listing on IDD Job Platform
            </p>
          </div>

          <form className="space-y-6 sm:space-y-8 bg-white border border-gray-200 rounded-lg p-4 sm:p-8">
            {/* Job Title */}
            <div>
              <label htmlFor="title" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Job Title
              </label>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                <Briefcase size={20} className="text-gray-400 flex-shrink-0" />
                <input
                  id="title"
                  type="text"
                  placeholder="e.g., Senior Nurse, Program Manager"
                  className="flex-1 bg-gray-50 outline-none text-gray-700 placeholder:text-gray-400 text-sm"
                />
              </div>
            </div>

            {/* Job Description */}
            <div>
              <label htmlFor="description" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Job Description
              </label>
              <textarea
                id="description"
                placeholder="Describe the job responsibilities, requirements, and benefits..."
                rows={6}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3 outline-none text-gray-700 placeholder:text-gray-400 text-sm"
              />
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                <MapPin size={20} className="text-gray-400 flex-shrink-0" />
                <select
                  id="location"
                  className="flex-1 bg-gray-50 outline-none text-gray-700 text-sm"
                >
                  <option>France, Italy</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Germany</option>
                  <option>Spain</option>
                </select>
              </div>
            </div>

            {/* Salary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label htmlFor="salary-min" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Salary Range (Min)
                </label>
                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                  <DollarSign size={20} className="text-gray-400 flex-shrink-0" />
                  <input
                    id="salary-min"
                    type="number"
                    placeholder="30,000"
                    className="flex-1 bg-gray-50 outline-none text-gray-700 placeholder:text-gray-400 text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="salary-max" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                  Salary Range (Max)
                </label>
                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                  <DollarSign size={20} className="text-gray-400 flex-shrink-0" />
                  <input
                    id="salary-max"
                    type="number"
                    placeholder="60,000"
                    className="flex-1 bg-gray-50 outline-none text-gray-700 placeholder:text-gray-400 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Job Type */}
            <div>
              <label htmlFor="type" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Job Type
              </label>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                <Clock size={20} className="text-gray-400 flex-shrink-0" />
                <select
                  id="type"
                  className="flex-1 bg-gray-50 outline-none text-gray-700 text-sm"
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Temporary</option>
                </select>
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Job Category
              </label>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                <Briefcase size={20} className="text-gray-400 flex-shrink-0" />
                <select
                  id="category"
                  className="flex-1 bg-gray-50 outline-none text-gray-700 text-sm"
                >
                  <option>Direct Support</option>
                  <option>Clinical / Professional</option>
                  <option>Registered Nurse</option>
                  <option>Administrative</option>
                  <option>Quality Improvement Specialist</option>
                </select>
              </div>
            </div>

            {/* Required Skills */}
            <div>
              <label htmlFor="skills" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Required Skills (comma separated)
              </label>
              <input
                id="skills"
                type="text"
                placeholder="e.g., Patient Care, Communication, Leadership"
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3 outline-none text-gray-700 placeholder:text-gray-400 text-sm"
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-3 sm:pt-4">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm">
                Post Job
              </Button>
              <Link href="/" className="flex-1 sm:flex-none">
                <Button variant="outline" className="border-gray-200 px-4 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm w-full sm:w-auto">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
