import express from 'express';
import prisma from '../utils/prisma.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

// Get user's notifications
router.get('/', async (req, res, next) => {
    try {
        const notifications = await prisma.notification.findMany({
            where: { userId: req.user.id },
            orderBy: { createdAt: 'desc' },
            take: 50
        });
        res.json(notifications);
    } catch (error) {
        next(error);
    }
});

// Mark notification as read
router.patch('/:id/read', async (req, res, next) => {
    try {
        const { id } = req.params;
        const notification = await prisma.notification.update({
            where: { 
                id: parseInt(id),
                userId: req.user.id // Ensure user owns the notification
            },
            data: { isRead: true }
        });
        res.json(notification);
    } catch (error) {
        next(error);
    }
});

// Mark all as read
router.patch('/read-all', async (req, res, next) => {
    try {
        await prisma.notification.updateMany({
            where: { 
                userId: req.user.id,
                isRead: false
            },
            data: { isRead: true }
        });
        res.json({ message: 'All notifications marked as read' });
    } catch (error) {
        next(error);
    }
});

export default router;
