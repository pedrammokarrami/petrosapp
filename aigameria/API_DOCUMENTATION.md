# Aigameria API Documentation

## Overview

Aigameria provides a comprehensive REST API for gaming community management, tournament organization, and real-time communication.

## Authentication

All API routes require authentication via NextAuth.js session tokens. Include the session cookie in your requests.

```bash
# Example with curl
curl -H "Cookie: next-auth.session-token=your-session-token" \
  http://localhost:3000/api/profile
```

## Rate Limiting

- **Rate Limit**: 60 requests per minute per IP
- **Response**: 429 status with `Retry-After` header when exceeded

## Response Format

All API responses follow this consistent format:

### Success Response
```json
{
  "ok": true,
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "ok": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

### Paginated Response
```json
{
  "ok": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## API Endpoints

### Profile Management

#### GET /api/profile
Get user profile information.

**Authentication**: Required

**Response**:
```json
{
  "ok": true,
  "data": {
    "id": "profile-id",
    "gamerTag": "ProGamer123",
    "platforms": ["PC", "PlayStation"],
    "favoriteGames": ["Fortnite", "Apex Legends"],
    "bio": "Professional gamer",
    "skillLevel": "Advanced",
    "microphone": true,
    "timezone": "UTC",
    "user": {
      "id": "user-id",
      "name": "John Doe",
      "email": "john@example.com",
      "image": "avatar-url",
      "walletId": "wallet-123"
    }
  }
}
```

#### PUT /api/profile
Update user profile.

**Authentication**: Required

**Request Body**:
```json
{
  "gamerTag": "NewGamerTag",
  "platforms": ["PC", "Xbox"],
  "favoriteGames": ["Call of Duty"],
  "bio": "Updated bio",
  "skillLevel": "Professional",
  "microphone": false,
  "timezone": "PST"
}
```

**Example**:
```bash
curl -X PUT \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"gamerTag":"ProGamer123","platforms":["PC","PlayStation"]}' \
  http://localhost:3000/api/profile
```

### Games Management

#### GET /api/games
List games with filtering options.

**Authentication**: Optional

**Query Parameters**:
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10, max: 100)
- `search` (string): Search by game name
- `platform` (string): Filter by platform
- `genre` (string): Filter by genre

**Example**:
```bash
curl "http://localhost:3000/api/games?platform=PC&search=fortnite&page=1&limit=10"
```

#### POST /api/games
Create a new game (admin only).

**Authentication**: Required

**Request Body**:
```json
{
  "name": "Fortnite",
  "description": "Battle royale game",
  "platforms": ["PC", "PlayStation", "Xbox", "Nintendo Switch"],
  "genres": ["Battle Royale", "Shooter"],
  "releaseDate": "2017-07-21T00:00:00Z",
  "imageUrl": "https://example.com/fortnite.jpg"
}
```

### LFG (Looking for Group)

#### GET /api/lfg
List LFG posts with filtering.

**Authentication**: Optional

**Query Parameters**:
- `page`, `limit`: Pagination
- `gameId` (string): Filter by game
- `platform` (string): Filter by platform
- `skillLevel` (string): Filter by skill level
- `timeWindow` (string): Filter by time window

**Example**:
```bash
curl "http://localhost:3000/api/lfg?platform=PC&skillLevel=Intermediate"
```

#### POST /api/lfg
Create an LFG post.

**Authentication**: Required

**Request Body**:
```json
{
  "title": "Looking for Squad",
  "description": "Need teammates for ranked",
  "gameId": "game-id",
  "platform": "PC",
  "timeWindow": "Evening",
  "microphone": true,
  "skillLevel": "Advanced",
  "maxPlayers": 4
}
```

#### POST /api/lfg/{id}/join
Join an LFG post.

**Authentication**: Required

**Request Body**:
```json
{
  "message": "I would love to join your squad!"
}
```

### Tournaments

#### GET /api/tournaments
List tournaments with filtering.

**Authentication**: Optional

**Query Parameters**:
- `page`, `limit`: Pagination
- `gameId` (string): Filter by game
- `platform` (string): Filter by platform
- `status` (string): Filter by status (upcoming, ongoing, completed, cancelled)

#### POST /api/tournaments
Create a tournament.

**Authentication**: Required

**Request Body**:
```json
{
  "name": "Weekly Tournament",
  "description": "Weekly competitive tournament",
  "gameId": "game-id",
  "platform": "PC",
  "maxParticipants": 16,
  "entryFee": 0,
  "prizePool": 100,
  "startDate": "2024-01-15T18:00:00Z",
  "endDate": "2024-01-15T22:00:00Z",
  "rules": "Standard tournament rules apply"
}
```

#### POST /api/tournaments/{id}/join
Join a tournament.

**Authentication**: Required

### Chat System

#### GET /api/chat/rooms
List chat rooms.

**Authentication**: Optional

**Query Parameters**:
- `page`, `limit`: Pagination
- `type` (string): Filter by type (public, private, tournament)
- `gameId` (string): Filter by game

#### POST /api/chat/rooms
Create a chat room.

**Authentication**: Required

**Request Body**:
```json
{
  "name": "Fortnite Chat",
  "description": "General Fortnite discussion",
  "type": "public",
  "gameId": "game-id",
  "maxUsers": 100
}
```

#### GET /api/chat/rooms/{id}/messages
Get messages from a chat room.

**Authentication**: Required

**Query Parameters**:
- `page`, `limit`: Pagination

#### POST /api/chat/rooms/{id}/messages
Send a message to a chat room.

**Authentication**: Required

**Request Body**:
```json
{
  "content": "Hello everyone!",
  "type": "text"
}
```

### News System

#### POST /api/news/refresh
Refresh news from RSS sources.

**Authentication**: Required

**Response**:
```json
{
  "ok": true,
  "data": {
    "processedCount": 5,
    "sources": 2,
    "errors": [],
    "timestamp": "2024-01-15T10:00:00Z"
  }
}
```

## Error Codes

| Code | Description |
|------|-------------|
| `UNAUTHORIZED` | Authentication required |
| `FORBIDDEN` | Access denied |
| `NOT_FOUND` | Resource not found |
| `VALIDATION_ERROR` | Invalid input data |
| `DUPLICATE` | Resource already exists |
| `RATE_LIMIT` | Rate limit exceeded |
| `CONNECTION` | Database connection failed |
| `FOREIGN_KEY` | Invalid reference |
| `INACTIVE` | Resource is inactive |
| `FULL` | Resource is full |

## Database Scripts

```bash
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

## Testing the API

### Using curl

```bash
# Get profile
curl -H "Cookie: next-auth.session-token=your-token" \
  http://localhost:3000/api/profile

# Create LFG post
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"title":"Looking for Squad","gameId":"game-id","platform":"PC"}' \
  http://localhost:3000/api/lfg
```

### Using JavaScript/Fetch

```javascript
// Get profile
const response = await fetch('/api/profile', {
  credentials: 'include',
  headers: {
    'Cookie': 'next-auth.session-token=your-token'
  }
});
const data = await response.json();

// Create LFG post
const response = await fetch('/api/lfg', {
  method: 'POST',
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json',
    'Cookie': 'next-auth.session-token=your-token'
  },
  body: JSON.stringify({
    title: 'Looking for Squad',
    gameId: 'game-id',
    platform: 'PC'
  })
});
const data = await response.json();
```

## Development Setup

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment**:
```bash
cp env.example .env.local
# Edit .env.local with your configuration
```

3. **Set up database**:
```bash
npm run db:push
npm run db:seed
```

4. **Start development server**:
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api/`
