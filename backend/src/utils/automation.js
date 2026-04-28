import cron from 'node-cron';
import prisma from '../utils/prisma.js';

/**
 * Workflow Automation Jobs
 */

// 1. Auto-Assign Unowned Leads every hour
// Logic: Assigns 'NEW' leads with no owner to the User with the valid 'SALES_REP' role having the fewest leads.
export const autoAssignLeads = async () => {
    console.log('[Automation] Running Auto-Assign Leads job...');
    try {
        const unownedLeads = await prisma.lead.findMany({
            where: { userId: 0, status: 'NEW' } // Assuming 0 or specific ID for unassigned if allowed, otherwise this job might need logic change
        });

        if (unownedLeads.length === 0) return;

        const salesReps = await prisma.user.findMany({
            where: { role: 'SALES_REP' },
            include: { leads: true }
        });

        if (salesReps.length === 0) return;

        for (const lead of unownedLeads) {
            // Find rep with fewest leads
            const bestRep = salesReps.sort((a, b) => a.leads.length - b.leads.length)[0];
            
            await prisma.lead.update({
                where: { id: lead.id },
                data: { userId: bestRep.id }
            });
            
            // To keep lead counts accurate for the next iteration in this loop
            bestRep.leads.push(lead);
            console.log(`[Automation] Assigned Lead #${lead.id} to ${bestRep.email}`);
        }
    } catch (error) {
        console.error('[Automation Error] Auto-Assign Leads:', error);
    }
};

// 2. Send Reminders for Overdue Tasks every day at 8:00 AM
export const sendTaskReminders = async () => {
    console.log('[Automation] Running Task Reminders job...');
    try {
        const today = new Date();
        const overdueTasks = await prisma.task.findMany({
            where: {
                status: { not: 'COMPLETED' },
                dueDate: { lt: today }
            },
            include: { user: true }
        });

        for (const task of overdueTasks) {
            // In a real app, you would send an email/notification here
            console.log(`[Automation] REMINDER: Task "${task.title}" is overdue for ${task.user?.email}`);
        }
    } catch (error) {
        console.error('[Automation Error] Task Reminders:', error);
    }
};

// 3. Escalate Overdue Support Tickets every 4 hours
// Logic: If an 'OPEN' ticket has no activity for 24 hours, set priority to 'URGENT'
export const escalateTickets = async () => {
    console.log('[Automation] Running Ticket Escalation job...');
    try {
        const threshold = new Date(Date.now() - 24 * 60 * 60 * 1000);
        
        const stagnantTickets = await prisma.ticket.findMany({
            where: {
                status: 'OPEN',
                priority: { notIn: ['URGENT'] },
                updatedAt: { lt: threshold }
            }
        });

        for (const ticket of stagnantTickets) {
            await prisma.ticket.update({
                where: { id: ticket.id },
                data: { priority: 'URGENT' }
            });

            await prisma.ticketMessage.create({
                data: {
                    ticketId: ticket.id,
                    userId: ticket.userId,
                    message: 'AUTOMATED ESCALATION: Ticket stagnant for 24h. Priority raised to URGENT.',
                    isInternal: true
                }
            });
            console.log(`[Automation] Escalated Ticket #${ticket.ticketNumber}`);
        }
    } catch (error) {
        console.error('[Automation Error] Ticket Escalation:', error);
    }
};

// Initialize all cron jobs
export const initAutomation = () => {
    // Every hour
    cron.schedule('0 * * * *', autoAssignLeads);
    
    // Every day at 8 AM
    cron.schedule('0 8 * * *', sendTaskReminders);
    
    // Every 4 hours
    cron.schedule('0 */4 * * *', escalateTickets);

    console.log('✅ Workflow Automation Engine Initialized');
};
