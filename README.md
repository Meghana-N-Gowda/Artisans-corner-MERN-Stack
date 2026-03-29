# Artisan's Corner – Multi-Vendor E-commerce Marketplace

Artisan's Corner is a premium full-stack MERN marketplace where artisans can create stores and sell handmade products. This project features a modern glassmorphism UI, secure Stripe payments, and a powerful vendor dashboard.

## 🚀 Key Features

- **Multi-Role Authentication**: Secure JWT-based login for Buyers, Vendors, and Admins.
- **Vendor Onboarding**: Seamless flow for buyers to become sellers and manage their own stores.
- **Product Management**: Vendors can create, edit, and delete products with image uploads via Cloudinary.
- **Advanced Shopping**: Product filtering by category, search functionality, and persistent cart.
- **Secure Payments**: Integrated Stripe checkout flow with real-time payment confirmation.
- **Commission System**: Automated logic for platform fees (5% commission) and vendor earnings (95%).
- **Analytics Dashboard**: Visual sales summary and performance charts for artisans.

## 🛠️ Tech Stack

- **Frontend**: React.js, React Router, Context API, Axios, Lucide React, Chart.js.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, Multer.
- **External Services**: Cloudinary (Image Hosting), Stripe (Payments).

## 📦 Getting Started

### 1. Prerequisites
- MongoDB Atlas Account
- Cloudinary Account
- Stripe Developer Account

### 2. Backend Setup
1. `cd backend`
2. `npm install`
3. Create a `.env` file based on `.env.example` and fill in your keys.
4. `npm start` (Runs on port 5000)

### 3. Frontend Setup
1. `cd frontend`
2. `npm install`
3. Update Stripe public key in `src/pages/Checkout.jsx`.
4. `npm run dev` (Runs on port 5173)

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Demo Buyer** | `buyer@example.com` | `password123` |
| **Demo Vendor**| `vendor@example.com`| `password123` |

## 🏗️ Project Structure

### Backend
- `config/`: Database and service configurations.
- `models/`: Mongoose schemas for User, Product, Order, Review.
- `controllers/`: Request handling logic.
- `routes/`: API endpoint definitions.
- `middleware/`: Auth, error, and upload handlers.

### Frontend
- `components/`: Reusable UI elements (Navbar, ProductCard).
- `pages/`: Page-level components.
- `context/`: State management for Auth and Cart.
- `services/`: API communication (Axios).

---
Created by Antigravity AI for the Web Development Internship.
