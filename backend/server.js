import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import customerRoutes from './src/routes/customerRoutes.js'
import dbRoutes from './src/routes/dbRoutes.js'
import authRoutes from './src/routes/authRoutes.js'
import userRoutes from './src/routes/userRoutes.js'
import leadRoutes from './src/routes/leadRoutes.js'
import ticketRoutes from './src/routes/ticketRoutes.js'
import taskRoutes from './src/routes/taskRoutes.js'
import aiRoutes from './src/routes/aiRoutes.js'
import notificationRoutes from './src/routes/notificationRoutes.js'
import analyticsRoutes from './src/routes/analyticsRoutes.js'
import clientRoutes from './src/routes/clientRoutes.js'
import communicationRoutes from './src/routes/communicationRoutes.js'
import { errorHandler } from './src/middleware/errorHandler.js'
import { protect } from './src/middleware/authMiddleware.js'
import { initAutomation } from './src/utils/automation.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176', 'http://localhost:3000', process.env.FRONTEND_URL || 'http://localhost:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-Client-Version', 'X-CSRF-Token', 'X-Request-ID']
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString()
  console.log(`📨 [${timestamp}] ${req.method} ${req.url}`)
  next()
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// Test route
app.get('/api/test', (req, res) => {
  console.log('✅ Test route hit')
  res.json({ status: 'OK', message: 'Server working', timestamp: new Date().toISOString() })
})

// Test database connection
app.get('/api/test-db', async (req, res) => {
  try {
    const { PrismaClient } = await import('@prisma/client')
    const prisma = new PrismaClient()
    
    // Test raw connection
    await prisma.$queryRaw`SELECT 1`
    
    // Get table counts
    const [users, leads, deals, tickets, customers, tasks, clients] = await Promise.all([
      prisma.user.count(),
      prisma.lead.count(),
      prisma.deal.count(),
      prisma.ticket.count(),
      prisma.customer.count(),
      prisma.task.count(),
      prisma.client.count(),
    ])

    await prisma.$disconnect()

    console.log('✅ Database connection test passed')
    res.json({
      status: 'success',
      message: 'Database Connected Successfully',
      database: { connected: true, provider: 'PostgreSQL', timestamp: new Date().toISOString() },
      tables: { users, leads, deals, tickets, customers, tasks, clients },
    })
  } catch (error) {
    console.error('❌ Database connection failed:', error.message)
    res.status(500).json({
      status: 'error',
      message: 'Database connection failed',
      error: error.message,
    })
  }
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/leads', leadRoutes)
app.use('/api/tickets', ticketRoutes)
app.use('/api/tasks', taskRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/analytics', analyticsRoutes)
app.use('/api/database', dbRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/clients', clientRoutes)
app.use('/api/communications', communicationRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handler middleware
app.use(errorHandler)

// Initialize Automation Jobs
initAutomation()

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`)
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`)
  console.log(`🌐 CORS enabled for: http://localhost:5173, http://localhost:5174`)
  console.log(`🔗 Test endpoint: http://localhost:${PORT}/api/test`)
})
