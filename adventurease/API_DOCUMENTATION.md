# Adventurease API Documentation

## Overview

Adventurease provides a comprehensive REST API for outdoor adventure planning, trail management, and adventure community features.

## Authentication & Rate Limiting

- **Authentication**: NextAuth.js session tokens required
- **Rate Limit**: 60 requests per minute per IP
- **Response Format**: Consistent `{ok, data}` JSON format

## API Endpoints

### Regions Management

#### GET /api/regions
List adventure regions with filtering.

**Authentication**: Optional

**Query Parameters**:
- `page`, `limit`: Pagination
- `search`: Search by region name
- `country`: Filter by country
- `state`: Filter by state
- `latitude`, `longitude`, `radius`: Location-based search

**Example**:
```bash
curl "http://localhost:3000/api/regions?country=USA&state=California"
```

#### POST /api/regions
Create region (admin only).

**Authentication**: Required

**Request Body**:
```json
{
  "name": "Yosemite National Park",
  "description": "Famous national park with granite cliffs and waterfalls",
  "country": "USA",
  "state": "California",
  "latitude": 37.8651,
  "longitude": -119.5383,
  "imageUrl": "https://example.com/yosemite.jpg"
}
```

### Trails Management

#### GET /api/trails
List trails with filtering.

**Authentication**: Optional

**Query Parameters**:
- `page`, `limit`: Pagination
- `search`: Search by trail name
- `regionId`: Filter by region
- `difficulty`: Filter by difficulty (Easy, Moderate, Hard, Expert)
- `trailType`: Filter by type (Hiking, Cycling, Running, Multi-use)
- `minLength`, `maxLength`: Filter by length range
- `latitude`, `longitude`, `radius`: Location-based search

**Example**:
```bash
curl "http://localhost:3000/api/trails?difficulty=Moderate&trailType=Hiking&minLength=5&maxLength=15"
```

#### POST /api/trails
Create trail.

**Authentication**: Required

**Request Body**:
```json
{
  "name": "Half Dome Trail",
  "description": "Challenging trail to the iconic Half Dome summit",
  "regionId": "region-id",
  "difficulty": "Hard",
  "length": 14.2,
  "elevationGain": 1440,
  "estimatedTime": 10,
  "trailType": "Hiking",
  "surfaceType": "Rocky",
  "features": ["Summit", "Views", "Wildlife"],
  "startLatitude": 37.7465,
  "startLongitude": -119.5332,
  "endLatitude": 37.7459,
  "endLongitude": -119.5330,
  "images": ["https://example.com/half-dome.jpg"],
  "isLoop": false
}
```

#### GET /api/trails/{id}
Get detailed trail information.

**Authentication**: Optional

**Response includes**:
- Trail details
- Region information
- Recent trips
- Recent comments
- Statistics

#### PUT /api/trails/{id}
Update trail (admin only).

**Authentication**: Required

#### DELETE /api/trails/{id}
Delete trail (admin only).

**Authentication**: Required

### GPX File Management

#### POST /api/gpx/upload
Upload GPX file for trail.

**Authentication**: Required

**Request Body**:
```json
{
  "trailId": "trail-id",
  "gpxData": "base64-encoded-gpx-data",
  "fileName": "half-dome-track.gpx"
}
```

**Response**:
```json
{
  "ok": true,
  "data": {
    "id": "gpx-id",
    "trailId": "trail-id",
    "fileName": "half-dome-track.gpx",
    "fileSize": 15420,
    "uploadedBy": "user-id",
    "waypoints": [...],
    "elevationProfile": [...],
    "totalDistance": 14.2,
    "totalElevationGain": 1440,
    "uploadedAt": "2024-01-15T10:00:00Z"
  }
}
```

### Adventure Trips

#### GET /api/trips
List adventure trips.

**Authentication**: Required

**Query Parameters**:
- `page`, `limit`: Pagination
- `trailId`: Filter by trail
- `difficulty`: Filter by difficulty
- `startDate`, `endDate`: Filter by date range
- `isPublic`: Filter public/private trips
- `upcoming`: Filter upcoming trips (boolean)

**Example**:
```bash
curl -H "Cookie: next-auth.session-token=your-token" \
  "http://localhost:3000/api/trips?upcoming=true&difficulty=Moderate"
```

#### POST /api/trips
Create adventure trip.

**Authentication**: Required

**Request Body**:
```json
{
  "trailId": "trail-id",
  "title": "Weekend Hiking Adventure",
  "description": "Join us for a challenging hike to Half Dome",
  "startDate": "2024-02-15T08:00:00Z",
  "endDate": "2024-02-15T18:00:00Z",
  "difficulty": "Hard",
  "groupSize": 1,
  "maxGroupSize": 8,
  "isPublic": true,
  "requirements": ["Good fitness level", "Proper hiking gear"],
  "gear": ["Hiking boots", "Water bottles", "First aid kit", "Headlamp"],
  "images": ["https://example.com/adventure.jpg"]
}
```

### Adventure Checklists

#### GET /api/checklists
Get adventure checklists.

**Authentication**: Required

**Query Parameters**:
- `page`, `limit`: Pagination
- `tripId`: Filter by trip
- `category`: Filter by category (Gear, Food, Safety, Navigation, First Aid, Other)

#### POST /api/checklists
Create checklist for trip.

**Authentication**: Required

**Request Body**:
```json
{
  "tripId": "trip-id",
  "name": "Hiking Gear Checklist",
  "description": "Essential gear for hiking trip",
  "category": "Gear",
  "items": [
    {
      "name": "Hiking boots",
      "isRequired": true,
      "quantity": 1,
      "notes": "Waterproof preferred"
    },
    {
      "name": "Water bottles",
      "isRequired": true,
      "quantity": 2,
      "notes": "At least 2 liters total"
    },
    {
      "name": "First aid kit",
      "isRequired": true,
      "quantity": 1,
      "notes": "Basic first aid supplies"
    }
  ]
}
```

### Adventure Comments & Reviews

#### GET /api/comments
Get trail/trip comments and reviews.

**Authentication**: Required

**Query Parameters**:
- `page`, `limit`: Pagination
- `trailId`: Filter by trail
- `tripId`: Filter by trip
- `rating`: Filter by rating (1-5)

**Example**:
```bash
curl -H "Cookie: next-auth.session-token=your-token" \
  "http://localhost:3000/api/comments?trailId=trail-id&rating=5"
```

#### POST /api/comments
Create trail/trip comment or review.

**Authentication**: Required

**Request Body**:
```json
{
  "trailId": "trail-id",
  "content": "Amazing trail with incredible views! Highly recommend for experienced hikers.",
  "rating": 5,
  "images": ["https://example.com/trail-photo.jpg"]
}
```

**Note**: Either `trailId` or `tripId` must be provided.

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

## Example Usage

### Complete Adventure Planning Workflow

```bash
# 1. Find a region
curl "http://localhost:3000/api/regions?country=USA&state=California"

# 2. Find trails in the region
curl "http://localhost:3000/api/trails?regionId=region-id&difficulty=Moderate"

# 3. Get detailed trail information
curl "http://localhost:3000/api/trails/trail-id"

# 4. Create an adventure trip
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"trailId":"trail-id","title":"Weekend Adventure","startDate":"2024-02-15T08:00:00Z","isPublic":true}' \
  http://localhost:3000/api/trips

# 5. Create a gear checklist
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"tripId":"trip-id","name":"Gear Checklist","category":"Gear","items":[{"name":"Hiking boots","isRequired":true,"quantity":1}]}' \
  http://localhost:3000/api/checklists

# 6. Upload GPX track
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"trailId":"trail-id","gpxData":"base64-data","fileName":"trail-track.gpx"}' \
  http://localhost:3000/api/gpx/upload

# 7. Leave a review
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"trailId":"trail-id","content":"Amazing trail!","rating":5}' \
  http://localhost:3000/api/comments
```

### Location-based Trail Search

```bash
# Find trails within 50km of coordinates
curl "http://localhost:3000/api/trails?latitude=37.8651&longitude=-119.5383&radius=50"
```

### Adventure Discovery

```bash
# Find upcoming public trips
curl -H "Cookie: next-auth.session-token=your-token" \
  "http://localhost:3000/api/trips?upcoming=true&isPublic=true"

# Find trails by difficulty and type
curl "http://localhost:3000/api/trails?difficulty=Easy&trailType=Hiking&minLength=2&maxLength=8"
```
