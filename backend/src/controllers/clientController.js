import prisma from '../utils/prisma.js'

// Get all clients with relations
export const getClients = async (req, res, next) => {
    try {
        const { industry, search } = req.query
        const where = { isActive: true }
        if (industry) where.industry = industry
        if (search) {
            where.OR = [
                { companyName: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } }
            ]
        }

        const clients = await prisma.client.findMany({
            where: { ...where, userId: req.user.id },
            include: {
                user: { select: { firstName: true, lastName: true } },
                _count: { select: { contacts: true, deals: true, tickets: true, leads: true } }
            },
            orderBy: { createdAt: 'desc' }
        })
        res.json(clients)
    } catch (error) {
        next(error)
    }
}

// Get single client with full profile
export const getClientById = async (req, res, next) => {
    try {
        const { id } = req.params
        const client = await prisma.client.findFirst({
            where: { id: parseInt(id), userId: req.user.id },
            include: {
                user: { select: { firstName: true, lastName: true, email: true } },
                contacts: true,
                leads: { include: { user: { select: { firstName: true, lastName: true } } } },
                deals: true,
                tickets: true,
                activities: { orderBy: { createdAt: 'desc' }, take: 20 },
                tasks: true,
                communications: { orderBy: { createdAt: 'desc' }, take: 30, include: { user: { select: { firstName: true, lastName: true } } } }
            }
        })
        if (!client) return res.status(404).json({ error: 'Client not found' })
        res.json(client)
    } catch (error) {
        next(error)
    }
}

// Create client
export const createClient = async (req, res, next) => {
    try {
        const { companyName, industry, email, phone, address, city, state, country, description, websiteUrl } = req.body
        if (!companyName) return res.status(400).json({ error: 'Company name is required' })

        const client = await prisma.client.create({
            data: {
                companyName, industry, email, phone, address, city, state, country, description, websiteUrl,
                userId: req.user.id
            }
        })
        res.status(201).json(client)
    } catch (error) {
        next(error)
    }
}

// Update client
export const updateClient = async (req, res, next) => {
    try {
        const { id } = req.params
        const client = await prisma.client.update({
            where: { id: parseInt(id), userId: req.user.id },
            data: req.body
        })
        res.json(client)
    } catch (error) {
        if (error.code === 'P2025') return res.status(404).json({ error: 'Client not found' })
        next(error)
    }
}

// Delete (soft) client
export const deleteClient = async (req, res, next) => {
    try {
        const { id } = req.params
        await prisma.client.update({
            where: { id: parseInt(id), userId: req.user.id },
            data: { isActive: false }
        })
        res.json({ message: 'Client deactivated successfully' })
    } catch (error) {
        next(error)
    }
}
