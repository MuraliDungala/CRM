import express from 'express'
import { testDatabaseConnection, getDatabaseStatus } from '../controllers/dbController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(protect)

// Test database connection
router.get('/test', testDatabaseConnection)

// Get database status
router.get('/status', getDatabaseStatus)

export default router
