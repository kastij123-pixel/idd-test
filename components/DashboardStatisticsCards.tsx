'use client';

import { Eye, TrendingUp, TrendingDown, Users } from 'lucide-react';

interface DashboardStatisticsCardsProps {
  jobsOpen: number;
  jobViews: number;
  jobViewsChange: number;
  jobsApplied: number;
  jobsAppliedChange: number;
  applicantsTotal: number;
  applicantsBreakdown: {
    fullTime: number;
    partTime: number;
    internship: number;
    contract: number;
    remote: number;
  };
}

export function DashboardStatisticsCards({
  jobsOpen,
  jobViews,
  jobViewsChange,
  jobsApplied,
  jobsAppliedChange,
  applicantsTotal,
  applicantsBreakdown,
}: DashboardStatisticsCardsProps) {
  const total = Object.values(applicantsBreakdown).reduce((a, b) => a + b, 0);
  const getPercentage = (value: number) => Math.round((value / total) * 100);

  return (
    <div className="space-y-4">
      {/* Job Open Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-2">Job Open</p>
            <p className="text-3xl sm:text-4xl font-bold text-gray-900">{jobsOpen}</p>
            <p className="text-xs text-gray-500 mt-2">Jobs Opened</p>
          </div>
          <TrendingUp className="text-green-600" size={24} />
        </div>
      </div>

      {/* Job Views Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-2">Job Views</p>
            <p className="text-3xl sm:text-4xl font-bold text-gray-900">{jobViews.toLocaleString()}</p>
            <p className={`text-xs mt-2 flex items-center gap-1 ${jobViewsChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              This Week {jobViewsChange >= 0 ? '+' : ''}{jobViewsChange}%
              {jobViewsChange >= 0 ? '↑' : '↓'}
            </p>
          </div>
          <Eye className="text-yellow-500" size={24} />
        </div>
      </div>

      {/* Job Applied Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-2">Job Applied</p>
            <p className="text-3xl sm:text-4xl font-bold text-gray-900">{jobsApplied.toLocaleString()}</p>
            <p className={`text-xs mt-2 flex items-center gap-1 ${jobsAppliedChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              This Week {jobsAppliedChange >= 0 ? '+' : ''}{jobsAppliedChange}%
              {jobsAppliedChange >= 0 ? '↑' : '↓'}
            </p>
          </div>
          <TrendingDown className="text-purple-600" size={24} />
        </div>
      </div>

      {/* Applicants Summary Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-1">Applicants Summary</p>
          <p className="text-3xl sm:text-4xl font-bold text-gray-900">{applicantsTotal}</p>
          <p className="text-xs text-gray-500 mt-1">Applicants</p>
        </div>

        {/* Horizontal Stacked Bar */}
        <div className="mb-6">
          <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
            <div
              className="bg-blue-600"
              style={{ width: `${getPercentage(applicantsBreakdown.fullTime)}%` }}
              title={`Full Time: ${applicantsBreakdown.fullTime}`}
            />
            <div
              className="bg-teal-500"
              style={{ width: `${getPercentage(applicantsBreakdown.partTime)}%` }}
              title={`Part-Time: ${applicantsBreakdown.partTime}`}
            />
            <div
              className="bg-yellow-400"
              style={{ width: `${getPercentage(applicantsBreakdown.internship)}%` }}
              title={`Internship: ${applicantsBreakdown.internship}`}
            />
            <div
              className="bg-blue-400"
              style={{ width: `${getPercentage(applicantsBreakdown.remote)}%` }}
              title={`Remote: ${applicantsBreakdown.remote}`}
            />
            <div
              className="bg-orange-500"
              style={{ width: `${getPercentage(applicantsBreakdown.contract)}%` }}
              title={`Contract: ${applicantsBreakdown.contract}`}
            />
          </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-600 rounded-sm" />
            <span className="text-gray-600">Full Time : {applicantsBreakdown.fullTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-teal-500 rounded-sm" />
            <span className="text-gray-600">Part-Time : {applicantsBreakdown.partTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-400 rounded-sm" />
            <span className="text-gray-600">Internship : {applicantsBreakdown.internship}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-400 rounded-sm" />
            <span className="text-gray-600">Remote : {applicantsBreakdown.remote}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-500 rounded-sm" />
            <span className="text-gray-600">Contract : {applicantsBreakdown.contract}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
