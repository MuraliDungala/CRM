import React, { useState, useEffect } from 'react';
import { Plus, Search, Loader2 } from 'lucide-react';
import TicketList from '../components/TicketList';
import TicketDetail from '../components/TicketDetail';
import CreateTicketModal from '../components/CreateTicketModal';
import { ticketService } from '../services/ticketService';
import { Card } from '../components/UI/Card';

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => { fetchTickets() }, []);

  useEffect(() => {
    let filtered = tickets;
    if (searchTerm) {
      filtered = filtered.filter(t => 
        t.subject.toLowerCase().includes(searchTerm.toLowerCase()) || 
        t.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (statusFilter !== 'all') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }
    setFilteredTickets(filtered);
  }, [tickets, searchTerm, statusFilter]);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const data = await ticketService.getAll();
      const ticketsArray = Array.isArray(data) ? data : data.data || [];
      setTickets(ticketsArray);
      if (ticketsArray.length > 0 && !selectedTicket) {
        setSelectedTicket(ticketsArray[0]);
      }
    } catch (e) {
      console.error('Fetch tickets error:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTicket = async (formData) => {
    try {
      await ticketService.create(formData);
      fetchTickets();
      setIsCreateModalOpen(false);
    } catch (e) {
      console.error('Create error:', e);
    }
  };

  const handleSendMessage = async (ticketId, content) => {
    try {
      await ticketService.addMessage(ticketId, { message: content });
      // Refresh current ticket to show new messages
      const updatedTickets = await ticketService.getAll();
      setTickets(updatedTickets);
      const updated = updatedTickets.find(t => t.id === ticketId);
      if (updated) setSelectedTicket(updated);
    } catch (e) {
      console.error('Msg error:', e);
    }
  };

  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      await ticketService.update(ticketId, { status: newStatus });
      fetchTickets();
      if (selectedTicket?.id === ticketId) {
        setSelectedTicket({ ...selectedTicket, status: newStatus });
      }
    } catch (e) {
      console.error('Status update error:', e);
    }
  };

  const statuses = ['all', 'OPEN', 'IN_PROGRESS', 'WAITING_CLIENT', 'RESOLVED', 'CLOSED'];

  return (
    <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">Support Tickets</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Manage real-time customer support requests</p>
        </div>
        <Button icon={Plus} onClick={() => setIsCreateModalOpen(true)}>New Ticket</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        <Card className="lg:col-span-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-neutral-200 dark:border-neutral-700 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-9 pr-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg text-sm bg-transparent" />
            </div>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg text-xs bg-white dark:bg-neutral-800">
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex-1 overflow-y-auto">
            {loading ? <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary-500" /></div> : <TicketList tickets={filteredTickets} selectedTicketId={selectedTicket?.id} onSelectTicket={setSelectedTicket} />}
          </div>
        </Card>

        <div className="lg:col-span-3 min-h-0">
          <TicketDetail ticket={selectedTicket} onClose={() => setSelectedTicket(null)} onSendMessage={handleSendMessage} onStatusChange={handleStatusChange} />
        </div>
      </div>

      <CreateTicketModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onSubmit={handleCreateTicket} />
    </div>
  );
}

function Button({ children, icon: Icon, onClick }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-all shadow-md active:scale-95">
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );
}

export default Tickets;
