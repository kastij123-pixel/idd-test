import { Eye, Zap, TrendingUp, TrendingDown } from 'lucide-react';

interface ApplicantType {
  label: string;
  count: number;
  percentage: number;
  color: string;
}

interface StatisticsCardsProps {
  jobsOpen: number;
  jobViews: number;
  jobViewsChange: number;
  jobApplied: number;
  jobAppliedChange: number;
  totalApplicants: number;
  applicantTypes: ApplicantType[];
}

export function StatisticsCards({
  jobsOpen,
  jobViews,
  jobViewsChange,
  jobApplied,
  jobAppliedChange,
  totalApplicants,
  applicantTypes,
}: StatisticsCardsProps) {
  return (
    <div className="space-y-6">
      {/* Job Open Card */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
        <h3 className="text-gray-600 text-sm font-medium mb-4">Job Open</h3>
        <div className="flex items-baseline gap-2">
          <p className="text-4xl md:text-5xl font-bold text-gray-900">{jobsOpen}</p>
          <p className="text-gray-500 text-sm">Jobs Opened</p>
        </div>
      </div>

      {/* Job Views Card */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-600 text-sm font-medium">Job Views</h3>
          <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
            <Eye className="text-yellow-600" size={20} />
          </div>
        </div>
        <p className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
          {jobViews.toLocaleString()}
        </p>
        <div className="flex items-center gap-1">
          {jobViewsChange >= 0 ? (
            <>
              <TrendingUp className="text-green-600" size={16} />
              <span className="text-green-600 font-medium text-sm">
                {jobViewsChange.toFixed(1)}%
              </span>
            </>
          ) : (
            <>
              <TrendingDown className="text-red-600" size={16} />
              <span className="text-red-600 font-medium text-sm">
                {Math.abs(jobViewsChange).toFixed(1)}%
              </span>
            </>
          )}
          <span className="text-gray-500 text-sm ml-1">This Week</span>
        </div>
      </div>

      {/* Job Applied Card */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-600 text-sm font-medium">Job Applied</h3>
          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
            <Zap className="text-purple-600" size={20} />
          </div>
        </div>
        <p className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
          {jobApplied.toLocaleString()}
        </p>
        <div className="flex items-center gap-1">
          {jobAppliedChange >= 0 ? (
            <>
              <TrendingUp className="text-green-600" size={16} />
              <span className="text-green-600 font-medium text-sm">
                {jobAppliedChange.toFixed(1)}%
              </span>
            </>
          ) : (
            <>
              <TrendingDown className="text-red-600" size={16} />
              <span className="text-red-600 font-medium text-sm">
                {Math.abs(jobAppliedChange).toFixed(1)}%
              </span>
            </>
          )}
          <span className="text-gray-500 text-sm ml-1">This Week</span>
        </div>
      </div>

      {/* Applicants Summary */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
        <h3 className="text-gray-900 font-bold text-lg mb-2">Applicants Summary</h3>
        <p className="text-gray-900 text-3xl md:text-4xl font-bold mb-6">
          {totalApplicants}
          <span className="text-gray-500 text-lg ml-2">Applicants</span>
        </p>

        {/* Stacked Bar Chart */}
        <div className="mb-6">
          <div className="flex h-8 rounded-full overflow-hidden shadow-sm">
            {applicantTypes.map((type, index) => (
              <div
                key={index}
                style={{
                  width: `${type.percentage}%`,
                  backgroundColor: type.color,
                }}
                className="transition-all"
              />
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-4">
          {applicantTypes.map((type, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded"
                style={{ backgroundColor: type.color }}
              />
              <div className="flex-1">
                <p className="text-gray-700 text-sm font-medium">{type.label}</p>
                <p className="text-gray-500 text-xs">: {type.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
