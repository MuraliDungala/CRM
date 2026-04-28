import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, ShoppingCart, Star, Calendar, ArrowUpRight, Loader2, Users, Briefcase, Zap } from 'lucide-react';
import { KPICard, KPIGrid } from '../components/Dashboard/KPICard';
import { RevenueChart, DealsChart, ConversionFunnelChart, MetricsGrid } from '../components/Dashboard/Charts';
import { Card, CardHeader, CardTitle, CardContent } from '../components/UI/Card';
import { DataTable } from '../components/UI/DataTable';
import { Badge } from '../components/UI/Badge';
import { Button } from '../components/UI/Button';
import { formatCurrencyINR } from '../utils/currencyFormatter';
import api from '../utils/secureApi';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [analytics, setAnalytics] = useState(null);
  const [performers, setPerformers] = useState([]);
  const [pipeline, setPipeline] = useState([]);
  const [recentLeads, setRecentLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [selectedPeriod]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [anaRes, perfRes, pipeRes, leadsRes] = await Promise.all([
        api.get(`${API_BASE}/analytics?range=${selectedPeriod}`),
        api.get(`${API_BASE}/analytics/top-performers?range=${selectedPeriod}`),
        api.get(`${API_BASE}/analytics/pipeline?range=${selectedPeriod}`),
        api.get(`${API_BASE}/leads?limit=5`)
      ]);

      setAnalytics(anaRes.data.metrics);
      setPerformers(perfRes.data.performers);
      setPipeline(pipeRes.data.pipeline);
      setRecentLeads(Array.isArray(leadsRes.data) ? leadsRes.data.slice(0, 5) : leadsRes.data.data?.slice(0, 5) || []);
    } catch (e) {
      console.error('Dashboard data error:', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !analytics) return <div className="flex items-center justify-center h-screen"><Loader2 className="w-12 h-12 animate-spin text-primary-600" /></div>;

  const kpiData = [
    { title: 'Total Revenue', value: formatCurrencyINR(analytics?.revenue?.current || 0), trend: analytics?.revenue?.trend, icon: DollarSign, iconBgColor: 'from-green-500 to-green-600', description: 'This period' },
    { title: 'New Leads', value: analytics?.leads?.current || 0, trend: analytics?.leads?.trend, icon: Zap, iconBgColor: 'from-primary-500 to-primary-600', description: 'vs previous' },
    { title: 'Conversion Rate', value: `${analytics?.conversionRate?.value || 0}%`, icon: TrendingUp, iconBgColor: 'from-purple-500 to-purple-600', description: 'Leads to Deals' },
    { title: 'Active Deals', value: analytics?.activeDeals || 0, icon: Briefcase, iconBgColor: 'from-amber-500 to-amber-600', description: 'Currently open' },
  ];

  const metrics = [
    { label: 'Revenue', value: formatCurrencyINR(analytics?.revenue?.current || 0), subtext: 'Total Won', gradient: 'from-green-500 to-green-600' },
    { label: 'Lead Count', value: analytics?.leads?.current || 0, subtext: 'New Prospects', gradient: 'from-primary-500 to-primary-600' },
    { label: 'Avg Deal', value: formatCurrencyINR(analytics?.avgDealSize?.value || 0), subtext: 'Per Win', gradient: 'from-blue-500 to-blue-600' },
    { label: 'Closed', value: analytics?.closedDeals || 0, subtext: 'Won Deals', gradient: 'from-purple-500 to-purple-600' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-white">Dashboard</h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">Real-time performance overview</p>
        </div>
        <div className="flex gap-2 bg-white dark:bg-neutral-800 p-1 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700">
          {['week', 'month', 'quarter', 'year'].map((period) => (
            <button key={period} onClick={() => setSelectedPeriod(period)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedPeriod === period ? 'bg-primary-600 text-white shadow-md' : 'text-neutral-500 hover:text-neutral-700'}`}>{period.charAt(0).toUpperCase() + period.slice(1)}</button>
          ))}
        </div>
      </div>

      <KPIGrid>{kpiData.map((kpi, i) => <KPICard key={i} {...kpi} />)}</KPIGrid>
      <MetricsGrid metrics={metrics} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={[ { name: 'Current', value: analytics?.revenue?.current || 0 }, { name: 'Previous', value: analytics?.revenue?.previous || 0 } ]} />
        <DealsChart data={pipeline.map(p => ({ name: p.stage.replace(/_/g, ' '), count: p.count }))} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader><CardTitle>Recent Leads</CardTitle></CardHeader>
            <CardContent>
              <DataTable 
                columns={[
                  { key: 'name', label: 'Lead', render: (_, row) => `${row.firstName} ${row.lastName}` },
                  { key: 'company', label: 'Company' },
                  { key: 'status', label: 'Status', render: (v) => <Badge variant="primary">{v}</Badge> },
                  { key: 'createdAt', label: 'Date', render: (v) => new Date(v).toLocaleDateString() }
                ]}
                data={recentLeads}
                searchPlaceholder="Filter leads..."
              />
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Star className="text-amber-500 w-5 h-5"/>Top Performers</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {performers.map((p, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div><p className="font-semibold text-neutral-900 dark:text-white">{p.name}</p><p className="text-xs text-neutral-500">{p.deals} deals</p></div>
                    <div className="text-right font-bold text-emerald-600">{p.formatted}</div>
                  </div>
                ))}
                {performers.length === 0 && <p className="text-center text-neutral-500 py-4">No data yet</p>}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><ArrowUpRight className="text-emerald-500 w-5 h-5"/>CRM Workflow</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                <div className="flex justify-between"><span>New Leads</span><span className="font-bold">{analytics?.leads?.current || 0}</span></div>
                <div className="flex justify-between"><span>Active Deals</span><span className="font-bold">{analytics?.activeDeals || 0}</span></div>
                <div className="flex justify-between"><span>Won Deals</span><span className="font-bold">{analytics?.closedDeals || 0}</span></div>
                <div className="mt-4 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg border border-neutral-100 dark:border-neutral-800">
                  <p className="text-xs font-semibold mb-1">Conversion Velocity</p>
                  <div className="w-full bg-neutral-200 dark:bg-neutral-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full" style={{ width: `${analytics?.conversionRate?.value || 0}%` }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
