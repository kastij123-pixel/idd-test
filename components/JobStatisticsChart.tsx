'use client';

import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface ChartDataPoint {
  name: string;
  views: number;
  applied: number;
}

interface JobStatisticsChartProps {
  data: ChartDataPoint[];
  dateRange: string;
}

export function JobStatisticsChart({ data, dateRange }: JobStatisticsChartProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeFilter, setTimeFilter] = useState('week');

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1">Job statistics</h3>
          <p className="text-gray-600 text-sm">Showing Jobstatistic {dateRange}</p>
        </div>

        {/* Time Filter Buttons */}
        <div className="flex gap-2">
          {['week', 'month', 'year'].map((period) => (
            <button
              key={period}
              onClick={() => setTimeFilter(period)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors capitalize ${
                timeFilter === period
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 mb-6 border-b border-gray-200">
        {['overview', 'jobsView', 'jobsApplied'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-medium text-sm transition-colors whitespace-nowrap ${
              activeTab === tab
                ? 'text-blue-600 border-b-2 border-blue-600 -mb-[2px]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab === 'overview' && 'Overview'}
            {tab === 'jobsView' && 'Jobs View'}
            {tab === 'jobsApplied' && 'Jobs Applied'}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="w-full h-80 md:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
              formatter={(value: number) => value.toLocaleString()}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="square"
            />
            {(activeTab === 'overview' || activeTab === 'jobsView') && (
              <Bar dataKey="views" fill="#fbbf24" name="Job View" radius={[8, 8, 0, 0]} />
            )}
            {(activeTab === 'overview' || activeTab === 'jobsApplied') && (
              <Bar
                dataKey="applied"
                fill="#8b5cf6"
                name="Job Applied"
                radius={[8, 8, 0, 0]}
              />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend Info */}
      <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-400 rounded" />
          <span className="text-sm text-gray-600">Job View</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-500 rounded" />
          <span className="text-sm text-gray-600">Job Applied</span>
        </div>
      </div>
    </div>
  );
}
