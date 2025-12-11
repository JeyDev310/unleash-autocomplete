# Address Autocomplete

A production-ready autocomplete search application for Norwegian street addresses, consisting of a Node.js/TypeScript backend API and a React frontend.

## Features

- **Fast Search**: Uses trie-search for rapid retrieval of addresses
- **Minimum Query Length**: Requires at least 3 characters before providing suggestions
- **Result Limiting**: Returns up to 20 results per query
- **Type Safety**: Full TypeScript implementation for backend
- **Error Handling**: Comprehensive error handling and logging
- **Testing**: Unit and integration tests for both backend and frontend
- **Browser Support**: Works in Chrome, Firefox, and IE11
- **Security**: Includes helmet.js and CORS configuration
- **Production Ready**: Includes logging, monitoring endpoints, and error handling

## Architecture

### Backend
- **Framework**: Express.js with TypeScript
- **Search Engine**: trie-search for fast prefix matching
- **Logging**: Winston for structured logging
- **Security**: Helmet.js for security headers
- **Port**: 8080 (configurable via PORT environment variable)

### Frontend
- **Framework**: React 18
- **Build Tool**: Create React App
- **Styling**: CSS with modern design
- **Browser Compatibility**: Chrome, Firefox, IE11+

## Project Structure

```
.
├── backend/               # Backend Node.js/TypeScript application
│   ├── src/              # Backend source code
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   ├── middleware/   # Express middleware
│   │   ├── utils/        # Utilities (logger, etc.)
│   │   └── types/        # TypeScript type definitions
│   ├── adresses.json     # Address dataset
│   ├── package.json      # Backend dependencies
│   ├── tsconfig.json     # TypeScript configuration
│   └── jest.config.js    # Jest test configuration
├── frontend/             # Frontend React application
│   ├── src/
│   │   ├── components/   # React components
│   │   └── App.js        # Main app component
│   └── public/           # Static files
└── README.md            # This file
```

## Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

## Installation

### Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Build TypeScript:
```bash
npm run build
```

### Frontend

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

**Backend:**
```bash
cd backend
npm run dev
```

The API server will start on `http://localhost:8080`

**Frontend (in a new terminal):**
```bash
cd frontend
npm start
```

The React app will start on `http://localhost:3000` and automatically open in your browser.

### Production Mode

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
```

The production build will be in `frontend/build/`. You can serve it using any static file server, or integrate it with the Express backend.

## API Endpoints

### GET /search/:query

Searches for addresses matching the query.

**Parameters:**
- `query` (path parameter): Search query (URL encoded, minimum 3 characters)

**Response:**
- Status: `200 OK`
- Body: JSON array of address objects

**Example:**
```
GET http://localhost:8080/search/rod
GET http://localhost:8080/search/%C3%B8sten
```

**Response Format:**
```json
[
  {
    "city": "OSLO",
    "county": "Oslo",
    "district": "Grünerløkka",
    "municipality": "Oslo",
    "municipalityNumber": 301,
    "postNumber": 501,
    "street": "Rodeløkka Postboks 6500-6599",
    "type": "Postboksadresse",
    "typeCode": 4
  }
]
```

### GET /health

Health check endpoint for monitoring.

**Response:**
```json
{
  "status": "ok",
  "totalAddresses": 397713
}
```

## Testing

### Backend Tests

Run all tests:
```bash
cd backend
npm test
```

Run tests in watch mode:
```bash
cd backend
npm run test:watch
```

Run tests with coverage:
```bash
cd backend
npm run test:coverage
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Configuration

### Environment Variables

**Backend:**
- `PORT`: Server port (default: 8080)
- `LOG_LEVEL`: Logging level (default: 'info')
- `CORS_ORIGIN`: Allowed CORS origin (default: '*')

**Frontend:**
- `REACT_APP_API_URL`: Backend API URL (default: 'http://localhost:8080')

Create a `.env` file in the `backend` directory or in the `frontend` directory to set these values.

## Browser Compatibility

The frontend is tested and works in:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Internet Explorer 11
- ✅ Edge (latest)

## Security Considerations

- **Input Validation**: Query parameters are validated and sanitized
- **CORS**: Configurable CORS policy
- **Security Headers**: Helmet.js adds security headers
- **Error Handling**: Errors are logged but don't expose sensitive information to clients
- **Rate Limiting**: Consider adding rate limiting in production (not included due to simplicity)

## Monitoring and Logging

- **Winston Logger**: Structured logging with configurable levels
- **Health Endpoint**: `/health` for monitoring and health checks
- **Request Logging**: All requests are logged with IP and user agent

## Performance

- **Trie Search**: O(m) search complexity where m is query length
- **Debouncing**: Frontend debounces search requests (300ms delay)
- **Result Caching**: Consider adding caching in production for frequently searched terms
- **Connection Pooling**: For production, consider adding connection pooling if using a database

## Production Deployment

### Recommended Steps:

1. **Set Environment Variables**: Configure PORT, LOG_LEVEL, CORS_ORIGIN in `backend/.env`
2. **Build Frontend**: Run `cd frontend && npm run build`
3. **Serve Static Files**: Configure Express to serve the React build folder, or use a reverse proxy (nginx)
4. **Process Manager**: Use PM2 or similar to manage the Node.js process
5. **Monitoring**: Set up application monitoring (e.g., New Relic, DataDog)
6. **Rate Limiting**: Add rate limiting middleware
7. **HTTPS**: Use HTTPS in production
8. **Error Tracking**: Integrate error tracking service (e.g., Sentry)

### Example Production Server Setup

The server is already configured to serve static files in production mode. The static files from `frontend/build/` will be served automatically when `NODE_ENV=production` is set.

## Troubleshooting

### Backend won't start
- Check if port 8080 is available
- Verify `adresses.json` exists in the `backend/` directory
- Check Node.js version (should be v16+)
- Make sure you're in the `backend/` directory when running commands

### Frontend can't connect to API
- Verify backend is running on port 8080
- Check CORS configuration
- Verify `REACT_APP_API_URL` environment variable in `frontend/.env`
- Make sure you're in the `frontend/` directory when running commands

### Search returns no results
- Ensure query is at least 3 characters
- Check browser console for errors
- Verify API endpoint is accessible

## License

MIT

## Author

Created as a code sample exercise.
