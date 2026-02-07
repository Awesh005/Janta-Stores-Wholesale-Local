
# Janta Stores - Wholesale Business Platform

A professional full-stack platform for Janta Stores, Dhanbad.

## Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS, Lucide Icons, Recharts
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **AI**: Google Gemini API for business assistance
- **Auth**: JWT (JSON Web Tokens)

## Project Structure
```text
.
├── server/             # Node.js + Express Backend
│   ├── config/         # Database and app configuration
│   ├── controllers/    # Route handler logic
│   ├── models/         # Mongoose schemas (MongoDB)
│   ├── routes/         # API endpoint definitions
│   └── middleware/     # Auth and error middleware
├── components/         # Reusable React components
├── pages/              # React page views
├── services/           # API and AI service layers
├── hooks/              # Custom React hooks
├── App.tsx             # Main React entry
└── constants.ts        # Shared business constants
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account or local instance
- Google Gemini API Key

### Installation
1. Clone the repository.
2. Install dependencies: `npm install` (Root and Server).
3. Set up environment variables in a `.env` file (see `.env.example`).
4. Start the backend: `npm run server`
5. Start the frontend: `npm run dev`
