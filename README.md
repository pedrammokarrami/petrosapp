# PetrosApp - Multi-Application Platform

A comprehensive platform consisting of three production-ready web applications, each with its own specialized focus and database schema, but sharing common infrastructure and configuration.

## 🏗️ Architecture Overview

This project contains three separate Next.js applications:

1. **Aigameria** - Gaming Community Platform
2. **Drvetify** - Pet Care & Veterinary Services
3. **Adventurease** - Outdoor Adventure Planning

### Shared Infrastructure

- **Unified Configuration**: Single `APP_CONFIG.txt` file manages all app settings
- **Database**: Shared PostgreSQL database with app-specific schemas
- **Authentication**: NextAuth.js with email/password + Google OAuth
- **Real-time**: Supabase Realtime for live features
- **File Uploads**: UploadThing integration
- **AI Integration**: OpenAI API for content generation
- **Maps**: Mapbox GL JS for location features
- **Payments**: Stripe integration (test keys)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- OpenAI API key
- Google OAuth credentials (optional)
- Supabase project (optional)

### One-Command Setup

```bash
# Clone the repository
git clone <your-repo>
cd petrosapp

# Run the setup script (installs dependencies, sets up databases, seeds data)
./setup-all-apps.sh
```

### Manual Setup

If you prefer to set up each app individually:

```bash
# 1. Configure the main config file
cp APP_CONFIG.txt.example APP_CONFIG.txt
# Edit APP_CONFIG.txt with your values

# 2. Set up each app
cd aigameria && npm install && npm run db:push && npm run db:seed
cd ../drvetify && npm install && npm run db:push && npm run db:seed  
cd ../adventurease && npm install && npm run db:push && npm run db:seed

# 3. Copy environment files
cp aigameria/env.example aigameria/.env.local
cp drvetify/env.example drvetify/.env.local
cp adventurease/env.example adventurease/.env.local
# Edit each .env.local with your secrets
```

## 📱 Applications

### Aigameria - Gaming Community Platform

**Purpose**: Connect gamers, organize tournaments, and facilitate gaming communities.

**Key Features**:
- LFG (Looking for Group) board
- Tournament management with bracket system
- Real-time chat rooms
- Gaming news aggregation
- User profiles with skill levels
- Game library management

**Tech Stack**: Next.js 14, TypeScript, Prisma, PostgreSQL, NextAuth.js, Supabase Realtime

**API Endpoints**: `/api/profile`, `/api/games`, `/api/lfg`, `/api/tournaments`, `/api/chat/*`, `/api/news/refresh`

**Documentation**: [Aigameria API Documentation](aigameria/API_DOCUMENTATION.md)

### Drvetify - Pet Care & Veterinary Services

**Purpose**: Comprehensive pet management, veterinary services, and pet community features.

**Key Features**:
- Pet profiles and medical records
- Vaccine tracking and reminders
- Veterinary clinic directory
- Appointment scheduling
- Lost & found pet network
- Pet care reminders

**Tech Stack**: Next.js 14, TypeScript, Prisma, PostgreSQL, NextAuth.js, Mapbox GL JS

**API Endpoints**: `/api/pets`, `/api/vaccine-records`, `/api/clinics`, `/api/appointments`, `/api/reminders`, `/api/lost-found`

**Documentation**: [Drvetify API Documentation](drvetify/API_DOCUMENTATION.md)

### Adventurease - Outdoor Adventure Planning

**Purpose**: Plan and organize outdoor adventures, discover trails, and connect with fellow adventurers.

**Key Features**:
- Trail discovery and management
- Adventure trip planning
- GPX file uploads and tracking
- Adventure checklists
- Community reviews and comments
- Regional adventure guides

**Tech Stack**: Next.js 14, TypeScript, Prisma, PostgreSQL, NextAuth.js, Mapbox GL JS

**API Endpoints**: `/api/regions`, `/api/trails`, `/api/trips`, `/api/checklists`, `/api/comments`, `/api/gpx/upload`

**Documentation**: [Adventurease API Documentation](adventurease/API_DOCUMENTATION.md)

## ⚙️ Configuration System

### APP_CONFIG.txt

The unified configuration file contains all settings for all three applications:

```ini
# Application Configuration
APP_SLUG=aigameria  # or drvetify, adventurease
DOMAIN=localhost:3000
SERVER_REGION=us-west-2
DEFAULT_LOCALE=fa

# OpenAI Integration
OPENAI_API_KEY=your_openai_api_key_here

# Database
DATABASE_URL=postgresql://username:password@localhost:5432/petrosapp?schema=public

# Authentication
NEXTAUTH_SECRET=your_nextauth_secret_here
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_supabase_anon_key

# File Upload
UPLOADTHING_TOKEN=your_uploadthing_token

# Payments
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Maps
MAPBOX_TOKEN=your_mapbox_token

# News RSS Sources (for Aigameria)
NEWS_RSS_SOURCES=https://www.pcgamer.com/rss/,https://www.gamespot.com/rss/

# Rate Limiting
RATE_LIMIT_RPM=60
```

### Environment Variables

Each app also has its own `.env.local` file for additional configuration:

```bash
# Copy example files
cp aigameria/env.example aigameria/.env.local
cp drvetify/env.example drvetify/.env.local
cp adventurease/env.example adventurease/.env.local
```

## 🗄️ Database Schema

Each application has its own Prisma schema with app-specific models:

### Aigameria Schema
- Users, Profiles
- Games, LFG Posts, Tournaments
- Chat Rooms, Messages
- News Articles

### Drvetify Schema  
- Users, Pets
- Vaccine Records, Appointments
- Veterinary Clinics, Reminders
- Lost & Found Posts

### Adventurease Schema
- Users, Regions, Trails
- Adventure Trips, Checklists
- GPX Files, Comments

## 🚀 Development

### Running Individual Apps

```bash
# Start Aigameria
cd aigameria && npm run dev

# Start Drvetify  
cd drvetify && npm run dev

# Start Adventurease
cd adventurease && npm run dev
```

### Database Management

```bash
# In each app directory:

# Generate Prisma client
npm run db:generate

# Push schema changes
npm run db:push

# Run migrations
npm run db:migrate

# Seed database
npm run db:seed

# Reset database (migrate + seed)
npm run db:reset

# Open Prisma Studio
npm run db:studio
```

### Testing

```bash
# Run tests for each app
cd aigameria && npm test
cd drvetify && npm test
cd adventurease && npm test

# Run E2E tests
npm run e2e
```

## 🔧 API Features

### Common API Features

- **Authentication**: NextAuth.js session-based authentication
- **Rate Limiting**: 60 requests per minute per IP
- **Validation**: Zod schema validation for all inputs
- **Error Handling**: Consistent error response format
- **Pagination**: Standardized pagination for list endpoints

### Response Format

```json
{
  "ok": true,
  "data": {
    // Response data
  }
}
```

Error responses:
```json
{
  "ok": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

## 📚 Documentation

Each application has comprehensive documentation:

- **Aigameria**: [README](aigameria/README.md) | [API Docs](aigameria/API_DOCUMENTATION.md)
- **Drvetify**: [README](drvetify/README.md) | [API Docs](drvetify/API_DOCUMENTATION.md)  
- **Adventurease**: [README](adventurease/README.md) | [API Docs](adventurease/API_DOCUMENTATION.md)

## 🚀 Deployment

### Prerequisites for Production

1. **Database**: Set up PostgreSQL database (Supabase recommended)
2. **Authentication**: Configure Google OAuth credentials
3. **File Storage**: Set up UploadThing account
4. **Maps**: Get Mapbox API token
5. **AI**: Set up OpenAI API account
6. **Real-time**: Set up Supabase project (optional)

### Environment Setup

1. Update `APP_CONFIG.txt` with production values
2. Set up environment variables for each app
3. Configure database URLs
4. Set up authentication providers
5. Configure file upload and map services

### Deployment Commands

```bash
# Deploy to Vercel (recommended)
cd aigameria && vercel deploy
cd drvetify && vercel deploy  
cd adventurease && vercel deploy

# Or deploy to your preferred platform
# Each app can be deployed independently
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

1. Check the individual app documentation
2. Review the API documentation
3. Check existing issues
4. Create a new issue with detailed information

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Core application setup
- ✅ Database schemas
- ✅ Basic API endpoints
- ✅ Authentication system

### Phase 2 (Next)
- 🔄 Advanced features implementation
- 🔄 Real-time features
- 🔄 Mobile responsiveness
- 🔄 Performance optimization

### Phase 3 (Future)
- 📋 Advanced AI features
- 📋 Payment integration
- 📋 Mobile apps
- 📋 Advanced analytics

---

**Built with ❤️ using Next.js, TypeScript, and modern web technologies.**
# petrosapp
