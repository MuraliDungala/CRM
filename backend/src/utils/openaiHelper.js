import dotenv from 'dotenv';
dotenv.config();

let openai = null;

// Only initialize OpenAI if API key is available
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
    try {
        const { OpenAI } = await import('openai');
        openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        console.log('✅ OpenAI initialized');
    } catch (e) {
        console.log('⚠️ OpenAI not available, using smart fallback responses');
    }
} else {
    console.log('ℹ️ No OpenAI API key — using smart fallback responses');
}

// ====== SMART FALLBACK RESPONSES ======

const salesFallback = (leadName, context) => {
    const templates = [
        `Hi ${leadName},\n\nI wanted to follow up on our recent conversation. Based on what you shared about ${context || 'your business needs'}, I believe our CRM solution could help you streamline operations and boost revenue by 20-30%.\n\nWould you be available for a quick 15-minute call this week to discuss how we can tailor our platform to your specific requirements?\n\nBest regards,\nCRM Sales Team`,
        `Dear ${leadName},\n\nThank you for your interest in our CRM platform. I've been thinking about your use case and I'm confident we can deliver exceptional results.\n\nHere's what makes us different:\n• AI-powered lead scoring\n• Automated pipeline management\n• Real-time analytics dashboard\n\nLet's schedule a demo. What time works best for you?\n\nWarm regards,\nCRM Sales Team`,
    ];
    return templates[Math.floor(Math.random() * templates.length)];
};

const supportFallback = (ticketSubject, lastMessage) => {
    const lower = (lastMessage || '').toLowerCase();
    if (lower.includes('login') || lower.includes('password') || lower.includes('access')) {
        return `Thank you for reaching out regarding "${ticketSubject}".\n\nI understand you're experiencing access issues. Here are some steps to try:\n\n1. Clear your browser cache and cookies\n2. Try the "Forgot Password" link on the login page\n3. Ensure your account is active (check with your admin)\n\nIf the issue persists, I can reset your credentials. Please confirm your registered email address.\n\nBest regards,\nSupport Team`;
    }
    if (lower.includes('error') || lower.includes('bug') || lower.includes('crash')) {
        return `Thank you for reporting this issue regarding "${ticketSubject}".\n\nI've escalated this to our technical team for investigation. In the meantime:\n\n1. Could you share a screenshot of the error?\n2. What browser/device are you using?\n3. When did you first notice this issue?\n\nWe aim to resolve all technical issues within 24 hours.\n\nBest regards,\nSupport Team`;
    }
    return `Thank you for contacting us regarding "${ticketSubject}".\n\nI've reviewed your message and I'm here to help. Let me look into this further and get back to you with a resolution within the next few hours.\n\nIs there any additional information you can share that might help us resolve this faster?\n\nBest regards,\nSupport Team`;
};

const chatFallback = (message) => {
    const lower = message.toLowerCase();
    if (lower.includes('lead') && (lower.includes('add') || lower.includes('create'))) {
        return 'To add a new lead, navigate to **Sales Leads** in the sidebar. Click the **"+ New Lead"** button, fill in the lead details (name, email, company, source), and click Save. The lead will appear in your pipeline automatically!';
    }
    if (lower.includes('lead') && lower.includes('score')) {
        return 'Lead scoring is calculated automatically based on:\n• **Source** (Referrals score highest)\n• **Pipeline Stage** (further = higher score)\n• **Engagement** (completed activities)\n• **Profile Completeness** (phone, company info)\n\nVisit the **AI Features** page to see detailed scoring breakdowns for each lead.';
    }
    if (lower.includes('ticket') || lower.includes('support')) {
        return 'To create a support ticket, go to **Support Tickets** → click **"New Ticket"**. Fill in the subject, description, priority, and category. You can track ticket status and communicate with the support team through the built-in chat.';
    }
    if (lower.includes('pipeline') || lower.includes('kanban')) {
        return 'The **Sales Pipeline** shows leads in a Kanban board view. You can drag and drop leads between stages:\n\n**New → Contacted → Qualified → Proposal → Negotiation → Converted**\n\nSwitch between Table and Kanban view using the toggle on the Leads page.';
    }
    if (lower.includes('client') || lower.includes('customer')) {
        return 'You can manage clients under the **Clients** section. Each client profile shows:\n• Company details & contacts\n• Linked deals & tickets\n• Communication history timeline\n• Activity log\n\nClick any client to view their full profile.';
    }
    if (lower.includes('task') || lower.includes('reminder')) {
        return 'Tasks can be created from the **Tasks** page. Each task can be:\n• Assigned to team members\n• Linked to leads, clients, or tickets\n• Set with priority and deadline\n• Marked as complete when done\n\nOverdue tasks show a red alert badge.';
    }
    if (lower.includes('analytics') || lower.includes('report') || lower.includes('dashboard')) {
        return 'The **Analytics** page provides comprehensive insights:\n• Revenue trends over time\n• Lead conversion funnel\n• Sales performance metrics\n• Ticket resolution rates\n\nUse the date range filters to analyze specific periods.';
    }
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        return 'Hello! 👋 I\'m your CRM AI Assistant. I can help you with:\n\n• **Lead Management** — scoring, pipeline, conversions\n• **Ticket Support** — creating, tracking, resolving\n• **Client Profiles** — managing contacts and history\n• **Analytics** — understanding your performance\n\nWhat would you like to know?';
    }
    return 'I can help you with various CRM features! Try asking about:\n• "How do I add a lead?"\n• "Explain lead scoring"\n• "How to create a ticket"\n• "Show me pipeline stages"\n• "What analytics are available?"\n\nOr ask any specific question about the CRM system!';
};

// ====== EXPORTED FUNCTIONS ======

export const generateSalesEmail = async (leadName, context) => {
    if (openai) {
        try {
            const response = await openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [
                    { role: "system", content: "You are a professional sales assistant for a high-end CRM company. Help write personalized emails." },
                    { role: "user", content: `Write a short, engaging sales email for a lead named ${leadName}. Context: ${context}` }
                ]
            });
            return response.choices[0].message.content;
        } catch (error) {
            console.error('OpenAI Error, using fallback:', error.message);
        }
    }
    return salesFallback(leadName, context);
};

export const generateSupportReply = async (ticketSubject, lastMessage, context) => {
    if (openai) {
        try {
            const response = await openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [
                    { role: "system", content: "You are a helpful and empathetic support agent. Provide solutions based on ticket details." },
                    { role: "user", content: `Subject: ${ticketSubject}\nLast Message: ${lastMessage}\nContext: ${context}\n\nGenerate a professional support reply.` }
                ]
            });
            return response.choices[0].message.content;
        } catch (error) {
            console.error('OpenAI Error, using fallback:', error.message);
        }
    }
    return supportFallback(ticketSubject, lastMessage);
};

export const handleAIChat = async (userMessage, history = []) => {
    if (openai) {
        try {
            const messages = [
                { role: "system", content: `You are a helpful CRM Assistant. Answer FAQs about leads, tickets, clients, analytics. Keep responses concise and professional.` },
                ...history,
                { role: "user", content: userMessage }
            ];
            const response = await openai.chat.completions.create({ model: "gpt-3.5-turbo", messages });
            return response.choices[0].message.content;
        } catch (error) {
            console.error('OpenAI Chat Error, using fallback:', error.message);
        }
    }
    return chatFallback(userMessage);
};
