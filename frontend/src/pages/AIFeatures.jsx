import React, { useState, useEffect } from 'react';
import { Brain, Zap, BarChart3, TrendingUp, TrendingDown, Target, RefreshCw, Send, Loader, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { leadService } from '../services/leadService';
import { aiService } from '../services/aiService';
import { PageTransition } from '../components/Layout/PageTransition';

function AIFeatures() {
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [scoring, setScoring] = useState(null);
  const [scoringLoading, setScoringLoading] = useState(false);
  const [suggestion, setSuggestion] = useState('');
  const [suggestionLoading, setSuggestionLoading] = useState(false);
  const [responseInput, setResponseInput] = useState('');
  const [responseType, setResponseType] = useState('SALES_EMAIL');
  const [generatedResponse, setGeneratedResponse] = useState('');
  const [responseLoading, setResponseLoading] = useState(false);

  useEffect(() => { fetchLeads() }, []);

  const fetchLeads = async () => {
    try {
      const data = await leadService.getAll();
      const arr = Array.isArray(data) ? data : data.data || [];
      setLeads(arr);
      if (arr.length > 0) { setSelectedLead(arr[0]); fetchScore(arr[0].id); }
    } catch (e) {
      console.error('Error fetching leads:', e);
    }
  };

  const fetchScore = async (leadId) => {
    setScoringLoading(true);
    try {
      const data = await leadService.getScore(leadId);
      setScoring(data);
    } catch (e) {
      console.error('Score error:', e);
      setScoring({ score: 0, priority: 'LOW', breakdown: { sourceScore: 0, stageScore: 0, engagementScore: 0, dataQuality: 0 } });
    } finally { setScoringLoading(false); }
  };

  const handleSelectLead = (lead) => {
    setSelectedLead(lead);
    fetchScore(lead.id);
    setSuggestion('');
    setGeneratedResponse('');
  };

  const handleGenerateResponse = async () => {
    setResponseLoading(true);
    try {
      const data = await aiService.suggestResponse({
        type: responseType,
        leadName: selectedLead ? `${selectedLead.firstName} ${selectedLead.lastName}` : 'Lead',
        ticketSubject: responseInput || 'General inquiry',
        lastMessage: responseInput,
        context: selectedLead?.company || ''
      });
      setGeneratedResponse(data.suggestion || data);
    } catch (e) {
      console.error(e);
      setGeneratedResponse('Unable to generate response. Please try again.');
    } finally { setResponseLoading(false); }
  };

  const getScoreColor = (score) => score >= 75 ? 'text-emerald-500' : score >= 40 ? 'text-amber-500' : 'text-red-500';
  const getScoreGradient = (score) => score >= 75 ? 'from-emerald-500 to-teal-500' : score >= 40 ? 'from-amber-500 to-orange-500' : 'from-red-500 to-pink-500';

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600"><Brain className="w-6 h-6 text-white"/></div>
          <div><h1 className="text-3xl font-bold text-neutral-900 dark:text-white">AI Features</h1><p className="text-neutral-600 dark:text-neutral-400 text-sm">Intelligent scoring, suggestions & predictions</p></div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[{ icon: Zap, title: 'Lead Scoring', desc: 'AI-powered lead qualification', color: 'from-blue-500 to-cyan-500' },
            { icon: Sparkles, title: 'Smart Suggestions', desc: 'Contextual next-best-actions', color: 'from-purple-500 to-pink-500' },
            { icon: BarChart3, title: 'Predictive Analytics', desc: 'Forecast trends & outcomes', color: 'from-amber-500 to-orange-500' }
          ].map((f, i) => (
            <div key={i} className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${f.color} flex items-center justify-center mb-3`}><f.icon className="w-5 h-5 text-white"/></div>
              <h3 className="font-bold text-neutral-900 dark:text-white">{f.title}</h3>
              <p className="text-sm text-neutral-500 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lead Scoring Panel */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-6 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">Lead Scoring Analysis</h2>

              {/* Lead Selector */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
                {leads.slice(0, 8).map(lead => (
                  <button key={lead.id} onClick={() => handleSelectLead(lead)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${selectedLead?.id === lead.id ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300'}`}>
                    <p className="text-sm font-semibold text-neutral-900 dark:text-white truncate">{lead.firstName} {lead.lastName}</p>
                    <p className="text-xs text-neutral-500 truncate">{lead.company}</p>
                  </button>
                ))}
              </div>

              {selectedLead && scoring && !scoringLoading && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Score Circle */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="relative w-32 h-32">
                      <svg className="w-32 h-32 -rotate-90" viewBox="0 0 36 36">
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e5e7eb" strokeWidth="3"/>
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" className={`stroke-current ${getScoreColor(scoring.score)}`} strokeWidth="3" strokeDasharray={`${scoring.score}, 100`} strokeLinecap="round"/>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-3xl font-bold ${getScoreColor(scoring.score)}`}>{scoring.score}</span>
                        <span className="text-xs text-neutral-500">/ 100</span>
                      </div>
                    </div>
                    <span className={`mt-2 px-3 py-1 rounded-full text-xs font-bold ${scoring.priority === 'HIGH' ? 'bg-emerald-100 text-emerald-700' : scoring.priority === 'MEDIUM' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>{scoring.priority} PRIORITY</span>
                  </div>

                  {/* Score Breakdown */}
                  <div className="md:col-span-2 space-y-3">
                    <h3 className="text-sm font-bold text-neutral-900 dark:text-white">Score Breakdown</h3>
                    {[{ label: 'Source Quality', value: scoring.breakdown?.sourceScore || 0, max: 25, color: 'bg-blue-500' },
                      { label: 'Pipeline Stage', value: scoring.breakdown?.stageScore || 0, max: 100, color: 'bg-purple-500' },
                      { label: 'Engagement', value: scoring.breakdown?.engagementScore || 0, max: 20, color: 'bg-emerald-500' },
                      { label: 'Data Quality', value: scoring.breakdown?.dataQuality || 0, max: 10, color: 'bg-amber-500' }
                    ].map(b => (
                      <div key={b.label}>
                        <div className="flex justify-between text-xs mb-1"><span className="font-medium text-neutral-600 dark:text-neutral-400">{b.label}</span><span className="font-bold text-neutral-900 dark:text-white">{b.value}/{b.max}</span></div>
                        <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2"><div className={`${b.color} h-2 rounded-full transition-all`} style={{ width: `${(b.value / b.max) * 100}%` }}/></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {scoringLoading && <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"/></div>}
            </div>

            {/* AI Response Generator */}
            <div className="p-6 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5 text-purple-500"/>AI Response Generator</h2>
              <div className="flex gap-2 mb-3">
                {[{ v: 'SALES_EMAIL', l: 'Sales Email' }, { v: 'SUPPORT_REPLY', l: 'Support Reply' }].map(t => (
                  <button key={t.v} onClick={() => setResponseType(t.v)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${responseType === t.v ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300' : 'text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-700'}`}>{t.l}</button>
                ))}
              </div>
              <textarea value={responseInput} onChange={e => setResponseInput(e.target.value)} rows={2} placeholder={responseType === 'SALES_EMAIL' ? 'Context for the sales email...' : 'Customer query to respond to...'} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600 text-neutral-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 text-sm mb-3"/>
              <button onClick={handleGenerateResponse} disabled={responseLoading} className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-lg disabled:opacity-60 text-sm">
                {responseLoading ? <Loader className="w-4 h-4 animate-spin"/> : <Sparkles className="w-4 h-4"/>}Generate
              </button>
              {generatedResponse && (
                <div className="mt-4 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-700/50 border border-neutral-200 dark:border-neutral-600">
                  <p className="text-xs font-semibold text-neutral-500 mb-2">Generated Response:</p>
                  <p className="text-sm text-neutral-800 dark:text-neutral-200 whitespace-pre-line">{generatedResponse}</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <h3 className="font-bold text-neutral-900 dark:text-white mb-4">Pipeline Health</h3>
              {[{ label: 'Avg Lead Score', value: leads.length > 0 ? Math.round(leads.reduce((a, l) => a + (l.score || 50), 0) / leads.length) : 0, color: 'bg-emerald-500' },
                { label: 'High-Quality Leads', value: Math.round((leads.filter(l => ['QUALIFIED', 'PROPOSAL_SENT', 'NEGOTIATION', 'CONVERTED'].includes(l.status)).length / Math.max(leads.length, 1)) * 100), color: 'bg-blue-500' },
                { label: 'Conversion Rate', value: Math.round((leads.filter(l => l.status === 'CONVERTED').length / Math.max(leads.length, 1)) * 100), color: 'bg-purple-500' }
              ].map(s => (
                <div key={s.label} className="mb-4">
                  <div className="flex justify-between text-sm mb-1"><span className="text-neutral-600 dark:text-neutral-400">{s.label}</span><span className="font-bold text-neutral-900 dark:text-white">{s.value}%</span></div>
                  <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2"><div className={`${s.color} h-2 rounded-full`} style={{ width: `${s.value}%` }}/></div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <h3 className="font-bold text-neutral-900 dark:text-white mb-3">Lead Status Distribution</h3>
              {['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL_SENT', 'NEGOTIATION', 'CONVERTED'].map(status => {
                const count = leads.filter(l => l.status === status).length;
                return (
                  <div key={status} className="flex items-center justify-between py-1.5 text-sm">
                    <span className="text-neutral-600 dark:text-neutral-400">{status.replace(/_/g, ' ')}</span>
                    <span className="font-bold text-neutral-900 dark:text-white">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default AIFeatures;
