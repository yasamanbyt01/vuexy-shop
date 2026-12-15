# Vuexy Shop

A Persian RTL e-commerce application built with **React, TypeScript, and Vite**, featuring a customer-facing storefront and an administrative dashboard.

The application communicates with a separate NestJS backend for authentication, product management, orders, and other e-commerce functionality.

## Features

### Customer Features

- User authentication and protected routes.
- Product browsing and product details.
- Shopping cart management.
- Checkout and order placement.
- Multiple delivery options.
- User profile management.
- Order history and order details.
- Favorites management.
- Address management.

### Admin Dashboard

- Product management.
- Category management.
- User management.
- Review management.
- Order management.
- Order details and status management.
- Pagination and filtering.

### Other Features

- Persian localization and RTL layout.
- Responsive interface.
- REST API integration.
- Persistent cart data using local storage.

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- CSS
- REST API integration

### Backend

- NestJS
- TypeORM
- MySQL
- MongoDB with Mongoose
- Redis
- JWT Authentication
- Swagger

## Project Structure

The project consists of two separate applications:

- **Frontend:** React + TypeScript + Vite
- **Backend:** NestJS REST API

Both applications must be running for the complete application to work locally.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (v20 or later recommended)
- npm
- MySQL
- MongoDB
- Redis

### 1. Clone the Repositories

Clone the frontend repository:

```bash
git clone https://github.com/yasamanbyt01/vuexy-shop.git
```

Clone the backend repository:

```bash
git clone https://github.com/yasamanbyt01/nest-shop-api.git
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd nest-shop-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend root directory and configure the following variables:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_DATABASE=your_database_name

MONGO_URI=your_mongodb_connection_string

REDIS_URL=redis://localhost:6379

JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your actual local database credentials and configuration.

Make sure MySQL, MongoDB, and Redis are running and that the required databases are available.

Start the backend development server:

```bash
npm run start:dev
```

The API will be available at:

http://localhost:3000

Swagger API documentation:

http://localhost:3000/api

### 3. Frontend Setup

Open a separate terminal and navigate to the frontend directory:

```bash
cd vuexy-shop
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

The application will be available at:

http://localhost:5173

### 4. Running Both Applications

For local development, both applications must be running simultaneously:

| Application | Command                   | URL                       |
| ----------- | ------------------------- | ------------------------- |
| Frontend    | `npm run dev`             | http://localhost:5173     |
| Backend     | `npm run start:dev`       | http://localhost:3000     |
| Swagger     | Available through backend | http://localhost:3000/api |

## Backend Additional Commands

Build the backend:

```bash
npm run build
```

Run the production build:

```bash
npm run start:prod
```

Run linting:

```bash
npm run lint
```

## Frontend Additional Commands

Build the frontend:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## License

This project is developed as a personal learning and portfolio project.
