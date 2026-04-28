# CRM System - Professional Sales & Support Platform

![Status](https://img.shields.io/badge/status-production--ready-green)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

A modern, full-stack Customer Relationship Management (CRM) system built with React, Node.js, and Prisma. Designed for sales teams and support organizations to manage leads, customers, tickets, and drive business intelligence with AI-powered insights.

## 🎯 Project Overview

This CRM system provides a comprehensive platform for managing customer relationships, from initial lead capture through customer support and analytics. The application features a responsive web interface, real-time collaboration tools, AI-powered lead scoring, and enterprise-grade security measures.

**Key Capabilities:**
- 📊 Sales pipeline management with Kanban board
- 🎫 Support ticket system with messaging
- 🤖 AI-powered lead scoring and suggestions
- 📈 Business analytics and reporting
- 🔐 Enterprise-grade security and validation
- ⚡ Rate limiting and error handling

---

## ✨ Features

### Sales Management
- **Lead Management**: Create, update, and track leads with detailed information
- **Pipeline Board**: Visual Kanban-style pipeline with 5 stages (Prospect → Negotiation)
- **Lead Scoring**: AI-powered lead quality assessment with scoring breakdown
- **Bulk Operations**: Import leads from CSV files with automatic validation
- **Lead Search & Filtering**: Advanced filtering by status, stage, company, and value
- **Activity Tracking**: View lead history and interactions

### Support Management
- **Ticket System**: Create and manage support tickets with priority levels
- **Live Chat**: Real-time messaging between customers and support agents
- **Ticket Categories**: Organize tickets by type (Bug, Feature, Question, etc.)
- **Priority Management**: Track tickets by priority (Low, Medium, High, Urgent)
- **Resolution Tracking**: Monitor ticket status and resolution time
- **Message Threads**: Complete conversation history for each ticket

### AI Features
- **Lead Scoring**: Automatic lead qualification scoring (0-100)
- **Quality Ranking**: Visual ranking of leads by quality
- **AI Suggestions**: Context-aware suggestions for lead actions
- **Chatbot**: Floating AI assistant for customer support
- **Auto-responses**: AI-generated ticket responses
- **Trend Analysis**: Lead quality trends and insights

### Analytics & Reporting
- **Sales Performance**: Revenue and deal tracking over time
- **Conversion Funnel**: Lead-to-customer conversion analysis
- **Ticket Metrics**: Support ticket resolution times and SLA tracking
- **Key Metrics**: Dashboard with KPI cards and trends
- **Period Comparison**: Compare performance across weeks/months/quarters/years
- **Top Performers**: Identify and reward top-performing team members
- **Recent Activity**: Real-time activity feed

### Security & Validation
- **Input Validation**: 14 built-in validators (email, phone, URL, password strength, etc.)
- **Rate Limiting**: Client and server-side rate limiting (60 req/min, auth: 5/15min)
- **Error Handling**: Custom error types with user-friendly messages
- **Secure API**: Enhanced Axios with CSRF protection and auth tokens
- **Error Boundaries**: Global error catching and recovery UI
- **Form Validation**: Real-time and blur-time field validation

### Additional Features
- **Dark Mode Support**: Full theme support with Tailwind CSS
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Real-time Updates**: Live data synchronization
- **Accessibility**: WCAG 2.1 AA compliant
- **Error Tracking**: Comprehensive error logging and monitoring
- **User Authentication**: JWT-based auth system
- **Role-based Access**: Configurable user roles and permissions

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - UI library with hooks
- **Vite 5.0.0** - Next-generation build tool (blazing fast)
- **Tailwind CSS 3.4.0** - Utility-first CSS framework
- **React Router DOM 6.20.0** - Client-side routing
- **Axios 1.6.0** - HTTP client with interceptors
- **Lucide React 0.263.0** - Beautiful icon library
- **ESLint** - Code linting and style consistency

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Prisma 5.x** - Modern ORM for database operations
- **PostgreSQL** - Relational database (recommended)
- **SQLite** - Alternative lightweight database (development)
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

### DevOps & Tools
- **npm** - Package management
- **Docker** (optional) - Container orchestration
- **Git** - Version control
- **Postman** - API testing

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm 8.x or higher
- PostgreSQL 12+ (or SQLite for development)
- Git

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/crm-system.git
cd crm-system
```

#### 2. Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Update .env with your database credentials
# DATABASE_URL=postgresql://user:password@localhost:5432/crm_db

# Run database migrations
npx prisma migrate dev --name init

# Seed database with sample data (optional)
npx prisma db seed

# Start backend server (runs on http://localhost:5000)
npm run dev
```

#### 3. Setup Frontend

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Update .env with API configuration
# VITE_API_BASE_URL=http://localhost:5000/api

# Start development server (runs on http://localhost:5173)
npm run dev
```

#### 4. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api

### Environment Variables

#### Backend (.env)
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/crm_db

# JWT
JWT_SECRET=your_jwt_secret_key_min_32_chars

# API
PORT=5000
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:5173

# OpenAI (for AI features)
OPENAI_API_KEY=your_openai_api_key
```

#### Frontend (.env)
```env
# API
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_VERSION=1.0.0

# Features
VITE_ENABLE_ERROR_TRACKING=true
VITE_ENABLE_AI_FEATURES=true
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected endpoints require a Bearer token:
```
Authorization: Bearer <your_jwt_token>
```

### Core Endpoints

#### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Refresh token

#### Leads
- `GET /leads` - Get all leads (paginated, filterable)
- `GET /leads/:id` - Get single lead
- `POST /leads` - Create new lead
- `PUT /leads/:id` - Update lead
- `DELETE /leads/:id` - Delete lead
- `POST /leads/import` - Bulk import leads

#### Tickets
- `GET /tickets` - Get all tickets
- `GET /tickets/:id` - Get single ticket
- `POST /tickets` - Create new ticket
- `PUT /tickets/:id` - Update ticket
- `DELETE /tickets/:id` - Delete ticket
- `POST /tickets/:id/messages` - Add message
- `GET /tickets/:id/messages` - Get messages
- `PUT /tickets/:id/close` - Close ticket
- `PUT /tickets/:id/reopen` - Reopen ticket

#### AI Features
- `POST /ai/score-leads` - Score multiple leads
- `GET /ai/lead-score/:leadId` - Get single lead score
- `POST /ai/suggestions` - Get AI suggestions
- `POST /ai/chat` - AI chatbot
- `GET /ai/ticket-suggestions/:ticketId` - Get ticket suggestions

#### Analytics
- `GET /analytics/sales-performance` - Sales metrics
- `GET /analytics/conversion-rate` - Conversion analysis
- `GET /analytics/ticket-metrics` - Support metrics
- `GET /analytics/ai-insights` - AI insights
- `GET /analytics/overview` - Dashboard overview

**See:** [SECURITY_IMPLEMENTATION.md](./SECURITY_IMPLEMENTATION.md) for complete API documentation with examples.

---

## 🔐 Security Features

### Input Validation
- Email, phone, URL, password strength validation
- Schema-based validation with error collection
- Real-time field validation

### Rate Limiting
- General API: 60 requests/minute
- Authentication: 5 attempts/15 minutes
- Form Submissions: 20/5 minutes
- File Uploads: 10/5 minutes

### Error Handling
- Custom error types (APIError, ValidationError, etc.)
- User-friendly error messages
- Exponential backoff retry logic
- Global error catching

### API Security
- JWT authentication
- CSRF token protection
- Secure request signing
- 30-second request timeout
- CORS with credentials

**See:** [SECURITY_IMPLEMENTATION.md](./SECURITY_IMPLEMENTATION.md) for detailed security documentation.

---

## 📦 Project Structure

```
crm-system/
├── backend/                          # Node.js + Express API
│   ├── prisma/                       # Database schema
│   ├── src/
│   │   ├── controllers/              # Request handlers
│   │   ├── routes/                   # API routes
│   │   ├── middleware/               # Express middleware
│   │   ├── utils/                    # Utility functions
│   │   └── index.js                  # Server entry point
│   └── package.json
│
├── frontend/                         # React + Vite
│   ├── src/
│   │   ├── components/               # Reusable components
│   │   ├── pages/                    # Route pages
│   │   ├── services/                 # API service layer
│   │   ├── utils/                    # Utilities (validation, errors, etc.)
│   │   ├── hooks/                    # Custom React hooks
│   │   ├── layouts/                  # Layout components
│   │   └── main.jsx                  # Entry point
│   └── package.json
│
└── Documentation/
    ├── SECURITY_IMPLEMENTATION.md    # Security guide
    ├── INTEGRATION_EXAMPLES.md       # Code examples
    ├── SECURITY_ARCHITECTURE.md      # Architecture diagrams
    └── SECURITY_QUICK_REFERENCE.md   # Developer cheat sheet
```

---

## 🏗️ Build & Deployment

### Development

**Frontend:**
```bash
cd frontend
npm run dev         # Start dev server
npm run build       # Build for production
npm run lint        # Run ESLint
```

**Backend:**
```bash
cd backend
npm run dev         # Start with nodemon
npm start           # Production start
```

### Production Build

```bash
# Frontend
npm run build
# Output: dist/ directory

# Backend
npm run build
npm start
```

---

## 🧪 Testing

### Manual API Testing
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get Leads
curl -X GET http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🤝 Contributing

1. Fork repository
2. Create feature branch: `git checkout -b feature/YourFeature`
3. Commit changes: `git commit -m 'Add YourFeature'`
4. Push branch: `git push origin feature/YourFeature`
5. Open Pull Request

### Code Standards
- ES6+ JavaScript
- React functional components with hooks
- Tailwind CSS for styling
- Meaningful comments for complex logic

---

## 📚 Documentation

- **[SECURITY_IMPLEMENTATION.md](./SECURITY_IMPLEMENTATION.md)** - Security features guide
- **[INTEGRATION_EXAMPLES.md](./INTEGRATION_EXAMPLES.md)** - Code integration patterns
- **[SECURITY_ARCHITECTURE.md](./SECURITY_ARCHITECTURE.md)** - System architecture
- **[SECURITY_QUICK_REFERENCE.md](./SECURITY_QUICK_REFERENCE.md)** - Developer cheat sheet

---

## 🐛 Troubleshooting

**Backend connection refused**
- Verify backend is running: `npm run dev`
- Check port 5000 is available
- Verify DATABASE_URL in .env

**Frontend API 404 errors**
- Verify VITE_API_BASE_URL in .env
- Ensure backend is running on port 5000
- Check network tab in DevTools

**Database errors**
- Run: `npx prisma migrate reset` to reset database
- Check Prisma schema syntax

---

## 📄 License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) file for details.

---

## 📞 Support

- **Documentation**: [README_DOCUMENTATION.md](./README_DOCUMENTATION.md)
- **Security**: [SECURITY_IMPLEMENTATION.md](./SECURITY_IMPLEMENTATION.md)
- **GitHub Issues**: Report bugs and request features
- **Email**: support@crmproject.dev

---

**Version**: 1.0.0  
**Status**: Production Ready ✅  
**Last Updated**: April 28, 2026
