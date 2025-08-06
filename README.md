User Management REST API
A simple backend REST API built with Node.js, Express, and MongoDB for managing users with CRUD operations.

Setup
Clone the repo and navigate into it:

bash
git clone <your-repo-url>
cd user-management-api
Install dependencies:

bash
npm install
Create .env from .env.example and set your MongoDB URI.

Start MongoDB and then run the server:

bash
npm run dev
API Endpoints
GET /api/users — Get all users

GET /api/users/:id — Get user by ID

POST /api/users — Create new user

PUT /api/users/:id — Update user

DELETE /api/users/:id — Delete user

Example Create User Request (JSON body)
json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "company": "Example Corp",
  "address": {
    "city": "New York",
    "zipcode": "10001",
    "geo": {
      "lat": "40.7128",
      "lng": "-74.0060"
    }
  }
}
Notes
Uses proper HTTP status codes for success and error cases.

Validates required fields and unique emails.

CORS enabled for frontend integration.
