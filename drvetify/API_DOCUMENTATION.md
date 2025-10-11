# Drvetify API Documentation

## Overview

Drvetify provides a comprehensive REST API for pet management, veterinary services, and pet community features.

## Authentication & Rate Limiting

- **Authentication**: NextAuth.js session tokens required
- **Rate Limit**: 60 requests per minute per IP
- **Response Format**: Consistent `{ok, data}` JSON format

## API Endpoints

### Pet Management

#### GET /api/pets
Get user's pets with filtering.

**Authentication**: Required

**Query Parameters**:
- `page`, `limit`: Pagination
- `species`: Filter by species (Dog, Cat, Bird, etc.)

**Example**:
```bash
curl -H "Cookie: next-auth.session-token=your-token" \
  "http://localhost:3000/api/pets?species=Dog"
```

#### POST /api/pets
Create a new pet.

**Authentication**: Required

**Request Body**:
```json
{
  "name": "Buddy",
  "species": "Dog",
  "breed": "Golden Retriever",
  "sex": "Male",
  "weight": 25.5,
  "birthDate": "2020-01-15T00:00:00Z",
  "color": "Golden",
  "microchipId": "123456789",
  "medicalNotes": "Allergic to chicken",
  "image": "https://example.com/buddy.jpg"
}
```

### Vaccine Records

#### GET /api/vaccine-records
Get vaccine records.

**Authentication**: Required

**Query Parameters**:
- `page`, `limit`: Pagination
- `petId`: Filter by pet
- `dueSoon`: Filter for vaccines due soon (boolean)

**Example**:
```bash
curl -H "Cookie: next-auth.session-token=your-token" \
  "http://localhost:3000/api/vaccine-records?dueSoon=true"
```

#### POST /api/vaccine-records
Create vaccine record.

**Authentication**: Required

**Request Body**:
```json
{
  "petId": "pet-id",
  "vaccineName": "Rabies",
  "dateGiven": "2024-01-01T00:00:00Z",
  "nextDue": "2025-01-01T00:00:00Z",
  "vetName": "Dr. Smith",
  "notes": "Annual vaccination"
}
```

### Veterinary Clinics

#### GET /api/clinics
Search veterinary clinics.

**Authentication**: Optional

**Query Parameters**:
- `page`, `limit`: Pagination
- `search`: Search by clinic name
- `emergency`: Filter emergency clinics (boolean)
- `services`: Filter by services
- `latitude`, `longitude`, `radius`: Location-based search

**Example**:
```bash
curl "http://localhost:3000/api/clinics?emergency=true&latitude=40.7128&longitude=-74.0060&radius=10"
```

#### POST /api/clinics
Create clinic (admin only).

**Authentication**: Required

**Request Body**:
```json
{
  "name": "Downtown Veterinary Clinic",
  "address": "123 Main St, City, State",
  "phone": "+1-555-0123",
  "email": "info@downtownvet.com",
  "website": "https://downtownvet.com",
  "services": ["General Practice", "Emergency", "Surgery"],
  "emergency": true,
  "latitude": 40.7128,
  "longitude": -74.0060,
  "rating": 4.5
}
```

### Appointments

#### GET /api/appointments
Get pet appointments.

**Authentication**: Required

**Query Parameters**:
- `page`, `limit`: Pagination
- `petId`: Filter by pet
- `clinicId`: Filter by clinic
- `status`: Filter by status
- `upcoming`: Filter upcoming appointments (boolean)

#### POST /api/appointments
Create appointment.

**Authentication**: Required

**Request Body**:
```json
{
  "petId": "pet-id",
  "clinicId": "clinic-id",
  "appointmentType": "Checkup",
  "scheduledDate": "2024-01-20T10:00:00Z",
  "notes": "Annual checkup and vaccinations"
}
```

### Reminders

#### GET /api/reminders
Get pet reminders.

**Authentication**: Required

**Query Parameters**:
- `page`, `limit`: Pagination
- `petId`: Filter by pet
- `type`: Filter by reminder type
- `upcoming`: Filter upcoming reminders (boolean)
- `overdue`: Filter overdue reminders (boolean)

#### POST /api/reminders
Create reminder.

**Authentication**: Required

**Request Body**:
```json
{
  "petId": "pet-id",
  "type": "Vaccination",
  "title": "Rabies Vaccination Due",
  "description": "Annual rabies vaccination is due",
  "reminderDate": "2024-02-01T00:00:00Z",
  "isRecurring": true,
  "recurringInterval": "Yearly"
}
```

### Lost & Found

#### GET /api/lost-found
Search lost/found pets.

**Authentication**: Optional

**Query Parameters**:
- `page`, `limit`: Pagination
- `type`: Filter by type (Lost, Found)
- `species`: Filter by species
- `location`: Search by location
- `latitude`, `longitude`, `radius`: Location-based search

**Example**:
```bash
curl "http://localhost:3000/api/lost-found?type=Lost&species=Dog&location=Downtown"
```

#### POST /api/lost-found
Create lost/found post.

**Authentication**: Required

**Request Body**:
```json
{
  "type": "Lost",
  "petName": "Buddy",
  "species": "Dog",
  "breed": "Golden Retriever",
  "color": "Golden",
  "size": "Large",
  "description": "Friendly golden retriever, wearing blue collar",
  "location": "Central Park, NYC",
  "latitude": 40.7829,
  "longitude": -73.9654,
  "contactPhone": "+1-555-0123",
  "contactEmail": "owner@example.com",
  "images": ["https://example.com/buddy-lost.jpg"],
  "reward": 500
}
```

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

### Complete Pet Management Workflow

```bash
# 1. Create a pet
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"name":"Buddy","species":"Dog","breed":"Golden Retriever","sex":"Male"}' \
  http://localhost:3000/api/pets

# 2. Add vaccine record
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"petId":"pet-id","vaccineName":"Rabies","dateGiven":"2024-01-01T00:00:00Z"}' \
  http://localhost:3000/api/vaccine-records

# 3. Create appointment
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"petId":"pet-id","clinicId":"clinic-id","appointmentType":"Checkup","scheduledDate":"2024-01-20T10:00:00Z"}' \
  http://localhost:3000/api/appointments

# 4. Set up reminder
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=your-token" \
  -d '{"petId":"pet-id","type":"Vaccination","title":"Next Vaccination","reminderDate":"2025-01-01T00:00:00Z"}' \
  http://localhost:3000/api/reminders
```

### Location-based Clinic Search

```bash
# Find emergency clinics within 10km
curl "http://localhost:3000/api/clinics?emergency=true&latitude=40.7128&longitude=-74.0060&radius=10"
```

### Lost Pet Search

```bash
# Find lost dogs in specific area
curl "http://localhost:3000/api/lost-found?type=Lost&species=Dog&latitude=40.7829&longitude=-73.9654&radius=5"
```
