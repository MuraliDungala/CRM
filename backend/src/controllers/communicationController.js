import prisma from '../utils/prisma.js'

// Get communications for a client (timeline)
export const getClientCommunications = async (req, res, next) => {
    try {
        const { clientId } = req.params
        const communications = await prisma.communication.findMany({
            where: { 
                clientId: parseInt(clientId),
                userId: req.user.id
            },
            include: {
                user: { select: { firstName: true, lastName: true } },
                contact: { select: { firstName: true, lastName: true } }
            },
            orderBy: { createdAt: 'desc' }
        })
        res.json(communications)
    } catch (error) {
        next(error)
    }
}

// Log a new communication
export const createCommunication = async (req, res, next) => {
    try {
        const { type, subject, content, clientId, contactId, recipient, direction, duration, notes } = req.body
        if (!clientId || !content || !type) {
            return res.status(400).json({ error: 'clientId, type, and content are required' })
        }

        const communication = await prisma.communication.create({
            data: {
                type,
                subject: subject || null,
                content,
                clientId: parseInt(clientId),
                contactId: contactId ? parseInt(contactId) : null,
                userId: req.user.id,
                recipient: recipient || '',
                direction: direction || 'outbound',
                duration: duration ? parseInt(duration) : null,
                notes: notes || null
            },
            include: {
                user: { select: { firstName: true, lastName: true } }
            }
        })
        res.status(201).json(communication)
    } catch (error) {
        next(error)
    }
}

// Delete communication
export const deleteCommunication = async (req, res, next) => {
    try {
        const { id } = req.params
        await prisma.communication.delete({ where: { id: parseInt(id), userId: req.user.id } })
        res.json({ message: 'Communication deleted' })
    } catch (error) {
        next(error)
    }
}
