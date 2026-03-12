# My App — Full Stack Auth

A full stack sign in / sign up application built with React, Node.js, and MySQL.

## Tech Stack

**Frontend**
- React + TypeScript
- Tailwind CSS
- Vite

**Backend**
- Node.js + Express
- TypeScript
- MySQL2

**Database**
- MySQL (via XAMPP)

---

## Project Structure

```
my-app/
├── src/
│   ├── components/
│   │   ├── SignIn.tsx
│   │   └── SignUp.tsx
│   ├── App.tsx
│   └── index.css
├── my-backend/
│   └── src/
│       └── index.ts
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js installed
- XAMPP installed with MySQL running

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/my-app.git
cd my-app
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd my-backend
npm install
```

### 4. Set up the database

- Open XAMPP and start MySQL
- Go to `http://localhost/phpmyadmin`
- Create a database called `myapp`
- Run this SQL query:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. Run the backend

```bash
cd my-backend
npx ts-node src/index.ts
```

Server runs on `http://localhost:3000`

### 6. Run the frontend

Open a new terminal:

```bash
cd my-app
npm run dev
```

App runs on `http://localhost:5173`

---

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/signup | Create a new user |
| POST | /api/signin | Sign in an existing user |

---

## Notes

- Passwords are currently stored as plain text. In production, use `bcrypt` to hash passwords.
- This project is for learning purposes only.
- <img width="578" height="578" alt="Screenshot (618)" src="https://github.com/user-attachments/assets/391f8330-a194-4334-912e-d77d62189bdc" />
