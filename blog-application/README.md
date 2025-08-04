# Advanced Blog Application

## 🚀 A Professional Full-Stack Blog Platform

A modern, responsive blog application built with the MERN stack featuring user authentication, rich text editing, and a beautiful UI.

## ✨ Features

- **User Authentication**: Secure login/register system with JWT
- **Rich Text Editor**: Create beautiful blog posts with formatting
- **CRUD Operations**: Create, read, update, and delete blog posts
- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Beautiful Bootstrap 5 design
- **Search & Filter**: Find posts easily
- **User Profiles**: Personal dashboard for each user
- **Comments System**: Interactive commenting on posts

## 🛠️ Tech Stack

- **Frontend**: React.js, Bootstrap 5, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Rich Text Editor**: React Quill

## 📁 Project Structure

```
blog-application/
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
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog-application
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

### Blog Post Management
- Rich text editor for creating posts
- Image upload functionality
- Categories and tags
- Search and filter capabilities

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

### Blog Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `GET /api/posts/:id` - Get single post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

## 🚀 Deployment

The application is ready for deployment on platforms like:
- **Frontend**: Vercel, Netlify, or GitHub Pages
- **Backend**: Heroku, Railway, or DigitalOcean
- **Database**: MongoDB Atlas

## 📞 Contact

Created for Coding Samurai Internship Program

---

**Note**: This project demonstrates advanced web development skills including full-stack development, database management, and modern UI/UX design. 