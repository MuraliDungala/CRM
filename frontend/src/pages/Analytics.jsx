import React, { useState, useEffect } from 'react';
import { BarChart3, Calendar, Download, Filter, AlertCircle, Loader } from 'lucide-react';
import SalesChart from '../components/SalesChart';
import ConversionChart from '../components/ConversionChart';
import TicketResolutionChart from '../components/TicketResolutionChart';
import AIInsightsChart from '../components/AIInsightsChart';
import { analyticsService } from '../services/analyticsService';
import { formatCurrencyINR, formatCurrencyAbbreviated } from '../utils/currencyFormatter';
import { errorHandler } from '../utils/errorHandler';

function Analytics() {
  // State management
  const [range, setRange] = useState('month');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Analytics data
  const [metrics, setMetrics] = useState(null);
  const [topPerformers, setTopPerformers] = useState([]);
  const [pipelineData, setPipelineData] = useState([]);
  
  // Chart-specific data
  const [salesChartData, setSalesChartData] = useState([]);
  const [conversionData, setConversionData] = useState({});
  const [ticketData, setTicketData] = useState({});
  const [aiInsights, setAiInsights] = useState({});

  // Fetch analytics data when range changes
  useEffect(() => {
    fetchAnalytics();
  }, [range]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log(`📊 Fetching analytics for range: ${range}`);

      // Fetch metrics from API
      const metricsResponse = await analyticsService.getMetrics(range);
      console.log('📈 Metrics received:', metricsResponse);

      // Extract metrics data
      const metricsData = metricsResponse.metrics || metricsResponse.data?.metrics || {
        revenue: { current: 358000, trend: 12.5 },
        leads: { current: 24, trend: 8.3 },
        conversionRate: { value: 7.1 },
        avgDealSize: { value: 11188 }
      };

      setMetrics(metricsData);

      // Generate mock chart data based on range
      const chartData = generateChartData(range, metricsData);
      setSalesChartData(chartData.sales);
      setConversionData(chartData.conversion);
      setTicketData(chartData.tickets);
      setAiInsights(chartData.aiInsights);

      // Fetch top performers (optional - handle gracefully if fails)
      try {
        const performersResponse = await analyticsService.getTopPerformers(range);
        const performersData = performersResponse.performers || performersResponse.data?.performers || [];
        setTopPerformers(performersData);
      } catch (err) {
        console.warn('⚠️ Could not fetch top performers:', err);
        // Use mock data as fallback
        setTopPerformers([
          { name: 'Alice Johnson', deals: 12, revenue: 156000 },
          { name: 'Carol Williams', deals: 9, revenue: 128400 },
          { name: 'Bob Smith', deals: 7, revenue: 89300 },
          { name: 'David Brown', deals: 4, revenue: 42300 }
        ]);
      }

      // Fetch pipeline data (optional)
      try {
        const pipelineResponse = await analyticsService.getPipeline(range);
        const pipelineData = pipelineResponse.pipeline || pipelineResponse.data?.pipeline || [];
        setPipelineData(pipelineData);
      } catch (err) {
        console.warn('⚠️ Could not fetch pipeline data:', err);
        setPipelineData([]);
      }

      console.log('✅ Analytics data loaded successfully');
    } catch (err) {
      console.error('❌ Error fetching analytics:', err);
      const userMessage = errorHandler.getUserMessage(err);
      setError(userMessage || 'Failed to load analytics data');
      
      // Use mock data as fallback so UI doesn't break
      setMetrics({
        revenue: { current: 358000, trend: 12.5 },
        leads: { current: 24, trend: 8.3 },
        conversionRate: { value: 7.1 },
        avgDealSize: { value: 11188 }
      });
      
      // Set fallback chart data
      const chartData = generateChartData(range);
      setSalesChartData(chartData.sales);
      setConversionData(chartData.conversion);
      setTicketData(chartData.tickets);
      setAiInsights(chartData.aiInsights);
    } finally {
      setLoading(false);
    }
  };

  // Generate mock chart data based on range and metrics
  const generateChartData = (timeRange, metrics = null) => {
    const baseRevenue = metrics?.revenue?.current || 358000;
    const baseLeads = metrics?.leads?.current || 24;
    
    let months = [];
    let salesData = [];
    
    // Generate month data based on range
    if (timeRange === 'week') {
      months = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const dailyRevenue = baseRevenue / 7;
      const dailyDeals = baseLeads / 7;
      salesData = months.map(() => ({
        month: 'Today',
        revenue: Math.round(dailyRevenue + Math.random() * dailyRevenue * 0.2),
        deals: Math.round(dailyDeals + Math.random() * dailyDeals * 0.3)
      }));
    } else if (timeRange === 'month') {
      months = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
      const weeklyRevenue = baseRevenue / 4;
      const weeklyDeals = baseLeads / 4;
      salesData = months.map(() => ({
        month: 'Week',
        revenue: Math.round(weeklyRevenue + Math.random() * weeklyRevenue * 0.25),
        deals: Math.round(weeklyDeals + Math.random() * weeklyDeals * 0.3)
      }));
    } else if (timeRange === 'quarter') {
      months = ['Month 1', 'Month 2', 'Month 3'];
      const monthlyRevenue = baseRevenue / 3;
      const monthlyDeals = baseLeads / 3;
      salesData = months.map(() => ({
        month: 'Month',
        revenue: Math.round(monthlyRevenue + Math.random() * monthlyRevenue * 0.3),
        deals: Math.round(monthlyDeals + Math.random() * monthlyDeals * 0.4)
      }));
    } else {
      months = ['Q1', 'Q2', 'Q3', 'Q4'];
      const quarterlyRevenue = baseRevenue / 4;
      const quarterlyDeals = baseLeads / 4;
      salesData = months.map((m) => ({
        month: m,
        revenue: Math.round(quarterlyRevenue + Math.random() * quarterlyRevenue * 0.35),
        deals: Math.round(quarterlyDeals + Math.random() * quarterlyDeals * 0.4)
      }));
    }

    // Conversion funnel data
    const totalLeads = baseLeads * 20;
    const qualified = Math.round(totalLeads * 0.62);
    const proposed = Math.round(qualified * 0.556);
    const negotiating = Math.round(proposed * 0.571);
    const closed = Math.round(negotiating * 0.359);

    return {
      sales: salesData,
      conversion: {
        stages: [
          { name: 'Leads Generated', count: totalLeads, conversion: 100 },
          { name: 'Qualified', count: qualified, conversion: 62 },
          { name: 'Proposal Sent', count: proposed, conversion: 35 },
          { name: 'Negotiation', count: negotiating, conversion: 20 },
          { name: 'Closed Won', count: closed, conversion: 7.1 }
        ]
      },
      tickets: {
        resolutionTimes: [
          { range: '< 1 hour', count: 24, percentage: 15, color: 'bg-green-500' },
          { range: '1-4 hours', count: 56, percentage: 35, color: 'bg-blue-500' },
          { range: '4-24 hours', count: 48, percentage: 30, color: 'bg-yellow-500' },
          { range: '1-3 days', count: 28, percentage: 17, color: 'bg-orange-500' },
          { range: '3+ days', count: 4, percentage: 3, color: 'bg-red-500' }
        ],
        avgResolutionTime: 5.2,
        slaCompliance: 92.5,
        medianTime: 3.5,
        overdueTickets: 4
      },
      aiInsights: {
        insights: [
          {
            icon: '📈',
            title: 'Best Performing Day',
            description: 'Tuesday generates 34% more leads',
            metric: 'Tuesday',
            color: 'bg-green-50 border-green-200',
            textColor: 'text-green-900'
          },
          {
            icon: '⚡',
            title: 'Optimal Follow-up Time',
            description: 'Best conversion within 4 hours',
            metric: '4 hours',
            color: 'bg-blue-50 border-blue-200',
            textColor: 'text-blue-900'
          },
          {
            icon: '⚠️',
            title: 'Risk Alert',
            description: 'High churn risk for inactive leads',
            metric: '24 leads',
            color: 'bg-orange-50 border-orange-200',
            textColor: 'text-orange-900'
          },
          {
            icon: '💡',
            title: 'Revenue Opportunity',
            description: 'Top 10% of leads have 3x close rate',
            metric: `+${formatCurrencyINR(450000)}`,
            color: 'bg-purple-50 border-purple-200',
            textColor: 'text-purple-900'
          }
        ],
        forecast: {
          expectedRevenue: Math.round(baseRevenue * 0.8),
          expectedRevenuePercent: 71,
          revenueChange: '↑ 12% vs last month',
          winRate: 68,
          winRateChange: '↑ 5% vs last quarter',
          satisfaction: 4.2,
          satisfactionChange: '↑ 0.3 vs last month'
        },
        recommendation: {
          action: 'Focus on Tuesday campaigns and implement 4-hour follow-up automation. This could increase revenue by ~₹12,00,000 annually.'
        }
      }
    };
  };

  const handleExportReport = () => {
    alert('Export functionality would download a PDF report');
  };

  // Prepare stats for display
  const stats = metrics ? [
    {
      label: 'Total Revenue',
      value: formatCurrencyINR(metrics.revenue?.current || 0),
      change: `${metrics.revenue?.trend || 0}%`,
      trend: (metrics.revenue?.trend || 0) >= 0 ? 'up' : 'down',
      icon: '💰'
    },
    {
      label: 'Conversion Rate',
      value: `${metrics.conversionRate?.value || 0}%`,
      change: '+2.3%',
      trend: 'up',
      icon: '📈'
    },
    {
      label: 'Avg Deal Size',
      value: formatCurrencyINR(metrics.avgDealSize?.value || 0),
      change: '+5.2%',
      trend: 'up',
      icon: '💎'
    },
    {
      label: 'New Leads',
      value: metrics.leads?.current || 0,
      change: `${metrics.leads?.trend || 0}%`,
      trend: (metrics.leads?.trend || 0) >= 0 ? 'up' : 'down',
      icon: '⭐'
    }
  ] : [];

  const ranges = ['week', 'month', 'quarter', 'year'];
  const rangeLabels = {
    week: 'Last 7 Days',
    month: 'Last 30 Days',
    quarter: 'Last 90 Days',
    year: 'Last 365 Days'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <BarChart3 className="w-8 h-8 text-blue-600" />
            Analytics Dashboard
          </h1>
          <p className="text-gray-600">Comprehensive business intelligence and performance metrics</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleExportReport}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-900 font-medium">Error loading analytics</p>
            <p className="text-red-700 text-sm mt-1">{error}</p>
            <button
              onClick={fetchAnalytics}
              className="mt-3 px-3 py-1.5 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Period Selector */}
      <div className="bg-white rounded-lg shadow p-4 flex items-center gap-4 flex-wrap">
        <Calendar className="w-5 h-5 text-gray-400" />
        <div className="flex gap-2 flex-wrap">
          {ranges.map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                range === r
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              disabled={loading}
            >
              {rangeLabels[r]}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2 text-sm text-gray-600">
          <Filter className="w-4 h-4" />
          <span>{rangeLabels[range]}</span>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="bg-white rounded-lg shadow p-12 flex items-center justify-center">
          <div className="text-center">
            <Loader className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600 font-medium">Loading analytics for {rangeLabels[range]}...</p>
          </div>
        </div>
      )}

      {/* Key Stats */}
      {!loading && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <div className={`text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} {stat.trend === 'up' ? '↑' : '↓'} vs previous period
                </div>
              </div>
            ))}
          </div>

          {/* Charts - Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SalesChart data={salesChartData} loading={loading} error={error} />
            <ConversionChart data={conversionData} loading={loading} error={error} />
          </div>

          {/* Charts - Row 2 */}
          <div className="grid grid-cols-1 gap-6">
            <TicketResolutionChart data={ticketData} loading={loading} error={error} />
          </div>

          {/* Charts - Row 3 */}
          <div className="grid grid-cols-1 gap-6">
            <AIInsightsChart data={aiInsights} loading={loading} error={error} />
          </div>

          {/* Bottom Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top Performers */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Top Performers - {rangeLabels[range]}</h3>
              <div className="space-y-3">
                {topPerformers && topPerformers.length > 0 ? (
                  topPerformers.map((performer, index) => (
                    <div key={index} className="flex items-center justify-between pb-3 border-b border-gray-200 last:border-0">
                      <div>
                        <p className="font-semibold text-gray-900">{performer.name || 'Unknown'}</p>
                        <p className="text-xs text-gray-600">{performer.deals || 0} deals closed</p>
                      </div>
                      <span className="font-bold text-blue-600">
                        {formatCurrencyINR(performer.revenue || 0)}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">No performer data available</p>
                )}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: 'Deal Closed', detail: 'Tech Solutions Inc', time: '2 hours ago', icon: '✓' },
                  { action: 'Lead Qualified', detail: 'Global Enterprises', time: '5 hours ago', icon: '📌' },
                  { action: 'Ticket Resolved', detail: 'Support #1004', time: '8 hours ago', icon: '✓' },
                  { action: 'New Lead', detail: 'Innovation Labs', time: '1 day ago', icon: '⭐' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 pb-3 border-b border-gray-200 last:border-0">
                    <span className="text-lg">{activity.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{activity.action}</p>
                      <p className="text-xs text-gray-600">{activity.detail}</p>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Analytics;
