# Aigameria - Gaming Community Platform

Aigameria is a comprehensive gaming community platform that connects gamers, facilitates tournament organization, and provides real-time communication tools. Built with Next.js 14, TypeScript, and modern web technologies.

## 🎮 Features

### Core Features
- **LFG Board**: Find gaming groups for your favorite games
- **Tournaments**: Create and join competitive tournaments with bracket management
- **Real-time Chat**: Communicate with your gaming community in real-time
- **Gaming News**: Stay updated with the latest gaming news and updates
- **User Profiles**: Comprehensive gamer profiles with skill levels and preferences

### Technical Features
- **Authentication**: NextAuth.js with email/password and Google OAuth
- **Real-time Updates**: Supabase Realtime for live chat and notifications
- **File Uploads**: UploadThing integration for avatars and media
- **PWA Support**: Progressive Web App with offline capabilities
- **Internationalization**: Support for English and Persian (Farsi)
- **Dark Mode**: Beautiful dark theme optimized for gaming

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Real-time**: Supabase Realtime
- **File Uploads**: UploadThing
- **Payments**: Stripe (test keys)
- **AI Integration**: OpenAI API
- **Testing**: Vitest + React Testing Library + Playwright
- **Deployment**: Vercel-ready

## ⚙️ Configuration System

Aigameria uses a unified configuration system that reads from a single `APP_CONFIG.txt` file at the repository root. This provides:

- **Centralized Configuration**: All settings in one place
- **Type Safety**: Zod validation for all configuration values
- **Security**: Separation of public and private configuration
- **Validation**: Built-in configuration validation with `npm run check:config`

### Configuration API

- `getPrivateConfig()`: Server-only access to all configuration including secrets
- `getPublicConfig()`: Safe to expose to client, contains only non-sensitive data
- `validateConfig()`: Validates configuration file structure and values

### Public API Endpoint

- `GET /api/public-config`: Returns public configuration with caching headers

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Supabase account (for real-time features)
- UploadThing account (for file uploads)
- Google OAuth credentials (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aigameria
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the application**
   ```bash
   # The app uses a unified configuration file at the repo root
   # Edit APP_CONFIG.txt in the parent directory
   ```

4. **Set up the configuration file**
   
   Edit `/Users/sarir/Desktop/petrosapp/APP_CONFIG.txt` with your values:
   ```txt
   # Application Configuration
   APP_SLUG=aigameria
   DOMAIN=localhost:3000
   SERVER_REGION=us-west-2
   DEFAULT_LOCALE=fa
   
   # OpenAI Integration
   OPENAI_API_KEY=your_openai_api_key_here
   
   # Database
   DATABASE_URL=postgresql://username:password@localhost:5432/aigameria?schema=public
   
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
   
   # News RSS Sources
   NEWS_RSS_SOURCES=https://www.pcgamer.com/rss/,https://www.gamespot.com/rss/
   
   # Rate Limiting
   RATE_LIMIT_RPM=60
   ```

5. **Validate configuration**
   ```bash
   npm run check:config
   ```

6. **Set up the database**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   npm run seed
   ```

7. **Start the development server**
   ```bash
   npm run dev
   ```

8. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI
- `npm run e2e` - Run end-to-end tests
- `npm run db:push` - Push schema changes to database
- `npm run db:studio` - Open Prisma Studio
- `npm run db:migrate` - Run database migrations
- `npm run seed` - Seed database with sample data

## 🗄️ Database Schema

The application uses a comprehensive database schema with the following main entities:

- **Users**: User accounts with profiles
- **Games**: Supported games and their metadata
- **LFG Posts**: Looking for group posts
- **Tournaments**: Tournament management
- **Chat Rooms**: Real-time chat functionality
- **News**: Gaming news articles
- **Comments**: User-generated content

## 🌐 API Routes

- `/api/auth/*` - NextAuth.js authentication
- `/api/auth/register` - User registration
- `/api/upload` - File upload handling
- `/api/webhooks/stripe` - Stripe webhook handling
- `/api/news/refresh` - RSS news refresh (cron job)

## 🎨 Brand Guidelines

Aigameria uses a violet/indigo color scheme optimized for gaming:
- Primary: `#8b5cf6` (Violet)
- Secondary: `#64748b` (Slate)
- Accent: `#7c3aed` (Purple)

## 📱 PWA Features

- Offline support for static assets
- App-like experience on mobile devices
- Push notifications (future feature)
- Installable on home screen

## 🌍 Internationalization

The app supports multiple languages:
- English (en) - Default
- Persian/Farsi (fa) - RTL support

## 🧪 Testing

The application includes comprehensive testing:
- **Unit Tests**: Vitest + React Testing Library
- **E2E Tests**: Playwright for critical user flows
- **Type Safety**: Full TypeScript coverage

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment

1. Build the application: `npm run build`
2. Start the production server: `npm run start`
3. Set up reverse proxy (Nginx recommended)

## 📊 Monitoring & Analytics

- Built-in error tracking
- Performance monitoring
- User analytics (privacy-focused)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the `/docs` folder
- **Issues**: Report bugs via GitHub Issues
- **Discussions**: Join community discussions
- **Email**: support@aigameria.com

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Basic LFG functionality
- ✅ Tournament management
- ✅ Real-time chat
- ✅ User profiles

### Phase 2 (Next)
- 🔄 Advanced tournament brackets
- 🔄 Team management
- 🔄 Mobile app (React Native)
- 🔄 Voice chat integration

### Phase 3 (Future)
- 📋 Streaming integration
- 📋 Advanced analytics
- 📋 AI-powered matchmaking
- 📋 Blockchain integration

---

**Built with ❤️ for the gaming community**
