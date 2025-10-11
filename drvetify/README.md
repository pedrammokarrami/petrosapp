# Drvetify - Pet Care Management Platform

Drvetify is a comprehensive pet care management platform that connects pet owners with veterinarians, helps manage pet health records, and provides essential tools for pet care. Built with Next.js 14, TypeScript, and modern web technologies.

## 🐾 Features

### Core Features
- **Pet Profiles**: Create detailed profiles for your pets with medical records and vaccination history
- **Vet Directory**: Find trusted veterinarians near you with ratings and reviews
- **Appointment Booking**: Schedule appointments with your preferred vets
- **Smart Reminders**: Never miss important dates with automated reminders
- **Lost & Found**: Community-driven pet recovery network
- **Health Records**: Secure storage and management of pet medical records

### Technical Features
- **Authentication**: NextAuth.js with email/password and Google OAuth
- **Real-time Updates**: Supabase Realtime for live notifications
- **File Uploads**: UploadThing integration for pet photos and documents
- **Maps Integration**: Mapbox GL JS for vet location mapping
- **PWA Support**: Progressive Web App with offline capabilities
- **Internationalization**: Support for English and Persian (Farsi)
- **Dark Mode**: Beautiful dark theme optimized for pet care

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Real-time**: Supabase Realtime
- **File Uploads**: UploadThing
- **Maps**: Mapbox GL JS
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
   cd drvetify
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
   DATABASE_URL="postgresql://username:password@localhost:5432/drvetify"
   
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

- **Users**: User accounts with contact information
- **Pets**: Pet profiles with medical information
- **Vaccine Records**: Vaccination history and schedules
- **Clinics**: Veterinary clinic directory
- **Appointments**: Appointment scheduling and management
- **Reminders**: Automated reminders for pet care
- **Lost Posts**: Lost pet reports
- **Found Tips**: Community tips for lost pets
- **Clinic Reviews**: User reviews and ratings

## 🌐 API Routes

- `/api/auth/*` - NextAuth.js authentication
- `/api/auth/register` - User registration
- `/api/upload` - File upload handling
- `/api/webhooks/stripe` - Stripe webhook handling
- `/api/appointments` - Appointment management
- `/api/reminders` - Reminder management
- `/api/clinics` - Vet directory API

## 🎨 Brand Guidelines

Drvetify uses an emerald/teal color scheme that represents health and care:
- Primary: `#10b981` (Emerald)
- Secondary: `#14b8a6` (Teal)
- Accent: `#059669` (Dark Emerald)

## 📱 PWA Features

- Offline support for static assets
- App-like experience on mobile devices
- Push notifications for reminders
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

### Pet Management
- Detailed pet profiles with photos
- Medical history tracking
- Vaccination schedules
- Weight and health monitoring

### Vet Directory
- Interactive map with vet locations
- Search by specialty and services
- Ratings and reviews system
- Contact information and hours

### Appointment System
- Online booking with real-time availability
- Automated confirmations and reminders
- Integration with vet calendars
- Mobile-friendly interface

### Smart Reminders
- Vaccination due dates
- Medication schedules
- Checkup appointments
- Custom reminders

### Lost & Found
- Community-driven pet recovery
- GPS location tracking
- Photo sharing and verification
- Contact system for tips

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
- **Email**: support@drvetify.com

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Pet profile management
- ✅ Vet directory with maps
- ✅ Appointment booking
- ✅ Reminder system

### Phase 2 (Next)
- 🔄 Mobile app (React Native)
- 🔄 Telemedicine integration
- 🔄 Insurance claims processing
- 🔄 Advanced analytics

### Phase 3 (Future)
- 📋 AI-powered health insights
- 📋 Wearable device integration
- 📋 Multi-pet household management
- 📋 Veterinary practice management

---

**Built with ❤️ for pet owners and their furry friends**
