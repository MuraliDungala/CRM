import React, { useState, useEffect } from 'react';
import { Plus, LayoutGrid, List, Trash2, Edit2, UserCheck, RefreshCw, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LeadModal from '../components/LeadModal';
import PipelineBoard from '../components/PipelineBoard';
import { leadService } from '../services/leadService';
import { DataTable } from '../components/UI/DataTable';
import { Badge } from '../components/UI/Badge';
import { Button } from '../components/UI/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/UI/Card';
import { PageTransition } from '../components/Layout/PageTransition';
import { formatCurrencyINR } from '../utils/currencyFormatter';

function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [viewMode, setViewMode] = useState('kanban');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => { 
    fetchLeads();
  }, []);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await leadService.getAll();
      console.log('📥 Fetched leads:', data);
      const leadsArray = Array.isArray(data) ? data : data.data || [];
      setLeads(leadsArray);
    } catch (err) {
      console.error('❌ Error fetching leads:', err);
      setError('Failed to load leads. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddLead = () => {
    setEditingLead(null);
    setIsModalOpen(true);
  };

  const handleEditLead = (lead) => {
    setEditingLead(lead);
    setIsModalOpen(true);
  };

  const handleDeleteLead = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadService.delete(id);
        setLeads(leads.filter(lead => lead.id !== id));
        setSuccessMessage('Lead deleted successfully');
      } catch (err) {
        console.error('Error deleting lead:', err);
        alert('Failed to delete lead');
      }
    }
  };

  const handleConvertLead = async (lead) => {
    if (lead.status === 'CONVERTED') return;
    if (window.confirm(`Convert ${lead.firstName} ${lead.lastName} to a Client?`)) {
      try {
        setLoading(true);
        await leadService.convert(lead.id);
        await fetchLeads();
        setSuccessMessage('Lead successfully converted to Client!');
      } catch (err) {
        console.error('Conversion error:', err);
        alert('Failed to convert lead.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSubmitLead = async (formData) => {
    try {
      setLoading(true);
      if (editingLead) {
        await leadService.update(editingLead.id, formData);
        setSuccessMessage('Lead updated successfully');
      } else {
        await leadService.create(formData);
        setSuccessMessage('New lead added successfully!');
      }
      await fetchLeads();
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error saving lead:', err);
      alert(err.message || 'Failed to save lead. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDragStart = (e, lead) => {
    e.dataTransfer.setData('leadId', lead.id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e, targetStatus) => {
    const leadId = e.dataTransfer.getData('leadId');
    if (!leadId) return;

    try {
      // Optimistic UI update
      const updatedLeads = leads.map(l => l.id == leadId ? { ...l, status: targetStatus } : l);
      setLeads(updatedLeads);

      await leadService.updateStage(leadId, targetStatus);
      setSuccessMessage(`Lead moved to ${targetStatus}`);
    } catch (err) {
      console.error('Failed to update stage:', err);
      fetchLeads(); // Revert on failure
    }
  };

  const leadColumns = [
    { key: 'firstName', label: 'Lead Name', render: (_, row) => `${row.firstName} ${row.lastName}` },
    { key: 'company', label: 'Company' },
    { key: 'status', label: 'Status', render: (val) => (
      <Badge variant={val === 'CONVERTED' ? 'success' : val === 'LOST' ? 'danger' : 'primary'}>{val}</Badge>
    )},
    { key: 'budget', label: 'Budget', render: (v) => formatCurrencyINR(v || 0) },
  ];

  const renderLeadActions = (lead) => (
    <div className="flex gap-1">
      <Button variant="ghost" size="sm" icon={Edit2} onClick={() => handleEditLead(lead)} />
      <Button variant="ghost" size="sm" icon={UserCheck} onClick={() => handleConvertLead(lead)} disabled={lead.status === 'CONVERTED'} />
      <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDeleteLead(lead.id)} className="text-red-500 hover:bg-red-50" />
    </div>
  );

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Success Message Toast */}
        <AnimatePresence>
          {successMessage && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-24 right-8 z-50 bg-emerald-600 text-white px-6 py-3 rounded-xl shadow-lg font-semibold flex items-center gap-2"
            >
              <UserCheck className="w-5 h-5" />
              {successMessage}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Sales Pipeline</h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-1">Manage leads and track conversions</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" icon={RefreshCw} onClick={fetchLeads} disabled={loading} title="Refresh Data" />
            <Button icon={Plus} onClick={handleAddLead} size="lg">Add Lead</Button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-xl flex items-center gap-3 text-red-700 dark:text-red-300">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
            <button onClick={fetchLeads} className="ml-auto font-bold underline">Try Again</button>
          </div>
        )}

        <div className="flex gap-2 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl w-fit">
          <Button variant={viewMode === 'kanban' ? 'primary' : 'ghost'} icon={LayoutGrid} onClick={() => setViewMode('kanban')}>Kanban</Button>
          <Button variant={viewMode === 'table' ? 'primary' : 'ghost'} icon={List} onClick={() => setViewMode('table')}>Table</Button>
        </div>

        {viewMode === 'table' ? (
          <Card className="border-none shadow-soft">
            <CardContent className="pt-6">
              <DataTable 
                columns={leadColumns} 
                data={leads} 
                searchPlaceholder="Search leads..." 
                renderActions={renderLeadActions}
                onRowClick={(row) => handleEditLead(row)}
              />
            </CardContent>
          </Card>
        ) : (
          <PipelineBoard 
            leads={leads} 
            onEdit={handleEditLead} 
            onDelete={handleDeleteLead} 
            onConvert={handleConvertLead}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            loading={loading}
          />
        )}

        <LeadModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          initialData={editingLead} 
          onSubmit={handleSubmitLead} 
        />
      </div>
    </PageTransition>
  );
}

export default Leads;
