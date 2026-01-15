# Lead Management Dashboard

A full-stack CRM-style dashboard built with React, Node.js, Express, and MongoDB.

## Repository
[https://github.com/Mridul-Tilwaliya/Lead-Management-App](https://github.com/Mridul-Tilwaliya/Lead-Management-App)

## Features

- **Lead Management**: Create, read, update, and delete leads.
- **Advanced Search**: Search leads by name, email, or company.
- **Filtering**: Filter leads by status, source, and priority.
- **Sorting**: Sort leads by various fields.
- **Pagination**: Efficiently browse through thousands of leads.
- **Analytics**: Dashboard with key metrics and visualization (Leads by Stage).
- **Authentication**: Basic admin login system.
- **Mobile Responsive**: Fully responsive UI using Material UI.

## Tech Stack

- **Frontend**: React, Vite, Material UI, Recharts, Axios
- **Backend**: Node.js, Express, Mongoose
- **Database**: MongoDB (Atlas)

## Setup Instructions

### 1. Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder with the following content:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
4. Seed the database with dummy data:
   ```bash
   npm run seed
   # Or run manually: node seeder.js
   ```
5. Start the server:
   ```bash
   npm start
   # Or for development: npm run dev
   ```

### 2. Frontend Setup

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/leads`: Fetch leads (supports `page`, `limit`, `search`, `status`, `sort`).
- `GET /api/leads/:id`: Get single lead details.
- `POST /api/leads`: Create a new lead.
- `PUT /api/leads/:id`: Update a lead.
- `DELETE /api/leads/:id`: Delete a lead.
- `GET /api/leads/analytics`: Get dashboard metrics.
- `POST /api/auth/login`: Admin login.

## Demo Credentials

- **Email**: `admin@example.com`
- **Password**: `admin123`
