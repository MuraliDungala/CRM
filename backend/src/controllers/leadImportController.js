import fs from 'fs';
import csv from 'csv-parser';
import prisma from '../utils/prisma.js';

export const importLeads = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Please upload a CSV file' });
        }

        const results = [];
        fs.createReadStream(req.file.path)
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', async () => {
                try {
                    const importedLeads = [];
                    for (const row of results) {
                        // Basic validation and mapping
                        const lead = await prisma.lead.create({
                            data: {
                                firstName: row.firstName || row.name?.split(' ')[0] || 'Unknown',
                                lastName: row.lastName || row.name?.split(' ').slice(1).join(' ') || 'Unknown',
                                email: row.email,
                                phone: row.phone,
                                company: row.company,
                                source: row.source || 'OTHER',
                                status: row.status || 'NEW',
                                userId: req.user.id
                            }
                        });
                        importedLeads.push(lead);
                    }
                    
                    // Delete temp file
                    fs.unlinkSync(req.file.path);
                    
                    res.json({
                        message: `Successfully imported ${importedLeads.length} leads`,
                        count: importedLeads.length
                    });
                } catch (dbError) {
                    if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
                    next(dbError);
                }
            });
    } catch (error) {
        if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
        next(error);
    }
};
