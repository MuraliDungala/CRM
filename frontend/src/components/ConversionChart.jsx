import React from 'react';
import { Target, TrendingUp, AlertCircle, Loader } from 'lucide-react';

const ConversionChart = ({ data = {}, loading = false, error = null }) => {
  // Handle loading state
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 flex items-center justify-center h-80">
        <div className="text-center">
          <Loader className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-2" />
          <p className="text-gray-600 text-sm">Loading conversion data...</p>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-start gap-3 text-red-600">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Unable to load conversion data</p>
            <p className="text-sm text-red-500 mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  // Extract stages from data or show empty state
  const stages = data.stages || [];
  
  if (!data || stages.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-500 text-sm text-center py-8">No conversion data available for this period</p>
      </div>
    );
  }

  const maxCount = Math.max(...stages.map(s => s.count), 1);
  const totalLeads = stages[0]?.count || 0;
  const totalWon = stages[stages.length - 1]?.count || 0;
  const totalLost = totalLeads - totalWon;
  const overallConversion = totalLeads > 0 ? ((totalWon / totalLeads) * 100).toFixed(1) : 0;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Sales Conversion Funnel</h3>
          <p className="text-xs text-gray-600 mt-1">Lead to deal conversion pipeline</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">{overallConversion}%</p>
          <p className="text-xs text-gray-600">Overall Conversion</p>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="space-y-3">
        {stages.map((stage, index) => (
          <div key={stage.name}>
            {/* Funnel Bar */}
            <div className="flex items-center gap-4">
              <div className="w-32">
                <p className="text-sm font-semibold text-gray-900">{stage.name}</p>
              </div>
              <div className="flex-1">
                <div className="relative h-8 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center transition-all hover:shadow-md"
                    style={{ width: `${(stage.count / maxCount) * 100}%` }}
                  >
                    {stage.count > 50 && (
                      <span className="text-xs font-bold text-white">{stage.count}</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="w-16 text-right">
                <p className="text-xs font-bold text-gray-900">{stage.conversion}%</p>
                <p className="text-xs text-gray-600">{stage.count}</p>
              </div>
            </div>

            {/* Drop-off indicator */}
            {index < stages.length - 1 && (
              <div className="flex gap-4 ml-32 py-1">
                <div className="text-xs text-red-600 font-medium">
                  ↓ {stages[index].count - stages[index + 1].count} lost
                </div>
                <div className="text-xs text-gray-600">
                  ({(((stages[index].count - stages[index + 1].count) / stages[index].count) * 100).toFixed(0)}% drop)
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-6 pt-4 border-t border-gray-200 grid grid-cols-3 gap-4">
        <div className="text-center">
          <Target className="w-5 h-5 text-blue-600 mx-auto mb-1" />
          <p className="text-xs text-gray-600">Starting Leads</p>
          <p className="text-lg font-bold text-gray-900">{totalLeads}</p>
        </div>
        <div className="text-center">
          <TrendingUp className="w-5 h-5 text-green-600 mx-auto mb-1" />
          <p className="text-xs text-gray-600">Won Deals</p>
          <p className="text-lg font-bold text-gray-900">{totalWon}</p>
        </div>
        <div className="text-center">
          <div className="w-5 h-5 text-orange-600 mx-auto mb-1 font-bold text-lg">⚠</div>
          <p className="text-xs text-gray-600">Total Lost</p>
          <p className="text-lg font-bold text-gray-900">{totalLost}</p>
        </div>
      </div>
    </div>
  );
};

export default ConversionChart;
