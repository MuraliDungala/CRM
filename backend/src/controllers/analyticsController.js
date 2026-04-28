import prisma from '../utils/prisma.js';

/**
 * Calculate date range based on the range parameter
 * @param {string} range - 'week', 'month', 'quarter', or 'year'
 * @returns {Date} Start date for the range
 */
const getDateRangeStart = (range) => {
  const now = new Date();
  const daysMap = {
    week: 7,
    month: 30,
    quarter: 90,
    year: 365,
  };

  const days = daysMap[range] || 30; // Default to month
  const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

  console.log(`📊 Analytics range: ${range} (${days} days from ${startDate.toISOString()})`);
  return startDate;
};

/**
 * Get analytics data with date range filtering
 * GET /api/analytics?range=week|month|quarter|year
 */
export const getAnalytics = async (req, res, next) => {
  try {
    const { range = 'month' } = req.query;
    const startDate = getDateRangeStart(range);

    console.log(`🔍 Fetching analytics for ${range} (from: ${startDate.toISOString()})`);

    // Query all relevant data for the date range
    const [leads, deals, conversions, revenue] = await Promise.all([
      // Count new leads in range
      prisma.lead.count({
        where: {
          userId: req.user.id,
          createdAt: {
            gte: startDate,
          },
        },
      }),

      // Count active deals in range
      prisma.deal.count({
        where: {
          userId: req.user.id,
          createdAt: {
            gte: startDate,
          },
          stage: { not: 'CLOSED_LOST' }, // Exclude lost deals
        },
      }),

      // Get converted deals (CLOSED_WON) for conversion rate
      prisma.deal.count({
        where: {
          userId: req.user.id,
          createdAt: {
            gte: startDate,
          },
          stage: 'CLOSED_WON',
        },
      }),

      // Calculate total revenue (sum of deal amounts marked as won)
      prisma.deal.aggregate({
        where: {
          userId: req.user.id,
          createdAt: {
            gte: startDate,
          },
          stage: 'CLOSED_WON',
        },
        _sum: {
          amount: true,
        },
      }),
    ]);

    // Calculate conversion rate
    const totalDeals = leads > 0 ? leads : 1; // Avoid division by zero
    const conversionRate = ((conversions / totalDeals) * 100).toFixed(1);

    // Calculate average deal size
    const avgDealSize =
      conversions > 0
        ? Math.round((revenue._sum.amount || 0) / conversions)
        : 0;

    // Previous period comparison (for trend calculation)
    const prevRangeStart = new Date(startDate.getTime() - getDateRangeStart(range).getTime());
    const prevLeads = await prisma.lead.count({
        where: {
          userId: req.user.id,
          createdAt: {
            gte: prevRangeStart,
            lt: startDate,
          },
        },
    });

    const prevRevenue = await prisma.deal.aggregate({
      where: {
        userId: req.user.id,
        createdAt: {
          gte: prevRangeStart,
          lt: startDate,
        },
        stage: 'CLOSED_WON',
      },
      _sum: {
        amount: true,
      },
    });

    // Calculate trends
    const currentRevenue = revenue._sum.amount || 0;
    const previousRevenue = prevRevenue._sum.amount || 0;
    const revenueTrend =
      previousRevenue > 0
        ? (((currentRevenue - previousRevenue) / previousRevenue) * 100).toFixed(1)
        : 0;

    const leadTrend =
      prevLeads > 0 ? (((leads - prevLeads) / prevLeads) * 100).toFixed(1) : 0;

    const responseData = {
      success: true,
      range,
      period: {
        start: startDate.toISOString(),
        end: new Date().toISOString(),
      },
      metrics: {
        revenue: {
          current: currentRevenue,
          previous: previousRevenue,
          trend: revenueTrend,
          formatted: `₹${currentRevenue.toLocaleString('en-IN')}`,
        },
        leads: {
          current: leads,
          previous: prevLeads,
          trend: leadTrend,
        },
        conversionRate: {
          value: parseFloat(conversionRate),
          previous: 0, // Would calculate from previous period
        },
        avgDealSize: {
          value: avgDealSize,
          formatted: `₹${avgDealSize.toLocaleString('en-IN')}`,
        },
        activeDeals: deals,
        closedDeals: conversions,
      },
      timestamp: new Date().toISOString(),
    };

    console.log(`✅ Analytics data retrieved for ${range}:`, {
      leads,
      deals,
      conversions,
      revenue: currentRevenue,
      conversionRate,
      avgDealSize,
    });

    res.status(200).json(responseData);
  } catch (error) {
    console.error('❌ Error fetching analytics:', error);
    next(error);
  }
};

/**
 * Get top performers for the given date range
 * GET /api/analytics/top-performers?range=week|month|quarter|year
 */
export const getTopPerformers = async (req, res, next) => {
  try {
    const { range = 'month' } = req.query;
    const startDate = getDateRangeStart(range);

    console.log(`🏆 Fetching top performers for ${range}`);

    // Get users with most closed deals and total revenue
    const performers = await prisma.deal.groupBy({
      by: ['userId'],
      where: {
        userId: req.user.id,
        createdAt: {
          gte: startDate,
        },
        stage: 'CLOSED_WON',
      },
      _count: {
        id: true, // Count deals
      },
      _sum: {
        amount: true, // Sum revenue
      },
      orderBy: [
        { _sum: { amount: 'desc' } }, // Sort by revenue first
      ],
      take: 5, // Top 5 performers
    });

    // Fetch user details for each performer
    const performerDetails = await Promise.all(
      performers.map(async (perf) => {
        const user = await prisma.user.findUnique({
          where: { id: perf.userId },
          select: { id: true, firstName: true, lastName: true, email: true },
        });

        return {
          userId: perf.userId,
          name: user ? `${user.firstName} ${user.lastName}` : 'Unknown',
          email: user?.email,
          deals: perf._count.id,
          revenue: perf._sum.amount || 0,
          formatted: `₹${(perf._sum.amount || 0).toLocaleString('en-IN')}`,
        };
      })
    );

    console.log(`✅ Top performers retrieved: ${performerDetails.length} users`);

    res.status(200).json({
      success: true,
      range,
      performers: performerDetails,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('❌ Error fetching top performers:', error);
    next(error);
  }
};

/**
 * Get sales pipeline data for the given date range
 * GET /api/analytics/pipeline?range=week|month|quarter|year
 */
export const getPipelineAnalytics = async (req, res, next) => {
  try {
    const { range = 'month' } = req.query;
    const startDate = getDateRangeStart(range);

    console.log(`📈 Fetching pipeline analytics for ${range}`);

    // Group deals by stage for the date range
    const pipeline = await prisma.deal.groupBy({
      by: ['stage'],
      where: {
        userId: req.user.id,
        createdAt: {
          gte: startDate,
        },
      },
      _count: {
        id: true,
      },
      _sum: {
        amount: true,
      },
    });

    // Format response with stage details
    const pipelineData = pipeline.map((stage) => ({
      stage: stage.stage,
      count: stage._count.id,
      revenue: stage._sum.amount || 0,
      formatted: `₹${(stage._sum.amount || 0).toLocaleString('en-IN')}`,
    }));

    console.log(`✅ Pipeline analytics retrieved: ${pipelineData.length} stages`);

    res.status(200).json({
      success: true,
      range,
      pipeline: pipelineData,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('❌ Error fetching pipeline analytics:', error);
    next(error);
  }
};

export default {
  getAnalytics,
  getTopPerformers,
  getPipelineAnalytics,
};
