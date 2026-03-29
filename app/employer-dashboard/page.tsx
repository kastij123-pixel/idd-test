'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { apiClient } from '@/lib/api-client';
import { useRouter } from 'next/navigation';
import { EmployerSidebar } from '@/components/EmployerSidebar';
import { EmployerDashboardHeader } from '@/components/EmployerDashboardHeader';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Eye, FileText, Users, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';
import Image from 'next/image';

interface DashboardData {
  jobPostsCount: number;
  totalApplications: number;
  pendingReviews: number;
  shortlisted: number;
  jobsOpen: number;
  jobViews: number;
  jobViewsChange: number;
  jobApplied: number;
  jobAppliedChange: number;
  applicantsSummary: {
    fullTime: number;
    partTime: number;
    internship: number;
    contract: number;
    remote: number;
  };
  weeklyStats: Array<{
    day: string;
    jobViews: number;
    jobApplied: number;
  }>;
}

const defaultData: DashboardData = {
  jobPostsCount: 4,
  totalApplications: 41,
  pendingReviews: 1,
  shortlisted: 0,
  jobsOpen: 12,
  jobViews: 2342,
  jobViewsChange: 6.4,
  jobApplied: 654,
  jobAppliedChange: -0.5,
  applicantsSummary: {
    fullTime: 45,
    partTime: 24,
    internship: 32,
    contract: 30,
    remote: 22,
  },
  weeklyStats: [
    { day: 'Mon', jobViews: 240, jobApplied: 221 },
    { day: 'Tue', jobViews: 139, jobApplied: 229 },
    { day: 'Wed', jobViews: 200, jobApplied: 200 },
    { day: 'Thu', jobViews: 278, jobApplied: 200 },
    { day: 'Fri', jobViews: 190, jobApplied: 229 },
    { day: 'Sat', jobViews: 239, jobApplied: 200 },
    { day: 'Sun', jobViews: 200, jobApplied: 221 },
  ],
};

export default function EmployerDashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<DashboardData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [timeFrame, setTimeFrame] = useState('Week');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Attempt to fetch from backend using axios, fallback to default data
        try {
          const result = await apiClient.get<any>('/employer/dashboard');
          if (result?.data) {
            setData(result.data);
          } else {
            console.log('[v0] Using default dashboard data');
          }
        } catch (error) {
          console.log('[v0] Backend unavailable, using default data:', error);
        }
      } finally {
        setLoading(false);
      }
    };

    if (user && !authLoading) {
      fetchDashboardData();
    }
  }, [user, authLoading]);

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const totalApplicants = Object.values(data.applicantsSummary).reduce((a, b) => a + b, 0);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden sm:flex">
        <EmployerSidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <EmployerDashboardHeader />

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-8 space-y-8">
            {/* Welcome Section */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Welcome back, {user.fullName?.split(' ')[0]}
                <span className="ml-2">👋</span>
              </h1>
              <p className="text-gray-600 mt-2">
                Manage your job postings and review applications
              </p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {/* Job Post Overview */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Job post overview</p>
                    <p className="text-4xl font-bold mt-2">{data.jobPostsCount}</p>
                  </div>
                  <FileText size={28} className="text-blue-200" />
                </div>
              </div>

              {/* Total Applications */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Total Applications</p>
                    <p className="text-4xl font-bold mt-2 text-gray-900">{data.totalApplications}</p>
                    <p className="text-xs text-gray-500 mt-1">All time</p>
                  </div>
                  <FileText size={24} className="text-gray-400" />
                </div>
              </div>

              {/* Pending Reviews */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Pending Reviews</p>
                    <p className="text-4xl font-bold mt-2 text-gray-900">{data.pendingReviews}</p>
                    <p className="text-xs text-gray-500 mt-1">Need attention</p>
                  </div>
                  <Eye size={24} className="text-gray-400" />
                </div>
              </div>

              {/* Shortlisted */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Shortlisted</p>
                    <p className="text-4xl font-bold mt-2 text-gray-900">{data.shortlisted}</p>
                    <p className="text-xs text-gray-500 mt-1">Top candidates</p>
                  </div>
                  <Users size={24} className="text-gray-400" />
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Job Statistics Chart */}
              <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Job statistics</h2>
                    <p className="text-sm text-gray-600">Showing Job statistic Jul 19-25</p>
                  </div>
                  <div className="flex gap-2">
                    {['Week', 'Month', 'Year'].map((frame) => (
                      <button
                        key={frame}
                        onClick={() => setTimeFrame(frame)}
                        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                          timeFrame === frame
                            ? 'bg-blue-100 text-blue-600'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {frame}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-6 mb-6 border-b border-gray-200">
                  {['Overview', 'Jobs View', 'Jobs Applied'].map((tab) => (
                    <button
                      key={tab}
                      className={`pb-3 text-sm font-medium transition-colors ${
                        tab === 'Overview'
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Chart */}
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.weeklyStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="jobViews" fill="#fbbf24" name="Job View" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="jobApplied" fill="#7c3aed" name="Job Applied" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Right Column Stats */}
              <div className="space-y-6">
                {/* Job Open */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-gray-600 text-sm font-medium mb-4">Job Open</h3>
                  <p className="text-5xl font-bold text-gray-900">{data.jobsOpen}</p>
                  <p className="text-sm text-gray-600 mt-2">Jobs Opened</p>
                </div>

                {/* Job Views */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-gray-600 text-sm font-medium">Job Views</h3>
                    <Eye size={18} className="text-amber-400" />
                  </div>
                  <p className="text-4xl font-bold text-gray-900">{data.jobViews.toLocaleString()}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <ArrowUp size={16} className="text-green-600" />
                    <span className="text-sm text-green-600">This Week {data.jobViewsChange}%</span>
                  </div>
                </div>

                {/* Job Applied */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-gray-600 text-sm font-medium">Job Applied</h3>
                    <FileText size={18} className="text-purple-600" />
                  </div>
                  <p className="text-4xl font-bold text-gray-900">{data.jobApplied}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <ArrowDown size={16} className="text-red-600" />
                    <span className="text-sm text-red-600">
                      This Week {Math.abs(data.jobAppliedChange)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Applicants Summary */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Applicants Summary</h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-semibold">{totalApplicants}</span>
                    <span className="text-sm text-gray-600">Applicants</span>
                  </div>
                  <div className="w-full h-8 bg-gray-100 rounded-full overflow-hidden flex">
                    <div
                      style={{
                        width: `${(data.applicantsSummary.fullTime / totalApplicants) * 100}%`,
                      }}
                      className="bg-blue-600 h-full"
                    />
                    <div
                      style={{
                        width: `${(data.applicantsSummary.partTime / totalApplicants) * 100}%`,
                      }}
                      className="bg-yellow-500 h-full"
                    />
                    <div
                      style={{
                        width: `${(data.applicantsSummary.internship / totalApplicants) * 100}%`,
                      }}
                      className="bg-teal-500 h-full"
                    />
                    <div
                      style={{
                        width: `${(data.applicantsSummary.contract / totalApplicants) * 100}%`,
                      }}
                      className="bg-orange-500 h-full"
                    />
                    <div
                      style={{
                        width: `${(data.applicantsSummary.remote / totalApplicants) * 100}%`,
                      }}
                      className="bg-red-500 h-full"
                    />
                  </div>
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-sm" />
                    <span className="text-sm text-gray-700">
                      Full Time: {data.applicantsSummary.fullTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-sm" />
                    <span className="text-sm text-gray-700">
                      Part-Time: {data.applicantsSummary.partTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-teal-500 rounded-sm" />
                    <span className="text-sm text-gray-700">
                      Internship: {data.applicantsSummary.internship}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-sm" />
                    <span className="text-sm text-gray-700">
                      Contract: {data.applicantsSummary.contract}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-sm" />
                    <span className="text-sm text-gray-700">
                      Remote: {data.applicantsSummary.remote}
                    </span>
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
