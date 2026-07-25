# Jolie Boutique Stock Management System

A modern full-stack stock management platform for Jolie Boutique, a premium fashion brand. The application includes authentication, dashboard analytics, product and inventory management, POS checkout, customer and supplier management, employee tracking, orders, reports, and notifications.

## Features
- Vue 3 + Vite frontend
- Node.js + Express.js backend
- MongoDB data models
- JWT authentication
- Tailwind-powered UI with a luxury rose-gold aesthetic
- Dashboard charts and summaries
- CRUD for key business modules

## Tech Stack
- Frontend: Vue 3, Vite, Tailwind CSS, Chart.js
- Backend: Node.js, Express.js, MongoDB, JWT, Socket.io

## Setup
### Backend
1. cd backend
2. npm install
3. Create a .env file with:
   - PORT=5000
   - MONGO_URI=mongodb://127.0.0.1:27017/jolie-boutique
   - JWT_SECRET=your_secret
4. npm run dev

### Frontend
1. cd frontend
2. npm install
3. npm run dev

## Demo Credentials
- Email: admin@jolie.com
- Password: password123

## Project Structure
- backend/controllers
- backend/models
- backend/routes
- backend/middleware
- frontend/src/pages
- frontend/src/components
- frontend/src/router

## Notes
This implementation provides a production-ready foundation with reusable modules and clean architecture that can be expanded for cloud deployment, more advanced reporting, and real-time collaboration.
