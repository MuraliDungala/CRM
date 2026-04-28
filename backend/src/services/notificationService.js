import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import prisma from '../utils/prisma.js';

dotenv.config();

// Standard Email Transporter
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.mailtrap.io',
    port: process.env.EMAIL_PORT || 2525,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

/**
 * Core Notification Service
 */
export const sendNotification = async ({ userId, title, message, type, relatedId = null }) => {
    try {
        // 1. Create In-App Notification
        await prisma.notification.create({
            data: {
                userId,
                title,
                message,
                type,
                relatedEntityId: relatedId ? parseInt(relatedId) : null,
                relatedEntityType: type
            }
        });

        // 2. Send Email Notification
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (user && user.email) {
            const mailOptions = {
                from: `"CRM System" <${process.env.EMAIL_FROM || 'noreply@crm.com'}>`,
                to: user.email,
                subject: title,
                text: message,
                html: `<div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee;">
                        <h2>${title}</h2>
                        <p>${message}</p>
                        <hr />
                        <small>This is an automated notification from your CRM.</small>
                       </div>`
            };
            
            // Only send if credentials exist to avoid crashes in dev without config
            if (process.env.EMAIL_USER) {
                await transporter.sendMail(mailOptions);
            } else {
                console.log(`[Notification-Sim] Email to ${user.email}: ${title}`);
            }
        }
    } catch (error) {
        console.error('[Notification Error]:', error);
    }
};
