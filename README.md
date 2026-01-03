# Secure Task Management System  
_Backend Developer Intern Assignment_

## 📌 Overview
This project is a secure and scalable task management system where users can register, log in, and manage their own tasks.  
It demonstrates real-world backend concepts such as authentication, authorization, database security, and API integration, along with a simple frontend UI for interaction.

The backend is powered by Supabase (PostgreSQL + Auth + Row Level Security), while the frontend is built using React.

---

## 🛠️ Tech Stack

### Frontend
- React (Vite + TypeScript)
- Supabase JavaScript Client
- Basic UI components

### Backend
- Supabase (PostgreSQL)
- Supabase Auth (JWT-based authentication)
- Row Level Security (RLS) for authorization

### Database
- PostgreSQL (managed by Supabase)

---

## ✨ Features

### Authentication
- User registration with email & password
- Secure login using JWT
- Automatic password hashing handled by Supabase Auth
- Persistent sessions

### Authorization
- Row Level Security (RLS) at database level
- Users can access **only their own data**
- Unauthorized access is blocked even if frontend is bypassed

### Task Management (CRUD)
- Create tasks
- View tasks
- Update tasks
- Delete tasks

Each task is strictly owned by the authenticated user.

### Frontend UI
- Register & login screens
- Protected dashboard
- Task creation and management
- Success and error messages from backend

---

## 🗄️ Database Schema

### `tasks` Table

| Column Name | Type | Description |
|------------|------|-------------|
| id | uuid | Primary key |
| title | text | Task title |
| description | text | Task description |
| status | text | Task status (default: pending) |
| user_id | uuid | Foreign key → auth.users(id) |
| created_at | timestamp | Creation time |

### Relationships
- `tasks.user_id` → `auth.users.id`
- Cascading delete enabled

---

## 🔐 Security Implementation

- Passwords are never stored in plain text
- JWT-based stateless authentication
- Row Level Security policies enforce:
  - Users can read only their own tasks
  - Users can update only their own tasks
  - Users can delete only their own tasks
- Authorization enforced at **database level**, not just frontend

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation

Steps to Run the Project Locally
Clone the repository

git clone <repository-url>
cd task-management-app


Install dependencies

npm install

Configure environment variables

Create a .env file in the root directory and add:

VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key

Start the development server

npm run dev


Open the application

http://localhost:5173