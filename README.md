# Event Management CRM System

## 🖌️ Figma Design

[View UI/UX Design on Figma](https://www.figma.com/file/your-figma-link-here) <!-- Replace with your actual Figma link -->

---

## 🏗️ Tech Stack & Definitions

### Backend (`crm_backend`)
- **Node.js**: JavaScript runtime for server-side logic.
- **Express.js**: Minimalist web framework for building REST APIs.
- **MongoDB**: NoSQL document database for scalable data storage.
- **Mongoose**: ODM for MongoDB, schema-based data modeling.
- **JWT (jsonwebtoken)**: Secure stateless authentication via tokens.
- **Bcrypt**: Password hashing for secure credential storage.
- **Express Validator**: Middleware for validating and sanitizing request data.
- **Helmet**: Sets HTTP headers for security best practices.
- **CORS**: Enables cross-origin resource sharing for APIs.

### Frontend (`crm_ui`)
- **React 19**: Component-based UI library for SPA development.
- **React Router 7**: Declarative routing for React apps.
- **Tailwind CSS 4**: Utility-first CSS framework for rapid UI development.
- **Vite**: Fast build tool and dev server for modern web projects.
- **FontAwesome & React Icons**: Icon libraries for UI components.
- **React DatePicker**: Date selection component for forms.

---

## 📁 Project Structure

```
Event_Management/
  ├── crm_backend/   # Node.js/Express API server
  └── crm_ui/        # React + Vite frontend
```

---

## 🚀 Features (Code-Oriented)

- **User Roles**: Representative, Client, Supplier (role-based access control).
- **JWT Auth**: Secure login, registration, and protected routes.
- **Password Security**: Bcrypt hashing, password reset endpoints.
- **Profile Management**: CRUD operations for user profiles.
- **Event CRUD**: Create, read, update, delete events via REST API.
- **Event Scheduling**: Date range, seat allocation, status tracking.
- **Role Dashboards**: Dynamic dashboards based on user role.
- **Ticket System**: Support ticket creation, assignment, and status updates.
- **API Validation**: All endpoints validated with express-validator.
- **Security**: Helmet, CORS, input sanitization, JWT middleware.

---

## ⚡ Quick Start

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

```bash
# Clone repo
git clone <repository-url>
cd Event_Management

# Backend setup
cd crm_backend
npm install
cp .env.example .env  # Create .env and set MONGO_URI, JWT_SECRET, PORT

# Frontend setup
cd ../crm_ui
npm install
```

### Running Locally

```bash
# Start backend
cd crm_backend
npm start

# Start frontend
cd ../crm_ui
npm run dev
```
- App: [http://localhost:5173](http://localhost:5173)

---

## 🛠️ API Endpoints (REST)

```http
# Auth
POST   /api/users/register      # Register user
POST   /api/users/login         # Login user
POST   /api/users/reset-password # Reset password

# Users
GET    /api/users               # List users (admin)
GET    /api/users/:id           # Get user by ID
PUT    /api/users/:id           # Update user
DELETE /api/users/:id           # Delete user

# Events
GET    /api/events              # List events
POST   /api/events              # Create event
GET    /api/events/:id          # Get event by ID
PUT    /api/events/:id          # Update event
DELETE /api/events/:id          # Delete event
```

---

## 🔒 Security

- JWT authentication middleware
- Bcrypt password hashing
- Input validation/sanitization
- Helmet HTTP headers
- CORS policy

---

## 🧑‍💻 Development

- **Lint**: `cd crm_ui && npm run lint`
- **Build**: `cd crm_ui && npm run build` (output: `dist/`)

---

## 📄 License

ISC License

---

## 👨‍💻 Contributors

- Development