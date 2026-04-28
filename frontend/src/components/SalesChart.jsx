import React from 'react';
import { TrendingUp, TrendingDown, AlertCircle, Loader } from 'lucide-react';
import { formatCurrencyAbbreviated } from '../utils/currencyFormatter';

const SalesChart = ({ data = [], loading = false, error = null }) => {
  // Handle loading state
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 flex items-center justify-center h-80">
        <div className="text-center">
          <Loader className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-2" />
          <p className="text-gray-600 text-sm">Loading sales data...</p>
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
            <p className="font-medium">Unable to load sales data</p>
            <p className="text-sm text-red-500 mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  // Handle empty data
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-500 text-sm text-center py-8">No sales data available for this period</p>
      </div>
    );
  }

  const months = data.map(d => d.month || d.label) || [];
  const revenue = data.map(d => d.revenue || 0);
  const deals = data.map(d => d.deals || 0);
  
  const maxRevenue = Math.max(...revenue, 1);
  const maxDeals = Math.max(...deals, 1);
  const avgRevenue = revenue.reduce((a, b) => a + b, 0) / revenue.length;
  const trend = revenue[revenue.length - 1] > avgRevenue ? 'up' : 'down';
  const trendPercent = ((revenue[revenue.length - 1] - avgRevenue) / avgRevenue * 100).toFixed(1);

  const getBarHeight = (value, max) => (value / max) * 100;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Sales Performance</h3>
          <p className="text-xs text-gray-600 mt-1">Revenue & Deals Closed</p>
        </div>
        <div className="flex items-center gap-2">
          {trend === 'up' ? (
            <TrendingUp className="w-5 h-5 text-green-600" />
          ) : (
            <TrendingDown className="w-5 h-5 text-red-600" />
          )}
          <span className={`text-sm font-bold ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend === 'up' ? '+' : '-'}{Math.abs(trendPercent)}%
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="mb-6">
        <div className="flex items-end gap-3 h-48">
          {months.map((month, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              {/* Dual bar chart */}
              <div className="flex items-end gap-1 h-32">
                {/* Revenue bar */}
                <div
                  className="flex-1 bg-blue-500 rounded-t transition-all hover:bg-blue-600 group relative"
                  style={{ height: `${getBarHeight(revenue[index], maxRevenue)}%` }}
                >
                  <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {formatCurrencyAbbreviated(revenue[index])}
                  </div>
                </div>
                {/* Deals bar */}
                <div
                  className="flex-1 bg-indigo-500 rounded-t transition-all hover:bg-indigo-600 group relative"
                  style={{ height: `${getBarHeight(deals[index], maxDeals) * 5}%` }}
                >
                  <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {deals[index]} deals
                  </div>
                </div>
              </div>
              <span className="text-xs text-gray-600 font-medium">{month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Legend & Stats */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-xs text-gray-600">Revenue</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
          <span className="text-xs text-gray-600">Deals Closed</span>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-600">Avg Revenue</p>
          <p className="text-sm font-bold text-gray-900">{formatCurrencyAbbreviated(avgRevenue)}</p>
        </div>
      </div>
    </div>
  );
};

export default SalesChart;
