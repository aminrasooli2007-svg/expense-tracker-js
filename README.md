# ExpenseFlow — Personal Finance Tracker

A modern, responsive personal finance application built with React and Supabase. ExpenseFlow enables users to manage income and expenses, organize transactions, monitor their financial balance, and keep their financial records organized through an intuitive dashboard.

## 🌐 Live Demo

**[Launch ExpenseFlow](https://expense-tracker-p0udn7cdw-amin-rasooli-2007.vercel.app/)**

![ExpenseFlow Screenshot](Exp.png)

## ✨ Features

### 🔐 Authentication
- User registration with email and password
- Secure login and logout with Supabase Auth
- Email confirmation
- Individual user accounts
- Authentication session management

### 💰 Transaction Management
- Create income and expense transactions
- Edit existing transactions
- Delete transactions with confirmation
- Organize transactions by category
- Track transaction dates and amounts
- Automatically calculate income, expenses, and balance

### 🔎 Search & Filtering
- Search transactions by title
- Filter transactions by type
- Filter transactions by category
- Combine search and filtering options

### 📊 Financial Dashboard
- Total income overview
- Total expenses overview
- Current balance
- Transaction summaries
- Recent transactions
- Expense category breakdown

### ⚙️ Settings & Notifications
- Customize the display name
- Select a preferred currency
- Switch between light and dark themes
- Receive transaction notifications
- View notification history

### 📱 User Experience
- Responsive, mobile-friendly interface
- Interactive components and confirmation modals
- Clear empty states
- Lucide icons
- Consistent styling and intuitive navigation

### ☁️ Database & Access Control
- Supabase authentication
- PostgreSQL database integration
- Cloud-based transaction storage
- Row Level Security (RLS) policies
- User-specific transaction access
- Persistent transaction data across page refreshes

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| JavaScript | Application logic and interactivity |
| Vite | Development server and build tooling |
| CSS3 | Styling and responsive layouts |
| Supabase Auth | Authentication and session management |
| Supabase PostgreSQL | Persistent transaction storage |
| PostgreSQL RLS | Database-level access control |
| Lucide React | Interface icons |
| Vercel | Deployment and hosting |

## 🏗️ Architecture

ExpenseFlow uses React for the frontend and Supabase as its backend service.

Supabase Auth manages user authentication, while PostgreSQL stores transaction records. Row Level Security policies restrict database operations to records belonging to the authenticated user.

The application communicates with Supabase through its JavaScript client, without requiring a separately hosted custom backend server.

## 📁 Project Structure

```text
expense-tracker-js/
├── public/
├── src/
│   ├── components/
│   ├── lib/
│   │   └── supabase.js
│   ├── App.jsx
│   ├── global.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase account and project

### 1. Clone the Repository

```bash
git clone https://github.com/aminrasooli2007-svg/expense-tracker-js.git
```

### 2. Navigate to the Project Directory

```bash
cd expense-tracker-js
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Replace the placeholders with your own Supabase project URL and publishable key.

Make sure the Supabase `transactions` table and its Row Level Security policies are configured before running the application.

**Security:** Never place a Supabase secret key in frontend code or commit private environment files to version control. Keep `.env.local` out of Git.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🗄️ Database

ExpenseFlow uses Supabase PostgreSQL to store transaction records.

The `transactions` table includes:

- `id` — unique transaction identifier
- `user_id` — associated authenticated user
- `title` — transaction description
- `amount` — transaction amount
- `type` — income or expense
- `category` — transaction category
- `date` — transaction date
- `created_at` — record creation timestamp

Row Level Security policies control access to transaction records based on the authenticated user's ID.

## 📌 Project Status

**Core Features Implemented**

Authentication, transaction management, database integration, and the primary dashboard features have been implemented and tested. Further improvements are planned.

## 🎯 Future Improvements

- Financial charts and visual analytics
- Export transactions to CSV
- Recurring transactions
- Advanced financial reports
- Profile picture uploads and account profile management
- Cloud synchronization for additional user preferences
- Additional accessibility and usability improvements

## 👨‍💻 Author

**Amin Rasooli**

Frontend Developer | Software Engineering Student

- **GitHub:** [aminrasooli2007-svg](https://github.com/aminrasooli2007-svg)
- **LinkedIn:** [Amin Rasooli](https://www.linkedin.com/in/amin-rasooli-8325b4408)

## 📄 About

ExpenseFlow is a portfolio project built to demonstrate practical skills in React development, authentication, PostgreSQL integration, database access control, and responsive user interface design.
