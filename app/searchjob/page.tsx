'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users, ChevronRight, Search, MapPin, Heart, ChevronDown, ArrowLeft } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useEffect, useState } from 'react';


const jobResults = [
  {
    id: 1,
    title: 'Nurse',
    company: 'Slad Healthcare',
    location: 'State and Country',
    salary: '$2,000.00 - $5,000.00',
    posted: '10 min ago',
    avatar: 'S',
    bgColor: 'bg-gray-900',
  },
  {
    id: 2,
    title: 'Nurse',
    company: 'VW Company',
    location: 'State and Country',
    salary: '$2,000.00 - $5,000.00',
    posted: '10 min ago',
    avatar: 'V',
    bgColor: 'bg-blue-500',
  },
  {
    id: 3,
    title: 'Nurse',
    company: 'Volkswagen',
    location: 'State and Country',
    salary: '$2,000.00 - $5,000.00',
    posted: '10 min ago',
    avatar: 'V',
    bgColor: 'bg-blue-500',
  },
  {
    id: 4,
    title: 'Nurse',
    company: 'Turquoise Inc',
    location: 'State and Country',
    salary: '$2,000.00 - $5,000.00',
    posted: '10 min ago',
    avatar: 'T',
    bgColor: 'bg-cyan-400',
  },
  {
    id: 5,
    title: 'Nurse',
    company: 'Amazon',
    location: 'State and Country',
    salary: '$2,000.00 - $5,000.00',
    posted: '10 min ago',
    avatar: 'A',
    bgColor: 'bg-yellow-600',
  },
  {
    id: 6,
    title: 'Direct Support Professional',
    company: 'Red Square Corp',
    location: 'State and Country',
    salary: '$2,000.00 - $5,000.00',
    posted: '10 min ago',
    avatar: 'R',
    bgColor: 'bg-red-500',
  },
];

const popularCompanies = ['Twitter', 'Microsoft', 'Apple', 'Facebook'];

export default function SearchJob() {



  const [favorites, setFavorites] = useState<number[]>([]);
  const [expandedFilters, setExpandedFilters] = useState({
    employment: true,
    experience: false,
    location: false,
  });

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const toggleFilter = (filter: string) => {
    setExpandedFilters((prev) => ({
      ...prev,
      [filter]: !prev[filter],
    }));
  };



    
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
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      {/* Main Content */}
      <div className="flex-1">
        {/* Header Section */}
        <section className="bg-white border-b border-gray-200 py-6 sm:py-8 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 text-sm">
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                Find your <span className="text-blue-600">dream companies</span>
              </h1>
              <p className="text-gray-600 text-sm sm:text-base">
                Find the dream companies you dream work for
              </p>
            </div>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 max-w-3xl mx-auto mb-4">
              <div className="flex-1 flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                <Search size={20} className="text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="type a job title"
                  className="flex-1 outline-none text-gray-700 placeholder:text-gray-400 text-sm sm:text-base"
                />
              </div>
              <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 sm:px-4 py-2 sm:py-3 flex-shrink-0">
                <MapPin size={20} className="text-gray-400" />
                <select className="outline-none text-gray-700 bg-white text-sm sm:text-base">
                  <option>France, Italy</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                </select>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap flex-shrink-0 text-sm sm:text-base">
                Search
              </Button>
            </div>

            {/* Popular Companies */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600">
              <span>Popular:</span>
              {popularCompanies.map((company) => (
                <span key={company} className="text-gray-600">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Jobs Section with Sidebar */}
        <section className="py-8 sm:py-12 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
              {/* Sidebar Filters */}
              <div className="lg:col-span-1">
                <div className="space-y-6">
                  {/* Type of Employment */}
                  <div>
                    <button
                      onClick={() => toggleFilter('employment')}
                      className="flex items-center justify-between w-full mb-4"
                    >
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                        Type of employment
                      </h3>
                      <ChevronDown
                        size={18}
                        className={`text-gray-600 transition-transform ${
                          expandedFilters.employment ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expandedFilters.employment && (
                      <ul className="space-y-3">
                        {['Full-Time', 'Part-Time', 'Internship', 'Remote'].map((type) => (
                          <li key={type} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id={type}
                              className="rounded border-gray-300 cursor-pointer"
                            />
                            <label
                              htmlFor={type}
                              className="text-gray-700 text-xs sm:text-sm cursor-pointer flex-1"
                            >
                              {type}
                            </label>
                            <span className="text-blue-600 text-xs">2K</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Experience Level */}
                  <div className="border-t border-gray-200 pt-6">
                    <button
                      onClick={() => toggleFilter('experience')}
                      className="flex items-center justify-between w-full mb-4"
                    >
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                        Experience level
                      </h3>
                      <ChevronDown
                        size={18}
                        className={`text-gray-600 transition-transform ${
                          expandedFilters.experience ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expandedFilters.experience && (
                      <ul className="space-y-3">
                        {['Entry/Junior', 'Mid-level', 'Senior'].map((level) => (
                          <li key={level} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id={level}
                              className="rounded border-gray-300 cursor-pointer"
                            />
                            <label
                              htmlFor={level}
                              className="text-gray-700 text-xs sm:text-sm cursor-pointer flex-1"
                            >
                              {level}
                            </label>
                            <span className="text-blue-600 text-xs">2K</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Location */}
                  <div className="border-t border-gray-200 pt-6">
                    <button
                      onClick={() => toggleFilter('location')}
                      className="flex items-center justify-between w-full mb-4"
                    >
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                        Location
                      </h3>
                      <ChevronDown
                        size={18}
                        className={`text-gray-600 transition-transform ${
                          expandedFilters.location ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {expandedFilters.location && (
                      <ul className="space-y-3">
                        {['Full-Time', 'Full-Time', 'Full-Time', 'Full-Time', 'Full-Time', 'Full-Time'].map(
                          (_, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                id={`location-${idx}`}
                                className="rounded border-gray-300 cursor-pointer"
                              />
                              <label
                                htmlFor={`location-${idx}`}
                                className="text-gray-700 text-xs sm:text-sm cursor-pointer flex-1"
                              >
                                Full-Time
                              </label>
                              <span className="text-blue-600 text-xs">2K</span>
                            </li>
                          )
                        )}
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              {/* Job Listings */}
              <div className="lg:col-span-3">
                <div className="space-y-4">
                  {jobResults.map((job) => (
                    <div
                      key={job.id}
                      className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          {/* Avatar */}
                          <div
                            className={`${job.bgColor} text-white rounded-lg w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0 font-bold text-lg sm:text-2xl`}
                          >
                            {job.avatar}
                          </div>

                          {/* Job Info */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
                              {job.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600 mb-3">
                              {job.company}
                            </p>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-2">
                              <div className="flex items-center gap-1">
                                <MapPin size={16} />
                                {job.location}
                              </div>
                              <div>{job.salary}</div>
                            </div>
                            <p className="text-xs text-gray-500">Posted {job.posted}</p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 flex-shrink-0">
                          <button
                            onClick={() => toggleFavorite(job.id)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <Heart
                              size={20}
                              className={
                                favorites.includes(job.id)
                                  ? 'fill-red-500 text-red-500'
                                  : 'text-gray-400'
                              }
                            />
                          </button>
                          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                            <Link href="/companyprofile" className="w-full sm:w-auto">
                              <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-2 w-full whitespace-nowrap">
                                Company Profile
                              </Button>
                            </Link>
                            <Link href="/jobdescription" className="w-full sm:w-auto">
                              <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-2 w-full whitespace-nowrap">
                                Job Details
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
