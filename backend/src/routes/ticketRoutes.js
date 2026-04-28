import express from 'express';
import { 
    getTickets, 
    createTicket, 
    updateTicket, 
    addTicketMessage, 
    getTicketConversation,
    resolveTicket 
} from '../controllers/ticketController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

// Multiple roles can view and create tickets
router.get('/', authorize('ADMIN', 'SUPPORT_STAFF', 'SALES_REP'), getTickets);
router.post('/', authorize('ADMIN', 'SUPPORT_STAFF', 'SALES_REP'), createTicket);

// Conversation and Messaging
router.get('/:id/conversation', authorize('ADMIN', 'SUPPORT_STAFF', 'SALES_REP'), getTicketConversation);
router.post('/:id/messages', authorize('ADMIN', 'SUPPORT_STAFF', 'SALES_REP'), addTicketMessage);

// Only ADMIN and SUPPORT can resolve/close or update assignment
router.put('/:id', authorize('ADMIN', 'SUPPORT_STAFF'), updateTicket);
router.patch('/:id/resolve', authorize('ADMIN', 'SUPPORT_STAFF'), resolveTicket);

export default router;
