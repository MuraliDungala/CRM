import React, { useState, useEffect } from 'react';
import { Lightbulb, X, Loader, RefreshCw } from 'lucide-react';

const AISuggestionsPanel = ({ 
  isOpen = false, 
  onClose, 
  suggestions = [], 
  loading = false,
  title = 'AI Suggestions',
  onRefresh
}) => {
  const getSuggestionIcon = (type) => {
    const icons = {
      'action': '⚡',
      'warning': '⚠️',
      'info': 'ℹ️',
      'success': '✓',
    };
    return icons[type] || '💡';
  };

  const getSuggestionColor = (type) => {
    const colors = {
      'action': 'bg-blue-50 border-blue-200',
      'warning': 'bg-yellow-50 border-yellow-200',
      'info': 'bg-gray-50 border-gray-200',
      'success': 'bg-green-50 border-green-200',
    };
    return colors[type] || 'bg-indigo-50 border-indigo-200';
  };

  const getSuggestionTextColor = (type) => {
    const colors = {
      'action': 'text-blue-900',
      'warning': 'text-yellow-900',
      'info': 'text-gray-900',
      'success': 'text-green-900',
    };
    return colors[type] || 'text-indigo-900';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed right-4 bottom-32 w-96 max-w-[calc(100vw-2rem)] z-40 animate-in slide-in-from-right duration-300">
      {/* Container */}
      <div className="bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            <h3 className="font-bold">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-indigo-500 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-96 overflow-y-auto">
          {loading ? (
            <div className="p-6 flex items-center justify-center text-gray-500">
              <Loader className="w-5 h-5 animate-spin mr-2" />
              <span className="text-sm">Loading suggestions...</span>
            </div>
          ) : suggestions && suggestions.length > 0 ? (
            <div className="space-y-3 p-4">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border-l-4 ${getSuggestionColor(suggestion.type)} cursor-pointer hover:shadow-md transition-all`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">{getSuggestionIcon(suggestion.type)}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${getSuggestionTextColor(suggestion.type)}`}>
                        {suggestion.title}
                      </p>
                      <p className={`text-xs mt-1 ${getSuggestionTextColor(suggestion.type)}`}>
                        {suggestion.description}
                      </p>
                      {suggestion.action && (
                        <button className="mt-2 px-3 py-1 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 transition-colors">
                          {suggestion.action}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 flex items-center justify-center text-gray-500">
              <span className="text-sm">No suggestions at this time</span>
            </div>
          )}
        </div>

        {/* Footer */}
        {onRefresh && (
          <div className="border-t border-gray-200 px-4 py-3 bg-gray-50">
            <button
              onClick={onRefresh}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 rounded transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh Suggestions
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AISuggestionsPanel;
