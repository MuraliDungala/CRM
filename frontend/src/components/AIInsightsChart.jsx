import React from 'react';
import { Lightbulb, TrendingUp, AlertTriangle, Zap, AlertCircle, Loader } from 'lucide-react';
import { formatCurrencyINR, formatCurrencyAbbreviated } from '../utils/currencyFormatter';

const AIInsightsChart = ({ data = {}, loading = false, error = null }) => {
  // Handle loading state
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 flex items-center justify-center h-80">
        <div className="text-center">
          <Loader className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-2" />
          <p className="text-gray-600 text-sm">Loading AI insights...</p>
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
            <p className="font-medium">Unable to load AI insights</p>
            <p className="text-sm text-red-500 mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  // Extract insights or show empty state
  const insights = data.insights || [];
  const forecast = data.forecast || {};
  const recommendation = data.recommendation || {};

  if (!data || insights.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-500 text-sm text-center py-8">No AI insights available for this period</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900">AI-Powered Insights</h3>
        <p className="text-xs text-gray-600 mt-1">Machine learning insights for better decision making</p>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`border rounded-lg p-4 ${insight.color} cursor-pointer transition-all hover:shadow-md hover:scale-105`}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className={`p-2 rounded-lg ${insight.textColor} bg-white`}>
                {insight.icon}
              </div>
              <div className="flex-1">
                <h4 className={`font-semibold text-sm ${insight.textColor}`}>
                  {insight.title}
                </h4>
                <p className="text-xs text-gray-600 mt-1">{insight.description}</p>
              </div>
            </div>
            <div className="border-t border-opacity-30 pt-3">
              <p className={`text-lg font-bold ${insight.textColor}`}>
                {insight.metric}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Metrics */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-4">Performance Forecast</h4>
        
        <div className="space-y-3">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Expected Revenue (Next 30 Days)</span>
              <span className="text-sm font-bold text-gray-900">{formatCurrencyAbbreviated(forecast.expectedRevenue || 0)}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: `${Math.min(forecast.expectedRevenuePercent || 50, 100)}%` }}></div>
            </div>
            <p className="text-xs text-gray-600 mt-1">{forecast.revenueChange || '↑ 0%'}</p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Predicted Win Rate</span>
              <span className="text-sm font-bold text-gray-900">{forecast.winRate || 0}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${forecast.winRate || 50}%` }}></div>
            </div>
            <p className="text-xs text-gray-600 mt-1">{forecast.winRateChange || '↑ 0%'}</p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Customer Satisfaction</span>
              <span className="text-sm font-bold text-gray-900">{forecast.satisfaction || 0}/5.0</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${(forecast.satisfaction || 0) * 20}%` }}></div>
            </div>
            <p className="text-xs text-gray-600 mt-1">{forecast.satisfactionChange || '↑ 0'}</p>
          </div>
        </div>
      </div>

      {/* Recommendation */}
      {recommendation.action && (
        <div className="mt-6 pt-6 border-t border-gray-200 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <div className="flex gap-3">
            <Lightbulb className="w-5 h-5 text-indigo-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-indigo-900 mb-1">Recommended Action</p>
              <p className="text-xs text-indigo-800">
                {recommendation.action}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsightsChart;
