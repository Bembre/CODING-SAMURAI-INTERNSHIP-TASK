# Real-Time Chat Application

## 🚀 A Professional Real-Time Communication Platform

A modern, real-time chat application built with the MERN stack featuring WebSocket technology, user authentication, and a beautiful interface.

## ✨ Features

- **Real-Time Messaging**: Instant message delivery using Socket.io
- **User Authentication**: Secure login/register system with JWT
- **Multiple Chat Rooms**: Create and join different chat rooms
- **User Profiles**: Personal profiles with avatars and status
- **Message History**: Persistent message storage and retrieval
- **Typing Indicators**: See when users are typing
- **Online Status**: Real-time online/offline status
- **File Sharing**: Share images and documents
- **Emoji Support**: Rich emoji integration
- **Message Reactions**: React to messages with emojis
- **Push Notifications**: Browser notifications for new messages
- **Responsive Design**: Works perfectly on all devices

## 🛠️ Tech Stack

- **Frontend**: React.js, Socket.io-client
- **Backend**: Node.js, Express.js, Socket.io
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Real-Time**: Socket.io for WebSocket connections
- **Styling**: Bootstrap 5, Custom CSS
- **File Upload**: Multer for file handling
- **Deployment**: Ready for Heroku, Railway, or DigitalOcean

## 📁 Project Structure

```
chat-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatRoom.js
│   │   │   ├── MessageList.js
│   │   │   ├── MessageInput.js
│   │   │   ├── UserList.js
│   │   │   ├── RoomList.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Profile.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── ChatContext.js
│   │   ├── hooks/
│   │   │   └── useSocket.js
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/
│   │   ├── User.js
│   │   ├── Message.js
│   │   └── Room.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── messages.js
│   │   └── rooms.js
│   ├── middleware/
│   │   └── auth.js
│   ├── socket/
│   │   └── chatHandler.js
│   ├── server.js
│   └── package.json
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
   cd chat-app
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

### Real-Time Communication
- WebSocket connections using Socket.io
- Instant message delivery
- Typing indicators
- Online status updates
- Room-based messaging

### User Management
- JWT-based authentication
- User registration and login
- Profile management with avatars
- Online/offline status tracking

### Chat Functionality
- Create and join chat rooms
- Send text messages with timestamps
- File sharing (images, documents)
- Message reactions with emojis
- Message history persistence

### Advanced Features
- Push notifications for new messages
- Message search functionality
- User blocking and muting
- Message editing and deletion
- Read receipts

## 📱 Features Included

1. **Authentication**: Secure user registration and login
2. **Real-Time Messaging**: Instant message delivery
3. **Chat Rooms**: Create and join different rooms
4. **User Profiles**: Customizable user profiles
5. **File Sharing**: Upload and share files
6. **Emoji Support**: Rich emoji integration
7. **Typing Indicators**: See when users are typing
8. **Online Status**: Real-time online/offline status
9. **Message History**: Persistent message storage
10. **Push Notifications**: Browser notifications
11. **Responsive Design**: Mobile-friendly interface
12. **Dark Mode**: Toggle between themes

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Messages
- `GET /api/messages/:roomId` - Get room messages
- `POST /api/messages` - Send new message
- `PUT /api/messages/:id` - Edit message
- `DELETE /api/messages/:id` - Delete message

### Rooms
- `GET /api/rooms` - Get all rooms
- `POST /api/rooms` - Create new room
- `GET /api/rooms/:id` - Get room details

## 🚀 Deployment

The application is ready for deployment on:
- **Frontend**: Vercel, Netlify, or GitHub Pages
- **Backend**: Heroku, Railway, or DigitalOcean
- **Database**: MongoDB Atlas

## 📞 Contact

Created for Coding Samurai Internship Program

---

**Note**: This chat application demonstrates advanced full-stack development skills including real-time communication, user management, and modern web technologies. 