# 🐋 NOAH'S ARC - Full Stack Blog Platform

A modern, full-stack blog platform with JWT authentication, role-based access control, and a responsive UI with smooth animations.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Installation](#installation)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [License](#license)

## ✨ Features

### Core Functionality
- **JWT Authentication** - Secure token-based auth with 7-day expiration
- **Role-Based Access** - Author and Reader roles with protected routes
- **Post Management** - Create, read, update, delete, and publish/unpublish posts
- **Comment System** - Anonymous or named comments with author moderation
- **Responsive Design** - Mobile-friendly with glassmorphism UI

### UI/UX Highlights
- **Breathing Animation** - Subtle scale/opacity animation on post cards and header
- **Light Sweep Effect** - Sequential word highlighting on tagline
- **Expandable Posts** - Click titles to expand/collapse full content
- **Glassmorphism Design** - Transparent blurred cards with dark blue gradient background
- **Staggered Animations** - Each post card breathes with unique delay

### Technical Features
- **RESTful API** - Clean, predictable endpoint structure
- **Prisma ORM** - Type-safe database operations with SQLite
- **Request Interceptors** - Automatic JWT attachment to authorized requests
- **CORS Enabled** - Configured for multiple frontend origins

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework |
| **Prisma ORM** | Database modeling & queries |
| **SQLite** | Lightweight database |
| **JWT (jsonwebtoken)** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **CORS** | Cross-origin resource sharing |
| **dotenv** | Environment variables |

### Frontend (Public Blog)
| Technology | Purpose |
|------------|---------|
| **React 18** | UI library |
| **Vite** | Build tool & dev server |
| **Axios** | HTTP client |
| **CSS3** | Custom animations & glassmorphism |

### Frontend (Author Dashboard)
| Technology | Purpose |
|------------|---------|
| **React 18** | UI library |
| **Vite** | Build tool |
| **Axios** | HTTP client with interceptors |

### Development Tools
- **Nodemon** - Auto-restart backend during development
- **Prisma Studio** - Database GUI
- **Git** - Version control

## 📁 Architecture
blog-api/
├── backend/
│ ├── prisma/
│ │ ├── schema.prisma # Database models
│ │ └── dev.db # SQLite database
│ ├── src/
│ │ ├── controllers/ # Business logic
│ │ ├── routes/ # API endpoints
│ │ ├── middleware/ # JWT & role verification
│ │ └── index.js # Server entry
│ └── .env # Environment variables
├── frontend-blog/ # Public reader interface
│ ├── src/
│ │ ├── components/ # OrcaHeader, Hero
│ │ ├── services/ # API client
│ │ └── App.jsx # Main component
│ └── public/ # Static assets
├── frontend-author/ # Author management interface
│ ├── src/
│ │ ├── services/ # API client with auth
│ │ └── App.jsx # Dashboard component
│ └── package.json
└── README.md

text

## 🚀 Installation

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Clone & Setup

```bash
# Clone repository
git clone https://github.com/yourusername/blog-api.git
cd blog-api

# Install backend dependencies
cd backend
npm install

# Setup database
npx prisma generate
npx prisma migrate dev --name init

# Create author account
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"author","password":"yourpassword","role":"AUTHOR"}'

# Start backend server
npm run dev

# In new terminal - Setup public blog
cd ../frontend-blog
npm install
npm run dev

# In new terminal - Setup author dashboard
cd ../frontend-author
npm install
npm run dev
Environment Variables
Create backend/.env:

env
PORT=3001
JWT_SECRET=your_super_secret_key_here
🔌 API Endpoints
Authentication
Method	Endpoint	Description
POST	/auth/register	Create user (username, password, role)
POST	/auth/login	Login, returns JWT token
Posts
Method	Endpoint	Auth Required	Description
GET	/posts	No	Get all published posts
GET	/posts/admin	Author	Get all posts (including unpublished)
GET	/posts/:id	Optional	Get single post
POST	/posts	Author	Create new post
PUT	/posts/:id	Author	Update post
DELETE	/posts/:id	Author	Delete post
PATCH	/posts/:id/publish	Author	Toggle publish status
Comments
Method	Endpoint	Auth Required	Description
POST	/posts/:id/comments	No	Add comment (optional name)
DELETE	/comments/:id	Author	Delete comment
🎨 UI Features Explained
Breathing Animation
css
@keyframes breathe {
  0% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.02); opacity: 0.9; }
  100% { transform: scale(1); opacity: 0.7; }
}
Applied to header and all post cards with staggered delays.

Light Sweep Effect
Sequential highlighting of "COMMIT · PERSIST · SMILE" words using React state and interval:

Active word: 65% opacity

Neighbors: 45% opacity

Others: 35% opacity

Transition: 0.5s cubic-bezier

Glassmorphism
css
background: rgba(30, 30, 40, 0.25);
backdrop-filter: blur(12px);
border: 1px solid rgba(255,255,255,0.12);
🚢 Deployment
Backend (Render/Railway)
Push code to GitHub

Connect repo to Render

Add environment variables

Build command: npm install && npx prisma generate

Start command: node src/index.js

Frontend (Vercel)
Connect each frontend folder separately

Build command: npm run build

Output directory: dist

Add environment variable: VITE_API_URL=your_backend_url

📸 Screenshots
Public Blog
Orca header with breathing animation

Expandable post titles

Comment form with optional name

Glassmorphism card design

Author Dashboard
Login with JWT persistence

Create posts with title/body

Publish/unpublish toggle

Delete posts and comments

View all posts with status indicators

🤝 Contributing
Fork the repository

Create feature branch (git checkout -b feature/amazing)

Commit changes (git commit -m 'Add amazing feature')

Push to branch (git push origin feature/amazing)

Open Pull Request

📝 License
MIT License - Free for personal and commercial use.

👨‍💻 Author
Built with persistence, consistency, and a smile 😊

Live Demo: [Coming Soon]
GitHub: [Your Repo Link]
Portfolio: [Your Portfolio]
