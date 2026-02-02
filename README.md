# Event Organiser API

A RESTful CRUD backend for managing events built with Node.js, Express, TypeScript, and MongoDB.

## Features

- **CRUD Operations** - Create, Read, Update, Delete events
- **Search** - Search events by title or description
- **Filter** - Filter by category, active status, date range
- **Sort** - Sort by any field (ascending/descending)
- **Validation** - Input validation with meaningful error messages
- **Error Handling** - Centralized error handling

## Tech Stack

- Node.js + Express.js
- TypeScript
- MongoDB + Mongoose

## Project Structure

```
src/
├── controllers/    # HTTP request handlers
├── models/         # Mongoose schemas
├── routes/         # API routes
├── services/       # Business logic
├── utils/          # Utilities (error handling)
├── app.ts          # Express configuration
└── server.ts       # Entry point
```

## Setup & Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   Create `.env` file:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/event-organiser
   ```

3. **Run the server**
   ```bash
   npm run dev
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | Get all events |
| POST | `/api/events` | Create event |
| GET | `/api/events/:id` | Get single event |
| PUT | `/api/events/:id` | Update event |
| DELETE | `/api/events/:id` | Delete event |

### Query Parameters

- `search` - Search by title/description
- `category` - Filter by category
- `isActive` - Filter by active status
- `sortBy` - Field to sort by
- `sortOrder` - `asc` or `desc`

### Categories

`conference`, `workshop`, `seminar`, `meetup`, `webinar`, `party`, `other`

## Sample Request

```json
POST /api/events
{
  "title": "Tech Conference",
  "description": "Annual technology conference",
  "date": "2026-03-15T10:00:00.000Z",
  "location": "Bangalore",
  "category": "conference",
  "organizer": "TechHub",
  "capacity": 500
}
```
