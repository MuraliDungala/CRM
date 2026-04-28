import React from 'react';
import { Clock, CheckCircle, AlertCircle as AlertCircleIcon, Loader } from 'lucide-react';

const TicketResolutionChart = ({ data = {}, loading = false, error = null }) => {
  // Handle loading state
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 flex items-center justify-center h-80">
        <div className="text-center">
          <Loader className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-2" />
          <p className="text-gray-600 text-sm">Loading ticket data...</p>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-start gap-3 text-red-600">
          <AlertCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Unable to load ticket data</p>
            <p className="text-sm text-red-500 mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  // Extract data or show empty state
  const resolutionData = data.resolutionTimes || [];
  const avgResolutionTime = data.avgResolutionTime || 0;
  const slaCompliance = data.slaCompliance || 0;
  const medianTime = data.medianTime || 0;
  const overdueTickets = data.overdueTickets || 0;

  if (!data || resolutionData.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-500 text-sm text-center py-8">No ticket data available for this period</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Ticket Resolution Time</h3>
          <p className="text-xs text-gray-600 mt-1">Distribution of ticket resolution times</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">{avgResolutionTime.toFixed(1)}h</p>
          <p className="text-xs text-gray-600">Avg Resolution</p>
        </div>
      </div>

      {/* Horizontal Stacked Bar */}
      <div className="mb-6">
        <div className="flex h-10 rounded-full overflow-hidden shadow-sm">
          {resolutionData.map((item, index) => (
            <div
              key={item.range}
              className={`${item.color} transition-all hover:opacity-80 group relative`}
              style={{ width: `${item.percentage}%` }}
              title={`${item.range}: ${item.count} tickets`}
            >
              {item.percentage > 8 && (
                <div className="flex items-center justify-center h-full">
                  <span className="text-xs font-bold text-white">{item.percentage}%</span>
                </div>
              )}
              <div className="hidden group-hover:block absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                {item.range}: {item.count} tickets
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-600">
          <span>Fastest</span>
          <span>Slowest</span>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-5 gap-3 mb-6 pt-4 border-t border-gray-200">
        {resolutionData.map(item => (
          <div key={item.range} className="text-center">
            <div className={`w-2 h-2 rounded-full ${item.color} mx-auto mb-1`}></div>
            <p className="text-xs text-gray-700">{item.range}</p>
            <p className="text-sm font-bold text-gray-900">{item.count}</p>
          </div>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 space-y-3">
        <h4 className="font-semibold text-gray-900 text-sm mb-3">Key Metrics</h4>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-gray-700">Median Resolution Time</span>
          </div>
          <span className="font-bold text-gray-900">{medianTime.toFixed(1)}h</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-sm text-gray-700">SLA Compliance</span>
          </div>
          <span className="font-bold text-green-600">{slaCompliance.toFixed(1)}%</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircleIcon className="w-4 h-4 text-orange-600" />
            <span className="text-sm text-gray-700">Overdue Tickets</span>
          </div>
          <span className="font-bold text-orange-600">{overdueTickets}</span>
        </div>
      </div>
    </div>
  );
};

export default TicketResolutionChart;
