# Real-Time Expense Analytics Dashboard

A full-stack MERN application for tracking and visualizing expenses in real-time using Socket.IO and Chart.js.

## Features
- Real-time expense updates across all connected clients via Socket.IO (< 1s latency)
- Interactive charts — Doughnut (category breakdown) and Bar (monthly trend) using Chart.js
- Filter expenses by category and date range
- REST API with full CRUD operations
- MongoDB aggregation for analytics

## Tech Stack
- **Frontend:** ReactJS, Chart.js, react-chartjs-2, Socket.IO Client
- **Backend:** Node.js, Express.js, Socket.IO, Mongoose
- **Database:** MongoDB

## Getting Started

### Backend
```bash
cd backend
npm install
cp .env.example .env   # Add your MongoDB URI
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm start
```

App runs at `http://localhost:3000`

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/expenses | Get all expenses (supports ?category & ?startDate & ?endDate) |
| GET | /api/expenses/analytics | Get aggregated analytics |
| POST | /api/expenses | Create new expense |
| PUT | /api/expenses/:id | Update expense |
| DELETE | /api/expenses/:id | Delete expense |

## Socket Events
| Event | Trigger |
|-------|---------|
| `expense:new` | New expense added |
| `expense:updated` | Expense updated |
| `expense:deleted` | Expense deleted |
