import express from 'express'
import { getClientCommunications, createCommunication, deleteCommunication } from '../controllers/communicationController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()
router.use(protect)

router.get('/client/:clientId', getClientCommunications)
router.post('/', createCommunication)
router.delete('/:id', deleteCommunication)

export default router
