'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { apiClient } from '@/lib/api-client';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { DashboardTopBar } from '@/components/DashboardTopBar';
import { DashboardKPICards } from '@/components/DashboardKPICards';
import { JobStatisticsChart } from '@/components/JobStatisticsChart';
import { DashboardStatisticsCards } from '@/components/DashboardStatisticsCards';
import { Spinner } from '@/components/ui/spinner';

interface DashboardStats {
  jobPosts: number;
  totalApplications: number;
  pendingReviews: number;
  shortlisted: number;
  jobsOpen: number;
  jobViews: number;
  jobViewsChange: number;
  jobApplied: number;
  jobAppliedChange: number;
  totalApplicants: number;
  chartData: Array<{
    name: string;
    views: number;
    applied: number;
  }>;
  dateRange: string;
  applicantsBreakdown: {
    fullTime: number;
    partTime: number;
    internship: number;
    contract: number;
    remote: number;
  };
}

const DEFAULT_STATS: DashboardStats = {
  jobPosts: 4,
  totalApplications: 41,
  pendingReviews: 1,
  shortlisted: 0,
  jobsOpen: 12,
  jobViews: 2342,
  jobViewsChange: 6.4,
  jobApplied: 654,
  jobAppliedChange: -0.5,
  totalApplicants: 67,
  chartData: [
    { name: 'Mon', views: 240, applied: 120 },
    { name: 'Tue', views: 290, applied: 135 },
    { name: 'Wed', views: 320, applied: 180 },
    { name: 'Thu', views: 350, applied: 200 },
    { name: 'Fri', views: 280, applied: 160 },
    { name: 'Sat', views: 200, applied: 100 },
    { name: 'Sun', views: 250, applied: 130 },
  ],
  dateRange: 'Jul 19-25',
  applicantsBreakdown: {
    fullTime: 45,
    partTime: 24,
    internship: 32,
    contract: 30,
    remote: 22,
  },
};

export default function EmployerDashboard() {
  const router = useRouter();
  const { user, token, isLoading: authLoading } = useAuth();
  const [stats, setStats] = useState<DashboardStats>(DEFAULT_STATS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!authLoading && !token) {
      router.push('/login');
      return;
    }

    // Fetch dashboard stats using axios
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const data = await apiClient.get<any>('/jobs/stats');
        
        // Transform backend data to match our component structure
        const backendData = data?.data || data;
        setStats({
          jobPosts: backendData.jobPosts || DEFAULT_STATS.jobPosts,
          totalApplications: backendData.totalApplications || DEFAULT_STATS.totalApplications,
          pendingReviews: backendData.pendingReviews || DEFAULT_STATS.pendingReviews,
          shortlisted: backendData.shortlisted || DEFAULT_STATS.shortlisted,
          jobsOpen: backendData.jobsOpen || DEFAULT_STATS.jobsOpen,
          jobViews: backendData.jobViews || DEFAULT_STATS.jobViews,
          jobViewsChange: backendData.jobViewsChange ?? DEFAULT_STATS.jobViewsChange,
          jobApplied: backendData.jobApplied || DEFAULT_STATS.jobApplied,
          jobAppliedChange: backendData.jobAppliedChange ?? DEFAULT_STATS.jobAppliedChange,
          totalApplicants: backendData.totalApplicants || DEFAULT_STATS.totalApplicants,
          chartData: backendData.chartData || DEFAULT_STATS.chartData,
          dateRange: backendData.dateRange || DEFAULT_STATS.dateRange,
          applicantsBreakdown: backendData.applicantsBreakdown || DEFAULT_STATS.applicantsBreakdown,
        });
      } catch (error) {
        console.error('[v0] Error fetching dashboard stats with axios:', error);
        setStats(DEFAULT_STATS);
      } finally {
        setIsLoading(false);
      }
    };

    if (token && !authLoading) {
      fetchStats();
    }
  }, [token, authLoading, router]);

  if (authLoading || isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar - Hidden on mobile */}
      <div className="hidden lg:block lg:w-64 overflow-y-auto flex-shrink-0">
        <DashboardSidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <DashboardTopBar />

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Welcome back, {user?.fullName?.split(' ')[0] || 'Mandy'}👋
              </h1>
              <p className="text-gray-600 text-sm sm:text-base">
                Manage your job postings and review applications
              </p>
            </div>

            {/* KPI Cards */}
            <div className="mb-8">
              <DashboardKPICards
                jobPosts={stats.jobPosts}
                totalApplications={stats.totalApplications}
                pendingReviews={stats.pendingReviews}
                shortlisted={stats.shortlisted}
              />
            </div>

            {/* Charts and Statistics */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Left Column - Chart */}
              <div className="lg:col-span-2">
                <JobStatisticsChart data={stats.chartData} dateRange={stats.dateRange} />
              </div>

              {/* Right Column - Statistics Cards */}
              <div className="lg:col-span-1">
                <DashboardStatisticsCards
                  jobsOpen={stats.jobsOpen}
                  jobViews={stats.jobViews}
                  jobViewsChange={stats.jobViewsChange}
                  jobsApplied={stats.jobApplied}
                  jobsAppliedChange={stats.jobAppliedChange}
                  applicantsTotal={stats.totalApplicants}
                  applicantsBreakdown={stats.applicantsBreakdown}
                />
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
