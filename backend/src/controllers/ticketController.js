import prisma from '../utils/prisma.js';
import { sendNotification } from '../services/notificationService.js';

// SUPPORT, SALES or ADMIN: Get all tickets with filters
export const getTickets = async (req, res, next) => {
    try {
        const { status, priority, clientId } = req.query;
        const where = {};
        
        if (status) where.status = status;
        if (priority) where.priority = priority;
        if (clientId) where.clientId = parseInt(clientId);

        const tickets = await prisma.ticket.findMany({
            where: { ...where, userId: req.user.id },
            include: { 
                client: true, 
                user: { select: { firstName: true, lastName: true, email: true } },
                messages: { include: { user: { select: { firstName: true, lastName: true } } }, orderBy: { createdAt: 'asc' } }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(tickets);
    } catch (error) {
        next(error);
    }
};

// Create a new support ticket
export const createTicket = async (req, res, next) => {
    try {
        const { subject, description, clientId, priority, category } = req.body;
        
        // Generate a simple unique ticket number
        const ticketNumber = `TKT-${Date.now().toString().slice(-6)}`;

        const ticket = await prisma.ticket.create({
            data: {
                ticketNumber,
                subject,
                description,
                clientId: parseInt(clientId),
                priority: priority || 'LOW',
                category: category || 'GENERAL_INQUIRY',
                status: 'OPEN',
                userId: req.user.id
            }
        });

        // Track history by adding an initial internal message
        await prisma.ticketMessage.create({
            data: {
                ticketId: ticket.id,
                userId: req.user.id,
                message: `Ticket created and set to OPEN.`,
                isInternal: true
            }
        });

        res.status(201).json(ticket);
    } catch (error) {
        next(error);
    }
};

// Update ticket status or assignment
export const updateTicket = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status, priority } = req.body;
        
        const oldTicket = await prisma.ticket.findFirst({ where: { id: parseInt(id), userId: req.user.id } });
        if (!oldTicket) return res.status(404).json({ error: 'Ticket not found' });

        const updateData = {};
        let historyMessage = 'Ticket updated:';

        if (status) {
            updateData.status = status;
            historyMessage += ` Status changed from ${oldTicket.status} to ${status}.`;
        }
        const ticket = await prisma.ticket.update({
            where: { id: parseInt(id), userId: req.user.id },
            data: updateData
        });

        // Log to history
        await prisma.ticketMessage.create({
            data: {
                ticketId: ticket.id,
                userId: req.user.id,
                message: historyMessage,
                isInternal: true
            }
        });

        res.json(ticket);
    } catch (error) {
        next(error);
    }
};

// Add a message/reply to a ticket
export const addTicketMessage = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { message, isInternal } = req.body;

        const ticket = await prisma.ticket.findFirst({ where: { id: parseInt(id), userId: req.user.id } });
        if (!ticket) return res.status(404).json({ error: 'Ticket not found' });

        const ticketMessage = await prisma.ticketMessage.create({
            data: {
                ticketId: parseInt(id),
                userId: req.user.id,
                message,
                isInternal: isInternal || false
            },
            include: {
                user: { select: { firstName: true, lastName: true, role: true } }
            }
        });

        // Notify Ticket Owner/Assignee about new message
        if (ticket.userId && ticket.userId !== req.user.id) {
            await sendNotification({
                userId: ticket.userId,
                title: `New Message on Ticket #${ticket.ticketNumber}`,
                message: `There is a new reply on ticket "${ticket.subject}": ${message.substring(0, 50)}...`,
                type: 'TICKET',
                relatedId: ticket.id
            });
        }

        // If a non-internal message is added, ensure ticket isn't 'PENDING_CLIENT_RESPONSE' anymore if it was
        if (!isInternal && (ticket.status === 'OPEN' || ticket.status === 'PENDING_CLIENT_RESPONSE')) {
            await prisma.ticket.update({
                where: { id: ticket.id },
                data: { status: 'IN_PROGRESS' }
            });
        }

        res.status(201).json(ticketMessage);
    } catch (error) {
        next(error);
    }
};

// GET /api/tickets/:id/conversation - Get full message history
export const getTicketConversation = async (req, res, next) => {
    try {
        const { id } = req.params;
        const messages = await prisma.ticketMessage.findMany({
            where: { 
                ticketId: parseInt(id),
                ticket: { userId: req.user.id }
            },
            include: {
                user: { select: { firstName: true, lastName: true, role: true } }
            },
            orderBy: { createdAt: 'asc' }
        });

        // Filter out internal notes for non-support/admin staff if needed (optional security layer)
        const filteredMessages = messages.filter(msg => {
            if (msg.isInternal && !['ADMIN', 'SUPPORT_STAFF'].includes(req.user.role)) {
                return false;
            }
            return true;
        });

        res.json(filteredMessages);
    } catch (error) {
        next(error);
    }
};

// SUPPORT or ADMIN only: Resolve ticket
export const resolveTicket = async (req, res, next) => {
    try {
        const { id } = req.params;
        const ticket = await prisma.ticket.update({
            where: { id: parseInt(id), userId: req.user.id },
            data: { 
                status: 'RESOLVED',
                resolvedAt: new Date()
            }
        });

        await prisma.ticketMessage.create({
            data: {
                ticketId: ticket.id,
                userId: req.user.id,
                message: 'Ticket marked as RESOLVED.',
                isInternal: true
            }
        });

        res.json(ticket);
    } catch (error) {
        next(error);
    }
};
