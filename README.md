User Management REST API
A backend RESTful API built with Node.js, Express, and MongoDB (using Mongoose) for managing user data. This API supports creating, reading, updating, and deleting users, with fully structured address information.

Table of Contents
Project Overview

Tech Stack & Prerequisites

Setup Instructions

Environment Variables

API Endpoints

Example Requests

Error Handling & Validation

Testing the API

License

Project Overview
This project is a User Management REST API for a dashboard application. It enables clients to perform CRUD operations on users with detailed profile information, including nested address data.

Tech Stack & Prerequisites
Node.js (v14 or above recommended)

Express.js

MongoDB (local instance or cloud)

Mongoose for MongoDB object modeling

dotenv for environment variable management

cors enabled for frontend cross-origin requests

Setup Instructions
Clone the repository

bash
git clone <your-repo-url>
cd user-management-api
Install dependencies

bash
npm install
Create a .env file

Copy the .env.example to .env and configure your database URI and port if needed.

bash
cp .env.example .env
Run MongoDB

Ensure MongoDB is running locally or update MONGO_URI in your .env with your cloud DB connection string.

Start the server

For development with live reload using nodemon (if installed):

bash
npm run dev
Or to run normally:

bash
node app.js
Environment Variables
MONGO_URI - MongoDB connection string (required)

PORT - Port to run the server (default is 5000)

Example .env content:

text
MONGO_URI=mongodb://localhost:27017/userdb
PORT=5000
API Endpoints
Method	URL	Description	Request Body Fields
GET	/api/users	Get all users	None
GET	/api/users/:id	Get a user by ID	None
POST	/api/users	Create a new user	name, email, phone, company, address (with city, zipcode, geo)
PUT	/api/users/:id	Update a user by ID	Any of the user fields (partial or full updates)
DELETE	/api/users/:id	Delete a user by ID	None
Example Requests
Create User
bash
curl -X POST http://localhost:5000/api/users \
-H "Content-Type: application/json" \
-d '{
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
}'
Get All Users
bash
curl http://localhost:5000/api/users
Get One User
bash
curl http://localhost:5000/api/users/<user_id>
Update User
bash
curl -X PUT http://localhost:5000/api/users/<user_id> \
-H "Content-Type: application/json" \
-d '{"phone": "0987654321"}'
Delete User
bash
curl -X DELETE http://localhost:5000/api/users/<user_id>
Error Handling & Validation
All API responses include appropriate HTTP status codes:

200 for success

201 for resource creation

204 for successful deletion with no content

400 for bad requests or validation errors

404 when the resource is not found

500 for server errors

Validations exist for required fields, unique email, and nested address data to protect data integrity.

Testing the API
You can test the API using tools like:

Postman: Create requests matching the endpoints and payloads described above.

curl: Use the example curl commands to interact with the API from your terminal.

If you'd like, I can also help you create a Postman collection for your project.

License
This project is licensed under the MIT License.

Would you like me to help you set up any specific section in this README further, or assist with preparing a Postman collection or testing guide?
