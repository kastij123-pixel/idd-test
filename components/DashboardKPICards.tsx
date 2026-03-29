'use client';

import { Building2, FileText, Clock, TrendingUp } from 'lucide-react';

interface KPICardsProps {
  jobPosts: number;
  totalApplications: number;
  pendingReviews: number;
  shortlisted: number;
}

export function DashboardKPICards({ jobPosts, totalApplications, pendingReviews, shortlisted }: KPICardsProps) {
  const cards = [
    {
      title: 'Job post overview',
      value: jobPosts,
      icon: Building2,
      bgColor: 'bg-blue-600',
      textColor: 'text-white',
    },
    {
      title: 'Total Applications',
      value: totalApplications,
      subtitle: 'All time',
      icon: FileText,
      bgColor: 'bg-white',
      borderColor: 'border border-gray-200',
      textColor: 'text-gray-900',
    },
    {
      title: 'Pending Reviews',
      value: pendingReviews,
      subtitle: 'Need attention',
      icon: Clock,
      bgColor: 'bg-white',
      borderColor: 'border border-gray-200',
      textColor: 'text-gray-900',
    },
    {
      title: 'Shortlisted',
      value: shortlisted,
      subtitle: 'Top candidates',
      icon: TrendingUp,
      bgColor: 'bg-white',
      borderColor: 'border border-gray-200',
      textColor: 'text-gray-900',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div
            key={index}
            className={`${card.bgColor} ${card.borderColor || ''} rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className={`text-sm font-medium ${card.textColor} opacity-75`}>{card.title}</p>
                <p className={`text-3xl font-bold ${card.textColor} mt-2`}>{card.value}</p>
                {card.subtitle && (
                  <p className={`text-xs ${card.textColor} opacity-60 mt-1`}>{card.subtitle}</p>
                )}
              </div>
              <Icon size={24} className={card.textColor} opacity={0.6} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
