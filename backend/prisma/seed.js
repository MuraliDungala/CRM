import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clear existing data
  await prisma.$executeRaw`TRUNCATE TABLE audit_logs, notifications, communications, ticket_messages, tickets, tasks, activities, deals, leads, contacts, clients, customers, users, roles RESTART IDENTITY CASCADE`

  // Roles
  const roles = await Promise.all([
    prisma.role.create({ data: { name: 'ADMIN', description: 'Full access', permissions: ['all'] } }),
    prisma.role.create({ data: { name: 'SALES_REP', description: 'Sales team', permissions: ['leads','deals','clients'] } }),
    prisma.role.create({ data: { name: 'SUPPORT_STAFF', description: 'Support team', permissions: ['tickets','clients'] } }),
    prisma.role.create({ data: { name: 'MANAGER', description: 'Manager', permissions: ['leads','deals','clients','analytics'] } }),
  ])

  const hash = await bcrypt.hash('Admin@123', 10)

  // Users
  const users = await Promise.all([
    prisma.user.create({ data: { firstName: 'Murali', lastName: 'Admin', email: 'admin@crm.com', password: hash, roleId: roles[0].id, isActive: true } }),
    prisma.user.create({ data: { firstName: 'Priya', lastName: 'Sales', email: 'priya@crm.com', password: hash, roleId: roles[1].id, isActive: true } }),
    prisma.user.create({ data: { firstName: 'Amit', lastName: 'Support', email: 'amit@crm.com', password: hash, roleId: roles[2].id, isActive: true } }),
    prisma.user.create({ data: { firstName: 'Sneha', lastName: 'Manager', email: 'sneha@crm.com', password: hash, roleId: roles[3].id, isActive: true } }),
  ])

  // Clients (5)
  const clients = await Promise.all([
    prisma.client.create({ data: { companyName: 'TechCorp India', industry: 'Technology', email: 'info@techcorp.in', phone: '+91 98001 23456', address: 'Whitefield, Bangalore', city: 'Bangalore', state: 'Karnataka', country: 'India', userId: users[0].id, description: 'Enterprise software company', websiteUrl: 'https://techcorp.in' } }),
    prisma.client.create({ data: { companyName: 'GreenEnergy Ltd', industry: 'Energy', email: 'contact@greenenergy.co.in', phone: '+91 99002 34567', address: 'Andheri East, Mumbai', city: 'Mumbai', state: 'Maharashtra', country: 'India', userId: users[1].id, description: 'Solar energy solutions', websiteUrl: 'https://greenenergy.co.in' } }),
    prisma.client.create({ data: { companyName: 'FinServ Solutions', industry: 'Finance', email: 'hello@finserv.com', phone: '+91 97003 45678', address: 'Gurgaon Sector 18', city: 'Gurgaon', state: 'Haryana', country: 'India', userId: users[0].id, description: 'Financial services platform' } }),
    prisma.client.create({ data: { companyName: 'MediCare Plus', industry: 'Healthcare', email: 'support@medicareplus.in', phone: '+91 96004 56789', address: 'Jubilee Hills, Hyderabad', city: 'Hyderabad', state: 'Telangana', country: 'India', userId: users[3].id, description: 'Healthcare management system' } }),
    prisma.client.create({ data: { companyName: 'EduLearn Academy', industry: 'Education', email: 'info@edulearn.co', phone: '+91 95005 67890', address: 'Koramangala, Bangalore', city: 'Bangalore', state: 'Karnataka', country: 'India', userId: users[1].id, description: 'EdTech platform' } }),
  ])

  // Leads (10)
  const leads = await Promise.all([
    prisma.lead.create({ data: { firstName: 'Arun', lastName: 'Kumar', email: 'arun@startup.io', phone: '+91 90001 11111', company: 'StartupIO', status: 'NEW', source: 'WEBSITE', userId: users[1].id, budget: 500000, score: 85, priority: 'HIGH' } }),
    prisma.lead.create({ data: { firstName: 'Divya', lastName: 'Menon', email: 'divya@cloudnine.com', phone: '+91 90002 22222', company: 'CloudNine', status: 'CONTACTED', source: 'REFERRAL', userId: users[1].id, budget: 750000, score: 72, priority: 'MEDIUM' } }),
    prisma.lead.create({ data: { firstName: 'Rahul', lastName: 'Verma', email: 'rahul@bigdata.in', phone: '+91 90003 33333', company: 'BigData Inc', status: 'QUALIFIED', source: 'EMAIL_CAMPAIGN', userId: users[0].id, budget: 1200000, score: 91, priority: 'HIGH' } }),
    prisma.lead.create({ data: { firstName: 'Neha', lastName: 'Gupta', email: 'neha@retailmax.com', company: 'RetailMax', status: 'PROPOSAL_SENT', source: 'TRADE_SHOW', userId: users[1].id, budget: 900000, score: 65, priority: 'MEDIUM' } }),
    prisma.lead.create({ data: { firstName: 'Karthik', lastName: 'Rajan', email: 'karthik@automate.io', phone: '+91 90005 55555', company: 'Automate.io', status: 'NEGOTIATION', source: 'SOCIAL_MEDIA', userId: users[0].id, budget: 2000000, score: 88, priority: 'HIGH' } }),
    prisma.lead.create({ data: { firstName: 'Sanya', lastName: 'Joshi', email: 'sanya@healthfirst.in', company: 'HealthFirst', status: 'CONVERTED', source: 'REFERRAL', userId: users[1].id, budget: 1500000, score: 95, priority: 'HIGH', clientId: clients[3].id } }),
    prisma.lead.create({ data: { firstName: 'Vikash', lastName: 'Rao', email: 'vikash@smartlogic.com', company: 'SmartLogic', status: 'NEW', source: 'COLD_CALL', userId: users[0].id, budget: 350000, score: 32, priority: 'LOW' } }),
    prisma.lead.create({ data: { firstName: 'Pooja', lastName: 'Nair', email: 'pooja@designhub.co', company: 'DesignHub', status: 'CONTACTED', source: 'WEBSITE', userId: users[1].id, budget: 600000, score: 58, priority: 'MEDIUM' } }),
    prisma.lead.create({ data: { firstName: 'Manoj', lastName: 'Tiwari', email: 'manoj@agritech.in', company: 'AgriTech Solutions', status: 'QUALIFIED', source: 'PARTNER', userId: users[0].id, budget: 800000, score: 77, priority: 'HIGH' } }),
    prisma.lead.create({ data: { firstName: 'Lakshmi', lastName: 'Devi', email: 'lakshmi@textileworld.com', company: 'TextileWorld', status: 'LOST', source: 'WEBSITE', userId: users[1].id, budget: 400000, score: 25, priority: 'LOW' } }),
  ])

  // Deals (8)
  await Promise.all([
    prisma.deal.create({ data: { name: 'TechCorp License', clientId: clients[0].id, leadId: leads[0].id, userId: users[0].id, amount: 1250000, currency: 'INR', stage: 'CLOSING', probability: 85 } }),
    prisma.deal.create({ data: { name: 'GreenEnergy CRM', clientId: clients[1].id, userId: users[1].id, amount: 750000, currency: 'INR', stage: 'PROPOSAL', probability: 60 } }),
    prisma.deal.create({ data: { name: 'FinServ Analytics', clientId: clients[2].id, leadId: leads[2].id, userId: users[0].id, amount: 2000000, currency: 'INR', stage: 'NEGOTIATION', probability: 70 } }),
    prisma.deal.create({ data: { name: 'MediCare Support', clientId: clients[3].id, leadId: leads[5].id, userId: users[3].id, amount: 500000, currency: 'INR', stage: 'CLOSED_WON', probability: 100, isWon: true, actualCloseDate: new Date() } }),
    prisma.deal.create({ data: { name: 'EduLearn Integration', clientId: clients[4].id, userId: users[1].id, amount: 900000, currency: 'INR', stage: 'QUALIFICATION', probability: 40 } }),
    prisma.deal.create({ data: { name: 'CloudNine Cloud Services', clientId: clients[1].id, userId: users[1].id, amount: 3500000, currency: 'INR', stage: 'PROPOSAL', probability: 55 } }),
    prisma.deal.create({ data: { name: 'RetailMax POS System', clientId: clients[2].id, userId: users[0].id, amount: 1800000, currency: 'INR', stage: 'QUALIFICATION', probability: 20 } }),
    prisma.deal.create({ data: { name: 'SmartLogic AI Tool', clientId: clients[0].id, userId: users[1].id, amount: 450000, currency: 'INR', stage: 'QUALIFICATION', probability: 35 } }),
  ])

  // Tasks (10)
  const now = new Date()
  await Promise.all([
    prisma.task.create({ data: { title: 'Follow up with TechCorp CTO', description: 'Call Rajesh about enterprise license pricing', userId: users[0].id, clientId: clients[0].id, leadId: leads[0].id, priority: 'HIGH', dueDate: new Date(now.getTime() + 1*86400000) } }),
    prisma.task.create({ data: { title: 'Send proposal to RetailMax', userId: users[1].id, leadId: leads[3].id, priority: 'URGENT', dueDate: new Date(now.getTime() + 2*86400000) } }),
    prisma.task.create({ data: { title: 'Schedule demo for BigData Inc', userId: users[0].id, leadId: leads[2].id, clientId: clients[2].id, priority: 'MEDIUM', dueDate: new Date(now.getTime() + 3*86400000) } }),
    prisma.task.create({ data: { title: 'Review GreenEnergy contract', userId: users[1].id, clientId: clients[1].id, priority: 'HIGH', dueDate: new Date(now.getTime() + 1*86400000) } }),
    prisma.task.create({ data: { title: 'Update FinServ requirements', userId: users[0].id, clientId: clients[2].id, priority: 'MEDIUM', status: 'IN_PROGRESS', dueDate: new Date(now.getTime() + 5*86400000) } }),
    prisma.task.create({ data: { title: 'Prepare sales report', userId: users[3].id, priority: 'LOW', dueDate: new Date(now.getTime() + 7*86400000) } }),
    prisma.task.create({ data: { title: 'Onboard HealthFirst', userId: users[2].id, clientId: clients[3].id, priority: 'HIGH', status: 'COMPLETED', completedAt: new Date(), dueDate: new Date(now.getTime() - 1*86400000) } }),
    prisma.task.create({ data: { title: 'Call Automate.io', userId: users[0].id, leadId: leads[4].id, priority: 'URGENT', dueDate: new Date(now.getTime() - 1*86400000) } }), // overdue
    prisma.task.create({ data: { title: 'DesignHub brief review', userId: users[1].id, leadId: leads[7].id, priority: 'MEDIUM', dueDate: new Date(now.getTime() + 4*86400000) } }),
    prisma.task.create({ data: { title: 'Check AgriTech status', userId: users[0].id, leadId: leads[8].id, priority: 'LOW', dueDate: new Date(now.getTime() + 10*86400000) } }),
  ])

  // Communications (15)
  for (let i = 0; i < 15; i++) {
    await prisma.communication.create({
      data: {
        type: i % 4 === 0 ? 'PHONE_CALL' : i % 4 === 1 ? 'EMAIL' : i % 4 === 2 ? 'WHATSAPP' : 'SMS',
        subject: `Communication #${i+1}`,
        content: `Details for communication activity number ${i+1}. We discussed project scope and budget.`,
        clientId: clients[i % 5].id,
        userId: users[i % 4].id,
        recipient: `contact${i}@client.com`,
        direction: i % 2 === 0 ? 'outbound' : 'inbound',
        createdAt: new Date(now.getTime() - (i * 3600000 * 24))
      }
    })
  }

  // Tickets (6)
  const tickets = await Promise.all([
    prisma.ticket.create({ data: { ticketNumber: 'TKT-1001', clientId: clients[0].id, subject: 'Cannot access dashboard', description: 'Login redirects to blank page', status: 'OPEN', priority: 'HIGH', userId: users[2].id, category: 'Technical', dueDate: new Date(now.getTime() + 2*86400000) } }),
    prisma.ticket.create({ data: { ticketNumber: 'TKT-1002', clientId: clients[1].id, subject: 'Feature request: Dark mode', description: 'Would like dark mode option', status: 'IN_PROGRESS', priority: 'LOW', userId: users[2].id, category: 'Feature Request' } }),
    prisma.ticket.create({ data: { ticketNumber: 'TKT-1003', clientId: clients[2].id, subject: 'Billing discrepancy', description: 'Invoice amount does not match agreement', status: 'OPEN', priority: 'URGENT', userId: users[2].id, category: 'Billing', dueDate: new Date(now.getTime() + 1*86400000) } }),
    prisma.ticket.create({ data: { ticketNumber: 'TKT-1004', clientId: clients[3].id, subject: 'Data export not working', description: 'CSV export returns empty file', status: 'RESOLVED', priority: 'HIGH', userId: users[2].id, resolvedAt: new Date(), category: 'Technical' } }),
    prisma.ticket.create({ data: { ticketNumber: 'TKT-1005', clientId: clients[4].id, subject: 'API rate limit too low', description: 'Need higher API limits for integration', status: 'WAITING_CLIENT', priority: 'MEDIUM', userId: users[0].id, category: 'Technical' } }),
    prisma.ticket.create({ data: { ticketNumber: 'TKT-1006', clientId: clients[0].id, subject: 'Wrong invoice email', description: 'Invoice sent to personal email instead of business', status: 'CLOSED', priority: 'LOW', userId: users[2].id, category: 'Billing' } }),
  ])

  // Customers (added as requested)
  await Promise.all([
    prisma.customer.create({ data: { name: 'Rajesh Khanna', email: 'rajesh@example.com', phone: '+91 88888 77777', userId: users[0].id } }),
    prisma.customer.create({ data: { name: 'Anita Desai', email: 'anita@example.com', phone: '+91 77777 66666', userId: users[1].id } }),
  ])

  console.log('✅ Seed complete!')
}

main().catch(e => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())
