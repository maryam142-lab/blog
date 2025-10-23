---
description: Repository Information Overview
alwaysApply: true
---

# Blog Application Information

## Summary
A full-stack blog application with React frontend and Express backend. The application allows users to create accounts, publish blog posts, comment on posts, and like content. It features user authentication, profile management, and a responsive UI built with React and Tailwind CSS.

## Structure
- **src/**: React frontend application (TypeScript)
- **server/**: Express backend API (JavaScript)
- **src/components/**: Reusable UI components
- **src/pages/**: Application page components
- **src/context/**: React context providers
- **src/api/**: API client for backend communication
- **server/routes/**: Express route handlers
- **server/models/**: Database models and schema

## Language & Runtime
**Frontend Language**: TypeScript with React
**Backend Language**: JavaScript (Node.js)
**Frontend Build System**: Vite
**Backend Runtime**: Node.js
**Package Manager**: npm

## Dependencies

### Frontend Dependencies
**Main Dependencies**:
- React 18.2.0
- React Router 6.8.1
- Lucide React 0.244.0
- TypeScript 5.0.2
- Tailwind CSS 3.3.2

**Development Dependencies**:
- Vite 4.3.9
- ESLint 8.38.0
- TypeScript ESLint 5.59.0

### Backend Dependencies
**Main Dependencies**:
- Express 4.18.2
- SQLite3 5.1.6
- bcryptjs 2.4.3
- jsonwebtoken 9.0.0
- cors 2.8.5
- dotenv 16.0.3
- multer 1.4.5-lts.1

## Build & Installation

### Frontend
```bash
npm install
npm run dev    # Development server
npm run build  # Production build
```

### Backend
```bash
cd server
npm install
npm run dev    # Development server with auto-restart
npm start      # Production server
```

## Database
**Type**: SQLite3
**Schema**:
- Users: Authentication and profile data
- Posts: Blog post content and metadata
- Comments: User comments on posts
- Likes: Post like tracking

## API Endpoints

### Authentication
- POST /api/auth/signup: Create new user account
- POST /api/auth/login: Authenticate user

### Posts
- GET /api/posts: List all posts
- GET /api/posts/:id: Get single post
- POST /api/posts: Create new post (authenticated)
- GET /api/posts/:id/comments: Get post comments
- POST /api/posts/:id/comments: Add comment (authenticated)