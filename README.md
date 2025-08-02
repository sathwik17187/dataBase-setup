# API Data Fetcher Backend (MERN Stack)

A Node.js backend application that fetches data from external APIs and stores it in a MongoDB database.

## Features

- Fetch data from any public API
- Store API responses in MongoDB database
- RESTful API endpoints for CRUD operations
- CORS enabled for frontend integration
- Error handling and validation
- MERN stack ready (MongoDB, Express, React, Node.js)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up MongoDB:**
   - Install MongoDB locally or use MongoDB Atlas
   - Create a `.env` file with your MongoDB connection string:
   ```bash
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/api-data-fetcher
   # Or for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/api-data-fetcher
   ```

3. **Start the server:**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Health Check
- **GET** `/health` - Check if server is running

### Data Management
- **GET** `/api/data` - Get all stored data
- **GET** `/api/data/:id` - Get specific data by ID
- **POST** `/api/fetch-and-store` - Fetch from external API and store
- **PUT** `/api/data/:id` - Update stored data
- **DELETE** `/api/data/:id` - Delete stored data

## Usage Examples

### 1. Fetch and Store Data from External API

```bash
curl -X POST http://localhost:3000/api/fetch-and-store \
  -H "Content-Type: application/json" \
  -d '{
    "apiUrl": "https://jsonplaceholder.typicode.com/posts/1",
    "title": "Sample Post",
    "description": "Fetched from JSONPlaceholder API"
  }'
```

### 2. Get All Stored Data

```bash
curl http://localhost:3000/api/data
```

### 3. Get Specific Data

```bash
curl http://localhost:3000/api/data/1
```

### 4. Update Data

```bash
curl -X PUT http://localhost:3000/api/data/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "description": "Updated description",
    "data": {"key": "value"}
  }'
```

### 5. Delete Data

```bash
curl -X DELETE http://localhost:3000/api/data/1
```

## Database Schema

The application uses MongoDB with the following collection structure:

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  data: Mixed, // Stores the API response data
  source_url: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Example APIs to Test With

- **JSONPlaceholder:** `https://jsonplaceholder.typicode.com/posts/1`
- **Random User:** `https://randomuser.me/api/`
- **Weather API:** `https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY`
- **News API:** `https://newsapi.org/v2/top-headlines?country=us&apiKey=YOUR_API_KEY`

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `400` - Bad Request (missing required fields)
- `404` - Not Found
- `500` - Internal Server Error

## Development

- The server runs on port 3000 by default
- MongoDB database: `api-data-fetcher` (created automatically)
- Use `npm run dev` for development with auto-restart
- Check `/health` endpoint to verify server status

## Dependencies

- **express** - Web framework
- **axios** - HTTP client for API requests
- **mongoose** - MongoDB ODM (Object Document Mapper)
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **body-parser** - Request body parsing
- **nodemon** - Development auto-restart (dev dependency) 