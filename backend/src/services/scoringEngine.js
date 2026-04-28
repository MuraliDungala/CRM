/**
 * Simple Algorithmic Lead Scoring
 * Metrics:
 * 1. Source (Inbound/Referral vs Outbound)
 * 2. Activity Count (Frequency of engagement)
 * 3. Lead Stage (Progress in pipeline)
 * 4. Completion of profile (Phone, Company, etc)
 */

const SOURCE_WEIGHTS = {
    'WEBSITE': 20,
    'REFERRAL': 25,
    'LINKEDIN': 15,
    'COLD_CALL': 5,
    'OTHER': 10
};

const STAGE_WEIGHTS = {
    'NEW': 5,
    'CONTACTED': 15,
    'QUALIFIED': 30,
    'PROPOSAL_SENT': 50,
    'NEGOTIATION': 70,
    'LOST': 0,
    'CONVERTED': 100
};

export const calculateLeadScore = (lead) => {
    let score = 0;

    // 1. Source Score (Max 25)
    score += SOURCE_WEIGHTS[lead.source] || 0;

    // 2. Stage/Engagement Progress (Max 70)
    score += STAGE_WEIGHTS[lead.status] || 0;

    // 3. Activity Multiplier (Engagement)
    // Add 2 points per completed activity, capped at 20
    const activityCount = lead.activities ? lead.activities.filter(a => a.status === 'COMPLETED').length : 0;
    score += Math.min(activityCount * 2, 20);

    // 4. Data Quality (Max 10)
    if (lead.phone) score += 5;
    if (lead.company) score += 5;

    // Cap at 100
    const finalScore = Math.min(Math.round(score), 100);

    // Prioritize
    let priority = 'LOW';
    if (finalScore >= 75) priority = 'HIGH';
    else if (finalScore >= 40) priority = 'MEDIUM';

    return {
        score: finalScore,
        priority,
        breakdown: {
            sourceScore: SOURCE_WEIGHTS[lead.source] || 0,
            stageScore: STAGE_WEIGHTS[lead.status] || 0,
            engagementScore: Math.min(activityCount * 2, 20),
            dataQuality: (lead.phone ? 5 : 0) + (lead.company ? 5 : 0)
        }
    };
};
