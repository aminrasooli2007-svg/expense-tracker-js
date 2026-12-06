# ExpenseFlow

A full-stack personal finance management application built with React, Node.js, Express.js, and PostgreSQL.

ExpenseFlow helps users manage their income and expenses, organize transactions, monitor their financial balance, and track their financial activity through a responsive dashboard.

## Features

- User registration and authentication
- Secure session-based authentication using HTTP-only cookies
- Create, read, update, and delete transactions
- Income and expense tracking
- Transaction categories
- Dashboard summaries
- Search and filtering
- Responsive user interface
- Dark and light theme support
- User-specific transaction data

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- JavaScript
- Lucide React

### Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- Zod validation
- bcrypt password hashing

### Security
- HTTP-only session cookies
- Password hashing
- Helmet security headers
- CORS configuration
- API rate limiting
- User-specific data access

## Project Structure

```text
expense-tracker-js/
├── backend/
│   ├── prisma/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── routes/
│       ├── services/
│       └── validators/
├── src/
│   ├── components/
│   ├── lib/
│   └── App.jsx
├── index.html
└── package.json
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/aminrasooli2007-svg/expense-tracker-js.git
cd expense-tracker-js
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
DATABASE_URL=your_postgresql_connection_string
```

Replace the database URL with your own PostgreSQL connection string.

### 4. Set up the database

```bash
npx prisma migrate deploy
npx prisma generate
```

### 5. Start the backend

```bash
npm run dev
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local frontend URL displayed by Vite.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/transactions` | Get transactions |
| POST | `/api/transactions` | Create transaction |
| PATCH | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |
| GET | `/api/health` | API health check |

## Environment Variables

Never commit `.env` files or database credentials to version control.

## License

This project is developed for learning and portfolio purposes.
