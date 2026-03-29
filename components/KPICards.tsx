import { Building2, FileText, Eye, Star } from 'lucide-react';

interface KPICardsProps {
  jobPosts: number;
  totalApplications: number;
  pendingReviews: number;
  shortlisted: number;
}

export function KPICards({
  jobPosts,
  totalApplications,
  pendingReviews,
  shortlisted,
}: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {/* Job Post Overview - Featured Card */}
      <div className="sm:col-span-2 lg:col-span-1 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 text-white shadow-lg">
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-2">Job post overview</p>
            <p className="text-4xl md:text-5xl font-bold">{jobPosts}</p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Building2 size={24} />
          </div>
        </div>
      </div>

      {/* Total Applications */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-2">Total Applications</p>
            <p className="text-4xl md:text-5xl font-bold text-gray-900">{totalApplications}</p>
            <p className="text-gray-500 text-xs mt-1">All time</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
            <FileText className="text-blue-600" size={24} />
          </div>
        </div>
      </div>

      {/* Pending Reviews */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-2">Pending Reviews</p>
            <p className="text-4xl md:text-5xl font-bold text-gray-900">{pendingReviews}</p>
            <p className="text-gray-500 text-xs mt-1">Need attention</p>
          </div>
          <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
            <Eye className="text-yellow-600" size={24} />
          </div>
        </div>
      </div>

      {/* Shortlisted */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-2">Shortlisted</p>
            <p className="text-4xl md:text-5xl font-bold text-gray-900">{shortlisted}</p>
            <p className="text-gray-500 text-xs mt-1">Top candidates</p>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
            <Star className="text-green-600" size={24} />
          </div>
        </div>
      </div>
    </div>
  );
}
