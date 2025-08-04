# E-Commerce Platform

## 🚀 A Professional Full-Stack E-Commerce Solution

A modern, feature-rich e-commerce platform built with the MERN stack featuring user authentication, shopping cart, payment integration, and product management.

## ✨ Features

- **User Authentication**: Secure login/register system with JWT
- **Product Management**: Add, edit, delete products with images
- **Shopping Cart**: Persistent cart with quantity management
- **Payment Integration**: Stripe payment gateway integration
- **Order Management**: Complete order processing and tracking
- **Admin Dashboard**: Product and order management
- **Responsive Design**: Works perfectly on all devices
- **Search & Filter**: Advanced product search and filtering
- **User Reviews**: Product rating and review system
- **Wishlist**: Save favorite products

## 🛠️ Tech Stack

- **Frontend**: React.js, Bootstrap 5, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Payment**: Stripe Integration
- **Image Upload**: Multer with cloud storage
- **State Management**: React Context API

## 📁 Project Structure

```
ecommerce-platform/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   ├── utils/         # Utility functions
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── config/           # Configuration files
│   └── server.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Stripe account for payment integration
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-platform
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**
   Create a `.env` file in the server directory:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   PORT=5000
   ```

5. **Run the application**
   ```bash
   # Start backend (from server directory)
   npm run dev
   
   # Start frontend (from client directory)
   npm start
   ```

## 🎯 Key Features Implementation

### Authentication System
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes and middleware
- User roles (customer, admin)

### Product Management
- Product CRUD operations
- Image upload functionality
- Category and brand management
- Inventory tracking
- Product variants (size, color)

### Shopping Cart
- Persistent cart with localStorage
- Quantity management
- Price calculations
- Cart synchronization

### Payment Integration
- Stripe payment processing
- Secure payment flow
- Order confirmation
- Payment status tracking

### Order Management
- Order creation and tracking
- Order history
- Order status updates
- Email notifications

### User Experience
- Responsive design for all devices
- Loading states and error handling
- Intuitive navigation
- Modern UI with Bootstrap 5

## 📱 Screenshots

*[Screenshots will be added after project completion]*

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create new product
- `GET /api/products/:id` - Get single product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status

### Payment
- `POST /api/payment/create-payment-intent` - Create payment intent
- `POST /api/payment/confirm` - Confirm payment

## 🚀 Deployment

The application is ready for deployment on platforms like:
- **Frontend**: Vercel, Netlify, or GitHub Pages
- **Backend**: Heroku, Railway, or DigitalOcean
- **Database**: MongoDB Atlas
- **Payment**: Stripe (production ready)

## 📞 Contact

Created for Coding Samurai Internship Program

---

**Note**: This project demonstrates advanced web development skills including full-stack development, payment integration, and complex state management. 