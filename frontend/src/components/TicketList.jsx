import React from 'react';
import { AlertCircle, Clock, CheckCircle, Zap } from 'lucide-react';
import clsx from 'clsx';

const TicketList = ({ tickets, selectedTicketId, onSelectTicket }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'OPEN': return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'IN_PROGRESS': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'RESOLVED': return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case 'CLOSED': return <CheckCircle className="w-4 h-4 text-neutral-400" />;
      default: return <Zap className="w-4 h-4 text-primary-500" />;
    }
  };

  const getPriorityBorder = (priority) => {
    switch (priority) {
      case 'HIGH': return 'border-l-red-500';
      case 'URGENT': return 'border-l-red-600 shadow-sm shadow-red-100';
      case 'MEDIUM': return 'border-l-amber-500';
      case 'LOW': return 'border-l-blue-500';
      default: return 'border-l-neutral-200';
    }
  };

  if (tickets.length === 0) {
    return <div className="p-8 text-center text-neutral-500 text-sm">No tickets found</div>;
  }

  return (
    <div className="space-y-2 p-3">
      {tickets.map((ticket) => (
        <button
          key={ticket.id}
          onClick={() => onSelectTicket(ticket)}
          className={clsx(
            'w-full text-left p-4 rounded-xl border-l-4 transition-all duration-200',
            'hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:translate-x-1',
            getPriorityBorder(ticket.priority),
            selectedTicketId === ticket.id 
              ? 'bg-primary-50 dark:bg-primary-900/10 border-primary-500 shadow-md ring-1 ring-primary-500/20' 
              : 'bg-white dark:bg-neutral-900 border-neutral-100 dark:border-neutral-800 shadow-sm'
          )}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-neutral-400 uppercase">#{ticket.ticketNumber}</span>
            <span className="text-[10px] text-neutral-500">{new Date(ticket.createdAt).toLocaleDateString()}</span>
          </div>
          <h4 className="text-sm font-bold text-neutral-900 dark:text-white truncate mb-2">{ticket.subject}</h4>
          <div className="flex items-center gap-2">
            {getStatusIcon(ticket.status)}
            <span className="text-[10px] font-bold text-neutral-600 dark:text-neutral-400 uppercase">{ticket.status}</span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default TicketList;
