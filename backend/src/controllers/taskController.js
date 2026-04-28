import prisma from '../utils/prisma.js';
import { sendNotification } from '../services/notificationService.js';

// Get all tasks (with filters)
export const getTasks = async (req, res, next) => {
    try {
        const { status, priority, leadId, clientId } = req.query;
        const where = {};
        
        if (status) where.status = status;
        if (priority) where.priority = priority;
        if (leadId) where.leadId = parseInt(leadId);
        if (clientId) where.clientId = parseInt(clientId);

        const tasks = await prisma.task.findMany({
            where: { ...where, userId: req.user.id },
            include: {
                user: { select: { firstName: true, lastName: true, email: true } },
                lead: { select: { firstName: true, lastName: true, company: true } },
                client: { select: { companyName: true } }
            },
            orderBy: { dueDate: 'asc' }
        });
        res.json(tasks);
    } catch (error) {
        next(error);
    }
};

// Create a task
export const createTask = async (req, res, next) => {
    try {
        const { title, description, dueDate, priority, leadId, clientId, dealId, ticketId } = req.body;

        const task = await prisma.task.create({
            data: {
                title,
                description,
                dueDate: dueDate ? new Date(dueDate) : null,
                priority: priority || 'MEDIUM',
                status: 'TODO',
                userId: req.user.id,
                leadId: leadId ? parseInt(leadId) : null,
                clientId: clientId ? parseInt(clientId) : null,
                dealId: dealId ? parseInt(dealId) : null,
                ticketId: ticketId ? parseInt(ticketId) : null
            }
        });

        // Notify Assigned User
        if (task.userId) {
            await sendNotification({
                userId: task.userId,
                title: 'New Task Assigned',
                message: `You have been assigned a new task: "${title}". Due date: ${dueDate || 'Not set'}.`,
                type: 'TASK',
                relatedId: task.id
            });
        }

        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

// Update task (mark complete, change deadline, etc.)
export const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const updateData = { ...req.body };
        
        // Convert strings to appropriate types if present
        if (updateData.dueDate) updateData.dueDate = new Date(updateData.dueDate);
        
        // Remove non-existent fields that might come from body
        delete updateData.userId;
        delete updateData.assignedToUserId;
        
        // If marking as completed, set the timestamp
        if (status === 'COMPLETED') {
            updateData.completedAt = new Date();
        }

        const task = await prisma.task.update({
            where: { id: parseInt(id), userId: req.user.id },
            data: updateData
        });

        res.json(task);
    } catch (error) {
        next(error);
    }
};

// Delete task
export const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        await prisma.task.delete({
            where: { id: parseInt(id), userId: req.user.id }
        });
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        next(error);
    }
};

// Get tasks for current user
export const getMyTasks = async (req, res, next) => {
    try {
        const tasks = await prisma.task.findMany({
            where: { 
                userId: req.user.id,
                status: { not: 'COMPLETED' }
            },
            include: {
                lead: true,
                client: true
            },
            orderBy: { dueDate: 'asc' }
        });
        res.json(tasks);
    } catch (error) {
        next(error);
    }
};
