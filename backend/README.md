# Notes App Backend

A minimal Spring Boot backend for a Notes App with JWT authentication and PostgreSQL database.

## Features

- User registration and authentication with JWT
- CRUD operations for notes
- Shareable public notes via unique tokens
- Secure password hashing with BCrypt
- PostgreSQL database integration
- CORS enabled for frontend integration

## Tech Stack

- Spring Boot 3.2.0
- Java 17+
- Spring Security with JWT
- Spring Data JPA
- PostgreSQL
- Maven

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Notes (Authenticated)
- `GET /api/notes` - Get all notes of logged-in user
- `POST /api/notes` - Create a new note
- `GET /api/notes/{id}` - Get note by ID (owner only)
- `PUT /api/notes/{id}` - Update note (owner only)
- `DELETE /api/notes/{id}` - Delete note (owner only)
- `POST /api/notes/{id}/share` - Generate share token for note

### Public Access
- `GET /api/share/{token}` - Get shared note (no authentication required)

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- PostgreSQL 12+

### Database Setup
1. Install PostgreSQL
2. Create a database named `notesapp`
3. Update database credentials in `application.yml` or set environment variables

### Environment Variables
Set the following environment variables:

```bash
DATABASE_URL=jdbc:postgresql://localhost:5432/notesapp
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key_here
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

### Running the Application

1. Clone the repository
2. Navigate to the backend directory
3. Run the application:

```bash
cd backend
mvn spring-boot:run
```

The application will start on port 8080.

### Building for Production

```bash
mvn clean package
java -jar target/notes-backend-0.0.1-SNAPSHOT.jar
```

## Example API Usage

### Register User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "manasvi",
    "email": "manasvi@example.com",
    "password": "mypassword"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "manasvi",
    "password": "mypassword"
  }'
```

### Create Note
```bash
curl -X POST http://localhost:8080/api/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "My first note",
    "content": "Hello world"
  }'
```

### Share Note
```bash
curl -X POST http://localhost:8080/api/notes/{noteId}/share \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Deployment on Render

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set the following environment variables in Render:
   - `DATABASE_URL` (from Render PostgreSQL service)
   - `JWT_SECRET`
   - `CORS_ALLOWED_ORIGINS`
4. Set build command: `cd backend && mvn clean package`
5. Set start command: `cd backend && java -jar target/notes-backend-0.0.1-SNAPSHOT.jar`

## Database Schema

### Users Table
- `id` (UUID, Primary Key)
- `username` (VARCHAR, Unique)
- `email` (VARCHAR, Unique)
- `password` (VARCHAR, Hashed)

### Notes Table
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key → users.id)
- `title` (VARCHAR)
- `content` (TEXT)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)
- `share_token` (VARCHAR, Nullable, Unique)

## Security Features

- JWT tokens expire after 1 hour
- Passwords are hashed using BCrypt
- CORS configured for frontend integration
- Notes are private by default
- Only note owners can perform CRUD operations
- Shared notes accessible via unique tokens without authentication
