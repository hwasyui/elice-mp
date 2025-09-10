# Elice MP1 – Learning Resource Backend API

> **Disclaimer:**  
> This submission only includes the backend API. Due to time constraints and late notice (see note below), the frontend and full-stack integration are not included. The backend is fully functional, well-documented, and ready for integration with any frontend.  
> **Future Development:** Divide it into several microservices and can be extended to use Kafka for real-time data streaming, aligning with modern scalable backend practices (something I am currently working on in my current company).

---

## Note to Reviewer

Unfortunately, I checked the challenge email late Tuesday evening and had important commitments from 7am-5pm Wednesday. I was only able to complete the backend portion. I hope my submission can still be considered as an Intern, Part-Time, or Fulltime. If it is not possible for this position, I hope I can still register for other position in the future. Thank you for your understanding! 😅
---

## Project Overview

This backend API powers a learning platform where students can:
- Search for educational resources (integrated with an external API)
- Save and manage their favorite content
- Track their learning progress

The API is RESTful, secure, and ready for production use.

---

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture Overview](#architecture-overview)
- [API Design Philosophy](#api-design-philosophy)
- [External API Integration](#external-api-integration)
- [Performance & Scalability](#performance--scalability)
- [Security Considerations](#security-considerations)
- [Setup Instructions](#setup-instructions)
- [Swagger API Docs](#swagger-api-docs)
- [Critical Analysis](#critical-analysis)
- [Future Improvements](#future-improvements)

---

## Features

- **User Authentication:** JWT-based session management
- **Resource Discovery:** Search and fetch learning resources via external APIs
- **Personal Library:** Save, remove, and list favorite resources
- **Progress Tracking:** Track which resources have been completed
- **API Documentation:** Swagger UI for easy exploration and testing

---

## Technology Stack

| Layer      | Choice         | Rationale                                                                                   | Alternatives Considered         |
|------------|---------------|---------------------------------------------------------------------------------------------|---------------------------------|
| Backend    | Node.js (Express) | Fast prototyping, async-friendly, large ecosystem, easy integration with JS frontends         | Python (Flask/FastAPI), Go      |
| Database   | MongoDB (Mongoose) | Flexible schema, easy to scale, JSON-like docs, fits resource-centric data well               | PostgreSQL, MySQL, SQLite       |
| Auth       | JWT           | Stateless, scalable, widely supported                                                        | Session cookies, OAuth          |
| Docs       | Swagger (OpenAPI) | Industry standard, interactive, auto-generated from code                                    | Postman, Redoc                  |
| External API | Google Books API and YouTube API | Chosen for rich educational content, free and easy integration                                    | Other APIs (Khan Academy, etc.) |

---

## Architecture Overview

- **Express.js** REST API with modular routing (`routes/`)
- **Controllers** handle business logic (`controllers/`)
- **Models** define MongoDB schemas (`models/`)
- **Middleware** for authentication, validation, and error handling (`middleware/`)
- **External API integration** via utility functions (`utils/externalApis.js`)
- **Swagger** auto-docs (`utils/swagger.js`)

**System Flow:**
1. User authenticates (register/login)
2. User searches for resources (calls external API)
3. User saves resources to their library (persisted in MongoDB)
4. User can mark resources as completed
5. User can see their learning streak and badge, customized depending on their daily activities
6. All endpoints are documented and testable via Swagger UI

---

## API Design Philosophy

- **RESTful:** Clear, resource-oriented endpoints (`/auth`, `/resources`, `/library`, etc.)
- **Separation of Concerns:** Controllers, models, and routes are modular
- **Validation:** All inputs validated via middleware
- **Error Handling:** Centralized error handler for consistent responses
- **External API Integration:** Abstracted in utility layer for easy swapping/testing
- **Authentication:** JWT tokens required for all user-specific endpoints

**Endpoint Structure Example:**
- `POST /auth/register` – Register new user
- `POST /auth/login` – Login and receive JWT
- `GET /resources` – Search resources (external API)
- `POST /library/save` – Save resource to user library
- `GET /library` – List saved resources
- `PATCH /library/:id` – Update progress

---

## External API Integration

- **API Used:** Google Books API and YouTube API
- **Why:** Rich educational content, free, and easy to parse responses
- **Integration:** All external calls are wrapped in `utils/externalApis.js`
- **Error Handling:**  
  - All failures (timeouts, rate limits, invalid responses) are caught and returned as user-friendly errors

---

## Performance & Scalability

- **Stateless API:** Scales horizontally (add more servers)
- **Database:** MongoDB can shard/replicate for high load
- **API Calls:** Batched and cached where possible 
- **Bottlenecks:**  
  - External API latency (mitigated by caching)
  - MongoDB write throughput (can scale with clusters)
- **Optimizations:**  
  - Only fetch/store necessary fields
  - Use indexes on user/resource IDs

---

## Security Considerations

- **API Keys:** Stored in `/backend/.env` (see `.gitignore`)
- **User Data:** Passwords hashed with bcrypt
- **JWT:** Short-lived tokens, refresh strategy possible
- **Validation:** All inputs sanitized and validated
- **CORS:** Configurable for frontend integration

---

## Setup Instructions

1. **Clone the repo:**
   ```sh
   git clone https://github.com/hwasyui/elice-mp1.git
   cd elice-mp1/backend
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Configure environment:**
   - Create an `.env` file
   - Copy this and set your environment:
     NODE_ENV=development
     PORT=5000
     MONGO_URI=
     JWT_SECRET=
     JWT_EXPIRE=7d
     GOOGLE_API_KEY=
     GEMINI_API_KEY=

4. **Run the server:**
   ```sh
   npm start
   ```
   The server runs on `http://localhost:5000`.

---

## Swagger API Docs

- **Access the interactive API docs at:**  
  [http://localhost:5000/api/docs](http://localhost:5000/api/docs)

- **Walkthrough:**
  1. Open the link above in your browser
  2. Explore all endpoints, see required parameters, and try out requests with the sample data
  3. Authenticate via`/auth/signup` or `/auth/login` to get a JWT, then use the "Authorize" button to test protected endpoints

---

## Critical Analysis

**What works well:**
- Modular, maintainable codebase
- Secure authentication and validation
- Easy to extend with new features or external APIs
- Ready for frontend integration

**Limitations:**
- No frontend (due to time constraints)
- No caching layer yet (could improve performance)
- No rate limiting (future improvement)
- No real-time updates (webhooks/Kafka planned for future)

**Next Improvements:**
- Add frontend (React)
- Implement Redis caching for external API responses
- Add API rate limiting and analytics
- Migrate to microservices (split auth, resources, library)
- Integrate Kafka for real-time data streaming and analytics

---

## Future Improvements

- **Microservices:** Split into separate services for auth, resources, and user library
- **Kafka Integration:** Enable real-time data streaming and analytics
- **GraphQL Layer:** Add GraphQL endpoint for flexible queries
- **API Versioning:** Support multiple API versions for backward compatibility

---

## Contact

For questions or feedback, please email me at angelicasutiwhiharto@gmail.com
