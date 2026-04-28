import prisma from '../utils/prisma.js'

export const testDatabaseConnection = async (req, res, next) => {
  try {
    // Test the connection by querying the database
    await prisma.$queryRaw`SELECT 1`
    
    // Get database info
    const customerCount = await prisma.customer.count({ where: { userId: req.user.id } })
    const dealCount = await prisma.deal.count({ where: { userId: req.user.id } })
    const taskCount = await prisma.task.count({ where: { userId: req.user.id } })

    res.json({
      status: 'success',
      message: 'Database connection successful',
      database: {
        connected: true,
        timestamp: new Date().toISOString()
      },
      tables: {
        customers: customerCount,
        deals: dealCount,
        tasks: taskCount
      }
    })
  } catch (error) {
    console.error('Database connection error:', error)
    res.status(500).json({
      status: 'error',
      message: 'Database connection failed',
      error: error.message,
      database: {
        connected: false,
        timestamp: new Date().toISOString()
      }
    })
  }
}

export const getDatabaseStatus = async (req, res, next) => {
  try {
    const result = await prisma.$queryRaw`SELECT NOW() as current_time`
    
    res.json({
      status: 'success',
      message: 'Database is operational',
      database: {
        time: result[0].current_time,
        connected: true
      }
    })
  } catch (error) {
    console.error('Database status check error:', error)
    res.status(500).json({
      status: 'error',
      message: 'Unable to check database status',
      error: error.message,
      database: {
        connected: false
      }
    })
  }
}
