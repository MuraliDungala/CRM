import { generateSalesEmail, generateSupportReply, handleAIChat } from '../utils/openaiHelper.js';

export const suggestAIResponse = async (req, res, next) => {
    try {
        const { type, leadName, ticketSubject, lastMessage, context } = req.body;

        let suggestion = '';

        if (type === 'SALES_EMAIL') {
            if (!leadName) return res.status(400).json({ error: 'leadName is required for sales emails' });
            suggestion = await generateSalesEmail(leadName, context || '');
        } else if (type === 'SUPPORT_REPLY') {
            if (!ticketSubject || !lastMessage) {
                return res.status(400).json({ error: 'ticketSubject and lastMessage are required for support replies' });
            }
            suggestion = await generateSupportReply(ticketSubject, lastMessage, context || '');
        } else {
            return res.status(400).json({ error: 'Invalid suggestion type' });
        }

        res.json({ suggestion });
    } catch (error) {
        next(error);
    }
};

export const chatWithAI = async (req, res, next) => {
    try {
        const { message, history } = req.body;
        if (!message) return res.status(400).json({ error: 'Message is required' });

        const reply = await handleAIChat(message, history || []);
        res.json({ reply });
    } catch (error) {
        next(error);
    }
};
