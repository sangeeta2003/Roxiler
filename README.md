# FullStack Intern Coding Challenge - Store Ratings

This repository contains a complete role-based store rating application.

## Stack Used

- Backend: Express.js
- Database: MySQL (via Sequelize ORM)
- Frontend: React + Vite
- Auth: JWT

## Roles Implemented

- System Administrator
- Normal User
- Store Owner

## Features Implemented

- Single login system with role-based access
- Normal user signup flow
- Password update for logged-in users
- Admin dashboard counts:
  - Total users
  - Total stores
  - Total submitted ratings
- Admin actions:
  - Add users (Admin/User/Owner)
  - Add stores (mapped to owner)
  - List/filter/sort users
  - List/filter/sort stores with average rating
  - View user details with owner rating information
- Normal user actions:
  - Search stores by name/address
  - Submit and modify ratings (1-5)
  - View own submitted rating and overall rating
- Store owner actions:
  - View average rating of owned store
  - View users who rated the store

## Validation Rules Applied

- Name: min 20, max 60
- Address: max 400
- Password: 8-16, at least one uppercase and one special character
- Email: standard format validation
- Rating: integer from 1 to 5

## Setup Instructions

## 1) Backend Setup (`/backend`)

1. Copy `.env.example` to `.env`.
2. Create a MySQL database (default: `roxiler_store_ratings`).
3. Update DB credentials in `.env`.
4. Install and run:

```bash
cd backend
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

Default admin (auto-seeded on first startup):
- Email: `admin@roxiler.com`
- Password: `Admin@123`

## 2) Frontend Setup (`/frontend`)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

Optional frontend env:
- `VITE_API_URL=http://localhost:5000/api`

## API Overview

- Auth:
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
  - `PATCH /api/auth/password`
- Admin:
  - `GET /api/admin/dashboard`
  - `POST /api/admin/users`
  - `POST /api/admin/stores`
  - `GET /api/admin/users`
  - `GET /api/admin/users/:id`
  - `GET /api/admin/stores`
- User/Owner:
  - `GET /api/stores` (normal user)
  - `POST /api/stores/:storeId/rating` (normal user)
  - `GET /api/stores/owner/dashboard` (owner)
