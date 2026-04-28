import React from 'react';
import { Edit2, Trash2, Eye, ChevronRight } from 'lucide-react';
import { formatCurrencyINR } from '../utils/currencyFormatter';

const LeadsTable = ({ leads, onEdit, onDelete, onView, loading = false }) => {
  const getStatusBadge = (status) => {
    const styles = {
      'New': 'bg-blue-100 text-blue-800',
      'Qualified': 'bg-green-100 text-green-800',
      'Prospect': 'bg-yellow-100 text-yellow-800',
      'Lost': 'bg-red-100 text-red-800',
    };
    return styles[status] || styles.New;
  };

  const getStageBadge = (stage) => {
    const styles = {
      'Discovery': 'bg-gray-100 text-gray-700',
      'Qualified': 'bg-blue-50 text-blue-700',
      'Proposal': 'bg-indigo-50 text-indigo-700',
      'Negotiation': 'bg-orange-50 text-orange-700',
      'Closed': 'bg-green-50 text-green-700',
    };
    return styles[stage] || styles.Discovery;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-8 text-center text-gray-500">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2">Loading leads...</p>
        </div>
      </div>
    );
  }

  if (!leads || leads.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-8 text-center text-gray-500">
          <ChevronRight className="w-12 h-12 mx-auto text-gray-300 mb-2" />
          <p className="text-sm">No leads found. Create your first lead to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Company</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Stage</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Value</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{lead.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{lead.company}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{lead.email}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(lead.status)}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStageBadge(lead.stage)}`}>
                    {lead.stage}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                  {lead.value ? formatCurrencyINR(lead.value) : '—'}
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    {onView && (
                      <button
                        onClick={() => onView(lead)}
                        className="p-2 hover:bg-gray-200 rounded transition-colors text-gray-600"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                    {onEdit && (
                      <button
                        onClick={() => onEdit(lead)}
                        className="p-2 hover:bg-blue-100 rounded transition-colors text-blue-600"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(lead.id)}
                        className="p-2 hover:bg-red-100 rounded transition-colors text-red-600"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadsTable;
