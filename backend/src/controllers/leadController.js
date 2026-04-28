import prisma from '../utils/prisma.js';
import { calculateLeadScore } from '../services/scoringEngine.js';
import { sendNotification } from '../services/notificationService.js';

// SALES or ADMIN: Get all leads
export const getLeads = async (req, res, next) => {
    try {
        const { status, source } = req.query;
        const where = {};
        if (status) where.status = status;
        if (source) where.source = source;

        const leads = await prisma.lead.findMany({
            where: { ...where, userId: req.user.id },
            include: { user: true, client: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(leads);
    } catch (error) {
        next(error);
    }
};

// Get single lead
export const getLeadById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const lead = await prisma.lead.findFirst({
            where: { id: parseInt(id), userId: req.user.id },
            include: { user: true, client: true, activities: true }
        });
        if (!lead) return res.status(404).json({ error: 'Lead not found' });
        res.json(lead);
    } catch (error) {
        next(error);
    }
};

// SALES or ADMIN: Create lead
export const createLead = async (req, res, next) => {
    try {
        const { 
            firstName, 
            lastName, 
            email, 
            phone, 
            company, 
            status, 
            source, 
            budget,
            jobTitle,
            priority,
            notes,
            tags
        } = req.body;

        if (!firstName || !lastName || !email) {
            return res.status(400).json({ error: 'First name, last name, and email are required' });
        }

        const lead = await prisma.lead.create({
            data: {
                firstName,
                lastName,
                email,
                phone,
                company,
                jobTitle,
                status: status || 'NEW',
                source: source || 'OTHER',
                budget: budget ? parseFloat(budget) : null,
                priority: priority || 'MEDIUM',
                notes,
                tags: tags || [],
                userId: req.user.id
            }
        });

        // Notify Lead Owner
        await sendNotification({
            userId: lead.userId,
            title: 'New Lead Assigned',
            message: `A new lead ${firstName} ${lastName} from ${company || 'Unknown'} has been assigned to you.`,
            type: 'LEAD',
            relatedId: lead.id
        });

        res.status(201).json(lead);
    } catch (error) {
        console.error('Error creating lead:', error);
        next(error);
    }
};

// Update lead
export const updateLead = async (req, res, next) => {
    try {
        const { id } = req.params;
        const lead = await prisma.lead.update({
            where: { id: parseInt(id), userId: req.user.id },
            data: req.body
        });
        res.json(lead);
    } catch (error) {
        next(error);
    }
};

// Move lead between stages
export const updateLeadStage = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStages = ['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL_SENT', 'NEGOTIATION', 'LOST', 'CONVERTED'];
        if (!validStages.includes(status)) {
            return res.status(400).json({ error: 'Invalid stage specified' });
        }

        const lead = await prisma.lead.update({
            where: { id: parseInt(id), userId: req.user.id },
            data: { status }
        });

        // Log this movement as an activity
        await prisma.activity.create({
            data: {
                type: 'NOTE',
                title: 'Lead Stage Updated',
                description: `Lead moved to stage: ${status}`,
                leadId: lead.id,
                userId: req.user.id,
                status: 'COMPLETED',
                scheduledDate: new Date(),
                completedDate: new Date()
            }
        });

        res.json(lead);
    } catch (error) {
        next(error);
    }
};

// Track pipeline progress (Analytics)
export const getPipelineStats = async (req, res, next) => {
    try {
        const stats = await prisma.lead.groupBy({
            where: { userId: req.user.id },
            by: ['status'],
            _count: {
                id: true
            }
        });

        // Format for easier frontend consumption
        const pipelineData = stats.reduce((acc, curr) => {
            acc[curr.status] = curr._count.id;
            return acc;
        }, {});

        res.json(pipelineData);
    } catch (error) {
        next(error);
    }
};

// Delete lead
export const deleteLead = async (req, res, next) => {
    try {
        const { id } = req.params;
        await prisma.lead.delete({
            where: { id: parseInt(id), userId: req.user.id }
        });
        res.json({ message: 'Lead deleted successfully' });
    } catch (error) {
        next(error);
    }
};

// Calculate and return lead score
export const getLeadScore = async (req, res, next) => {
    try {
        const { id } = req.params;
        const lead = await prisma.lead.findFirst({
            where: { id: parseInt(id), userId: req.user.id },
            include: { activities: true }
        });

        if (!lead) return res.status(404).json({ error: 'Lead not found' });

        const scoringResult = calculateLeadScore(lead);
        res.json({
            leadId: lead.id,
            name: `${lead.firstName} ${lead.lastName}`,
            ...scoringResult
        });
    } catch (error) {
        next(error);
    }
};

// Convert Lead to Client
export const convertLeadToClient = async (req, res, next) => {
    try {
        const { id } = req.params;
        const lead = await prisma.lead.findFirst({ where: { id: parseInt(id), userId: req.user.id } });
        if (!lead) return res.status(404).json({ error: 'Lead not found' });
        if (lead.status === 'CONVERTED') return res.status(400).json({ error: 'Lead already converted' });

        // Create the client
        const client = await prisma.client.create({
            data: {
                companyName: lead.company || `${lead.firstName} ${lead.lastName}`,
                email: lead.email,
                phone: lead.phone,
                userId: lead.userId,
                industry: 'New Client',
                isActive: true
            }
        });

        // Create a contact for the client
        await prisma.contact.create({
            data: {
                clientId: client.id,
                firstName: lead.firstName,
                lastName: lead.lastName,
                email: lead.email,
                phone: lead.phone,
                isPrimary: true
            }
        });

        // Update lead status and link to client
        const updatedLead = await prisma.lead.update({
            where: { id: lead.id, userId: req.user.id },
            data: {
                status: 'CONVERTED',
                clientId: client.id
            }
        });

        // Log conversion activity
        await prisma.activity.create({
            data: {
                type: 'NOTE',
                title: 'Lead Converted to Client',
                description: `Lead converted. New Client ID: ${client.id}`,
                leadId: lead.id,
                clientId: client.id,
                userId: req.user.id,
                status: 'COMPLETED',
                scheduledDate: new Date(),
                completedDate: new Date()
            }
        });

        res.status(200).json({ success: true, client, lead: updatedLead });
    } catch (error) {
        next(error);
    }
};
