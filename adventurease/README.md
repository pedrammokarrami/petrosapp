# Adventurease - Adventure Planning Platform

Adventurease is a comprehensive adventure planning platform that helps outdoor enthusiasts discover trails, plan trips, track adventures, and connect with the hiking community. Built with Next.js 14, TypeScript, and modern web technologies.

## 🏔️ Features

### Core Features
- **Trail Database**: Extensive database of hiking trails with detailed information, photos, and reviews
- **Interactive Maps**: Detailed trail maps with elevation profiles and real-time navigation
- **GPX Upload & Analysis**: Upload and analyze GPX files from your adventures
- **Trip Planner**: Plan multi-day hiking trips with trail combinations and itineraries
- **Gear Checklists**: Organize gear with customizable checklists for different adventures
- **Community Gallery**: Share photos and discover trails through community contributions

### Technical Features
- **Authentication**: NextAuth.js with email/password and Google OAuth
- **Real-time Updates**: Supabase Realtime for live notifications
- **File Uploads**: UploadThing integration for photos and GPX files
- **Maps Integration**: Mapbox GL JS for interactive trail mapping
- **PWA Support**: Progressive Web App with offline capabilities
- **Internationalization**: Support for English and Persian (Farsi)
- **Dark Mode**: Beautiful dark theme optimized for outdoor use

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Real-time**: Supabase Realtime
- **File Uploads**: UploadThing
- **Maps**: Mapbox GL JS
- **GPX Processing**: xml2js for parsing GPX files
- **Payments**: Stripe (test keys)
- **Testing**: Vitest + React Testing Library + Playwright
- **Deployment**: Vercel-ready

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Supabase account (for real-time features)
- UploadThing account (for file uploads)
- Mapbox account (for maps)
- Google OAuth credentials (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd adventurease
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in the required environment variables in `.env.local`:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/adventurease"
   
   # NextAuth
   NEXTAUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   
   # Google OAuth (optional)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   
   # UploadThing
   UPLOADTHING_SECRET="your-uploadthing-secret"
   UPLOADTHING_APP_ID="your-uploadthing-app-id"
   
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
   
   # Mapbox
   MAPBOX_TOKEN="your-mapbox-token"
   ```

4. **Set up the database**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   npm run seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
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

- **Users**: User accounts with preferences and experience levels
- **Regions**: Geographic regions for organizing trails
- **Trails**: Detailed trail information with statistics and metadata
- **Trail Media**: Photos and videos associated with trails
- **GPX Files**: Uploaded GPX files with parsed data and statistics
- **Trips**: Planned or completed multi-day adventures
- **Trip Trails**: Association between trips and trails
- **Checklists**: Gear and preparation checklists
- **Checklist Items**: Individual items in checklists
- **Comments**: Trail reviews and community discussions

## 🌐 API Routes

- `/api/auth/*` - NextAuth.js authentication
- `/api/auth/register` - User registration
- `/api/upload` - File upload handling
- `/api/webhooks/stripe` - Stripe webhook handling
- `/api/gpx/process` - GPX file processing
- `/api/trails` - Trail management API
- `/api/trips` - Trip planning API
- `/api/checklists` - Checklist management API

## 🎨 Brand Guidelines

Adventurease uses an amber/slate color scheme that represents adventure and exploration:
- Primary: `#f59e0b` (Amber)
- Secondary: `#64748b` (Slate)
- Accent: `#d97706` (Dark Amber)

## 📱 PWA Features

- Offline support for static assets
- App-like experience on mobile devices
- Push notifications for trip reminders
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

## 📊 Key Features

### Trail Discovery
- Advanced search and filtering
- Difficulty ratings and trail types
- Community reviews and ratings
- Photo galleries and trail conditions
- Interactive maps with elevation profiles

### GPX Analysis
- Upload GPX files from GPS devices
- Automatic parsing and statistics calculation
- Distance, elevation, and time analysis
- Polyline encoding for map display
- Performance tracking and comparison

### Trip Planning
- Multi-day trip organization
- Trail combination and sequencing
- Gear checklist integration
- Shareable trip links
- Calendar integration and reminders

### Community Features
- Trail reviews and ratings
- Photo sharing and galleries
- Trip sharing and inspiration
- User profiles and adventure tracking
- Social features and following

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
- **Email**: support@adventurease.com

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Trail database and discovery
- ✅ GPX upload and analysis
- ✅ Trip planning and organization
- ✅ Gear checklists

### Phase 2 (Next)
- 🔄 Mobile app (React Native)
- 🔄 Offline map support
- 🔄 Advanced analytics and insights
- 🔄 Social features and groups

### Phase 3 (Future)
- 📋 AI-powered trail recommendations
- 📋 Weather integration and alerts
- 📋 Emergency features and safety
- 📋 Integration with fitness trackers

---

**Built with ❤️ for adventurers and outdoor enthusiasts**
