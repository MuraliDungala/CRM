import prisma from '../utils/prisma.js';

// Get notifications for current user
export const getNotifications = async (req, res, next) => {
    try {
        const { isRead } = req.query;
        const where = { userId: req.user.id };
        if (isRead !== undefined) where.isRead = isRead === 'true';

        const notifications = await prisma.notification.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            take: 50
        });
        res.json(notifications);
    } catch (error) {
        next(error);
    }
};

// Mark notification as read
export const markAsRead = async (req, res, next) => {
    try {
        const { id } = req.params;
        const notification = await prisma.notification.updateMany({
            where: { id: parseInt(id), userId: req.user.id },
            data: { isRead: true, readAt: new Date() }
        });
        res.json({ success: true, count: notification.count });
    } catch (error) {
        next(error);
    }
};

// Mark all as read
export const markAllAsRead = async (req, res, next) => {
    try {
        const notification = await prisma.notification.updateMany({
            where: { userId: req.user.id, isRead: false },
            data: { isRead: true, readAt: new Date() }
        });
        res.json({ success: true, count: notification.count });
    } catch (error) {
        next(error);
    }
};

// Create a notification (Utility function for other controllers)
export const createNotification = async ({ userId, type, title, message, relatedEntityId, relatedEntityType, actionUrl }) => {
    try {
        return await prisma.notification.create({
            data: {
                userId,
                type,
                title,
                message,
                relatedEntityId,
                relatedEntityType,
                actionUrl
            }
        });
    } catch (error) {
        console.error('Failed to create notification:', error);
    }
};
