# Osto Cybersecurity Backend

This is the backend server for the Osto Cybersecurity platform. It provides API endpoints for handling demo requests and other functionality.

## Features

- RESTful API for demo request submission
- MongoDB database integration
- Email notifications for new demo requests
- Input validation
- CORS support for frontend integration

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. Clone the repository
2. Navigate to the server directory
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory with the following variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/osto-cybersecurity
EMAIL_USER=your-email@example.com
EMAIL_PASS=your-email-password
FRONTEND_URL=http://localhost:3000
```

## Running the Server

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

## API Endpoints

### Demo Requests

- `POST /api/demo` - Create a new demo request
- `GET /api/demo` - Get all demo requests
- `GET /api/demo/:id` - Get a single demo request by ID
- `PATCH /api/demo/:id` - Update demo request status
- `DELETE /api/demo/:id` - Delete a demo request

## Project Structure

```
server/
├── src/
│   ├── controllers/     # Request handlers
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── utils/           # Utility functions
│   └── server.js        # Entry point
├── .env                 # Environment variables
└── package.json         # Project dependencies
```

## Connecting with Frontend

The backend is configured to work with the React frontend. Make sure the frontend is configured to send requests to the correct backend URL (default: `http://localhost:5000`).