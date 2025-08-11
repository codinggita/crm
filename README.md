# Event Management CRM System

## Overview

The Event Management CRM is a comprehensive customer relationship management system designed specifically for event management companies. This full-stack application enables efficient management of clients, suppliers, events, and tickets through an intuitive interface with robust backend functionality.

## Project Structure

The project is organized into two main components:

### Backend (`crm_backend`)

A Node.js/Express server providing RESTful API services with MongoDB integration.

### Frontend (`crm_ui`)

A modern React application built with Vite, featuring a responsive UI with Tailwind CSS.

## Technologies

### Backend

- **Node.js & Express**: Server framework
- **MongoDB**: NoSQL database for data storage
- **Mongoose**: ODM for MongoDB interaction
- **JWT**: Authentication and authorization
- **Bcrypt**: Password hashing and security
- **Express Validator**: Input validation
- **Helmet**: Security middleware
- **CORS**: Cross-origin resource sharing

### Frontend

- **React 19**: UI library
- **React Router 7**: Client-side routing
- **Tailwind CSS 4**: Utility-first CSS framework
- **Vite**: Build tool and development server
- **FontAwesome & React Icons**: Icon libraries
- **React DatePicker**: Date selection component

## Features

### User Management

- Multi-role system (Representative, Client, Supplier)
- Secure authentication with JWT
- Password management and recovery
- User profile management

### Event Management

- Create and manage events
- Track event status, location, and availability
- Date range scheduling
- Seat allocation

### Dashboard

- Role-specific dashboards
- Real-time updates
- Intuitive navigation
- Responsive design for all devices

### Ticket System

- Create and track support tickets
- Assign tickets to representatives
- Status tracking and updates

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd Event_Management/crm
   ```

2. Install backend dependencies
   ```bash
   cd crm_backend
   npm install
   ```

3. Configure environment variables
   - Create a `.env` file in the `crm_backend` directory
   - Add the following variables:
     ```
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret_key
     PORT=5000
     ```

4. Install frontend dependencies
   ```bash
   cd ../crm_ui
   npm install
   ```

### Running the Application

1. Start the backend server
   ```bash
   cd crm_backend
   npm start
   ```

2. Start the frontend development server
   ```bash
   cd crm_ui
   npm run dev
   ```

3. Access the application at `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - User login
- `POST /api/users/reset-password` - Password reset

### User Management
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create a new event
- `GET /api/events/:id` - Get event by ID
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

## Security

The application implements several security measures:

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes with middleware
- Input validation and sanitization
- HTTP security headers with Helmet

## Development

### Code Style

The project uses ESLint for code quality and style consistency. Run linting with:

```bash
cd crm_ui
npm run lint
```

### Building for Production

```bash
cd crm_ui
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## License

This project is licensed under the ISC License.

## Contributors

- Development Team