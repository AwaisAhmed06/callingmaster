# AI Calling Agent SaaS Platform

## Overview
A comprehensive SaaS platform for AI-powered calling agents, similar to Awaz.ai. Businesses can create, manage, and deploy AI voice agents for automated customer interactions, lead generation, and appointment booking.

## Features
- **User Authentication & Organizations**: Multi-tenant SaaS with user management
- **AI Agent Builder**: No-code platform to create custom voice agents
- **Campaign Management**: Schedule and manage outbound calling campaigns
- **Call Analytics**: Real-time monitoring and performance metrics
- **Integration Hub**: Connect with Zapier, Make, Google Calendar, WhatsApp
- **Billing & Subscription**: Stripe integration for payments
- **White-label Options**: For reselling to clients

## Tech Stack
- **Backend**: Python, FastAPI, PostgreSQL, SQLAlchemy
- **Frontend**: React, Material-UI, React Router
- **AI Voice**: Vapi.ai API
- **Authentication**: JWT tokens
- **Payments**: Stripe
- **Deployment**: Docker, AWS/Heroku

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL
- Vapi.ai account with API key

### 1. Clone and Setup
```bash
git clone <repository-url>
cd callingmaster
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
# On Windows: venv\Scripts\activate
# On macOS/Linux: source venv/bin/activate

pip install -r requirements.txt
```

### 3. Database Setup
```bash
# Install PostgreSQL and create database
createdb callingmaster
createuser callingmaster --createdb --login --pwprompt

# Or run the setup script
chmod +x ../scripts/setup_db.sh
../scripts/setup_db.sh
```

### 4. Environment Configuration
```bash
cp .env.example .env
# Edit .env with your API keys and database URL
```

### 5. Run Database Migrations
```bash
# Tables are created automatically when the app starts
python -m app.main
```

### 6. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```

### 7. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/me` - Get current user

### Agents
- `GET /agents` - List agents
- `POST /agents` - Create agent
- `PUT /agents/{id}` - Update agent
- `DELETE /agents/{id}` - Delete agent

### Campaigns
- `GET /campaigns` - List campaigns
- `POST /campaigns` - Create campaign
- `PUT /campaigns/{id}` - Update campaign
- `DELETE /campaigns/{id}` - Delete campaign

### Calls
- `GET /calls` - List calls
- `POST /calls` - Initiate call
- `POST /calls/webhook` - Vapi.ai webhook

## Business Model

### Pricing Tiers
- **Free**: 1 agent, 100 minutes/month
- **Starter**: $49/month - 3 agents, 1,000 minutes
- **Pro**: $149/month - 10 agents, 5,000 minutes
- **Enterprise**: Custom pricing

### Revenue Streams
1. **Subscription Fees**: Monthly/annual plans
2. **Pay-per-minute**: Additional usage charges
3. **White-label Reselling**: Markup for agencies
4. **Custom Integrations**: Development services

## Deployment

### Development
```bash
# Backend
cd backend && python -m app.main

# Frontend
cd frontend && npm start
```

### Production
```bash
# Build frontend
cd frontend && npm run build

# Deploy backend to Heroku/AWS
# Configure environment variables
# Set up PostgreSQL database
# Deploy static frontend files
```

## Configuration

### Environment Variables
```env
# Database
DATABASE_URL=postgresql://user:password@localhost/dbname

# Vapi.ai
VAPI_API_KEY=your_vapi_api_key

# JWT
SECRET_KEY=your-jwt-secret

# Stripe (optional)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...

# Redis (optional)
REDIS_URL=redis://localhost:6379
```

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License
This project is licensed under the MIT License.

## Support
For support, email support@callingmaster.com or join our Discord community.