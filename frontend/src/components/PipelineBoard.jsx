import React from 'react';
import { GripVertical, Edit2, Trash2 } from 'lucide-react';
import { formatCurrencyINR } from '../utils/currencyFormatter';

const PipelineBoard = ({ leads, onEdit, onDelete, onConvert, onDragStart, onDragOver, onDrop, loading = false }) => {
  const stages = ['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL_SENT', 'NEGOTIATION', 'CONVERTED'];

  const getLeadsByStage = (stage) => {
    return leads.filter(lead => lead.status === stage);
  };

  const getStageColor = (stage) => {
    const colors = {
      'NEW': { bg: 'bg-gray-50', header: 'bg-gray-100', accent: 'border-gray-300' },
      'CONTACTED': { bg: 'bg-blue-50', header: 'bg-blue-100', accent: 'border-blue-300' },
      'QUALIFIED': { bg: 'bg-indigo-50', header: 'bg-indigo-100', accent: 'border-indigo-300' },
      'PROPOSAL_SENT': { bg: 'bg-purple-50', header: 'bg-purple-100', accent: 'border-purple-300' },
      'NEGOTIATION': { bg: 'bg-orange-50', header: 'bg-orange-100', accent: 'border-orange-300' },
      'CONVERTED': { bg: 'bg-green-50', header: 'bg-green-100', accent: 'border-green-300' },
    };
    return colors[stage] || colors.NEW;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 bg-white rounded-lg shadow">
        <div className="text-center text-gray-500">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-2"></div>
          <p>Loading pipeline...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="inline-flex gap-6 min-w-full">
        {stages.map((stage) => {
          const stageLeads = getLeadsByStage(stage);
          const colors = getStageColor(stage);

          return (
            <div
              key={stage}
              className={`flex-shrink-0 w-96 rounded-lg border-2 ${colors.accent} overflow-hidden flex flex-col`}
              onDragOver={onDragOver}
              onDrop={(e) => onDrop(e, stage)}
            >
              {/* Header */}
              <div className={`${colors.header} px-4 py-3`}>
                <h3 className="font-bold text-gray-800">{stage}</h3>
                <p className="text-xs text-gray-600 mt-1">
                  {stageLeads.length} lead{stageLeads.length !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Cards Container */}
              <div className={`flex-1 ${colors.bg} p-3 space-y-3 overflow-y-auto`}>
                {stageLeads.length === 0 ? (
                  <div className="flex items-center justify-center h-32 border-2 border-dashed border-gray-300 rounded-lg text-gray-400 text-sm">
                    Drop leads here
                  </div>
                ) : (
                  stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={(e) => onDragStart(e, lead)}
                      className="bg-white rounded-lg shadow-sm p-4 cursor-move hover:shadow-md transition-all border-l-4 border-blue-500"
                    >
                      {/* Card Header */}
                      <div className="flex items-start gap-2 mb-2">
                        <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 text-sm">{lead.firstName} {lead.lastName}</h4>
                          <p className="text-xs text-gray-600">{lead.company}</p>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="space-y-2 mb-3 pl-6">
                        <p className="text-xs text-gray-600">{lead.email}</p>
                        {lead.budget && (
                          <div className="text-xs font-semibold text-green-700">
                            {formatCurrencyINR(lead.budget)}
                          </div>
                        )}
                        {lead.phone && (
                          <p className="text-xs text-gray-600">{lead.phone}</p>
                        )}
                      </div>

                      {/* Status Badge */}
                      <div className="mb-3 pl-6">
                        <span className="inline-block text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                          {lead.status}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-1 pl-6 pt-2 border-t border-gray-100">
                        {onEdit && (
                          <button
                            onClick={() => onEdit(lead)}
                            className="flex-1 p-1.5 hover:bg-blue-100 rounded transition-colors text-blue-600 flex items-center justify-center gap-1 text-xs font-medium"
                            title="Edit"
                          >
                            <Edit2 className="w-3 h-3" />
                            <span className="hidden sm:inline">Edit</span>
                          </button>
                        )}
                        {onDelete && (
                          <button
                            onClick={() => onDelete(lead.id)}
                            className="flex-1 p-1.5 hover:bg-red-100 rounded transition-colors text-red-600 flex items-center justify-center gap-1 text-xs font-medium"
                            title="Delete"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span className="hidden sm:inline">Delete</span>
                          </button>
                        )}
                        {onConvert && lead.status === 'CONVERTED' && (
                          <button
                            onClick={() => onConvert(lead)}
                            className="flex-1 p-1.5 hover:bg-emerald-100 rounded transition-colors text-emerald-600 flex items-center justify-center gap-1 text-xs font-medium"
                            title="Convert"
                          >
                            <span className="hidden sm:inline">Converted!</span>
                          </button>
                        )}
                        {onConvert && lead.status !== 'CONVERTED' && (
                          <button
                            onClick={() => onConvert(lead)}
                            className="flex-1 p-1.5 hover:bg-emerald-100 rounded transition-colors text-emerald-600 flex items-center justify-center gap-1 text-xs font-medium"
                            title="Convert"
                          >
                            <span className="hidden sm:inline">Convert</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PipelineBoard;
