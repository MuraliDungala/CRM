import React from 'react';
import { TrendingUp, Zap, Target } from 'lucide-react';

const LeadScoringDisplay = ({ score = 0, maxScore = 100, trend = 'up', reason = '' }) => {
  const percentage = (score / maxScore) * 100;
  
  const getScoreColor = () => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBackground = () => {
    if (percentage >= 80) return 'bg-green-100';
    if (percentage >= 60) return 'bg-blue-100';
    if (percentage >= 40) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getScoreBarColor = () => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-blue-500';
    if (percentage >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getRankLabel = () => {
    if (percentage >= 80) return 'Excellent';
    if (percentage >= 60) return 'Good';
    if (percentage >= 40) return 'Fair';
    return 'Poor';
  };

  return (
    <div className={`rounded-lg p-4 ${getScoreBackground()}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Zap className={`w-5 h-5 ${getScoreColor()}`} />
          <span className="text-sm font-semibold text-gray-700">AI Lead Score</span>
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            <TrendingUp className="w-4 h-4" />
            {trend === 'up' ? 'Trending up' : 'Trending down'}
          </div>
        )}
      </div>

      {/* Score Circle */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="relative w-16 h-16">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(0,0,0,0.1)"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={`${(percentage / 100) * 283} 283`}
                className={getScoreColor()}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className={`text-lg font-bold ${getScoreColor()}`}>
                  {Math.round(score)}
                </span>
              </div>
            </div>
          </div>
          <div>
            <p className={`text-lg font-bold ${getScoreColor()}`}>{getRankLabel()}</p>
            <p className="text-xs text-gray-600">Lead Quality</p>
          </div>
        </div>
      </div>

      {/* Score Bar */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-semibold text-gray-700">Score Progress</span>
          <span className="text-xs text-gray-600">{Math.round(percentage)}%</span>
        </div>
        <div className="w-full bg-white rounded-full h-2 overflow-hidden">
          <div
            className={`h-full ${getScoreBarColor()} transition-all duration-500`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Reason */}
      {reason && (
        <div className="pt-3 border-t border-gray-300 border-opacity-50">
          <div className="flex items-start gap-2">
            <Target className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-700">{reason}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadScoringDisplay;
