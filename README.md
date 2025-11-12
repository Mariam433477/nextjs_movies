# Movie App - Next.js with SSR, CSR, SSG, ISR, and API Routes

A comprehensive Next.js 14 application demonstrating different rendering strategies and CRUD operations with JSON Server.

## 🎯 Features

- ✅ **SSR (Server-Side Rendering)** - Pages rendered on the server for each request
- ✅ **CSR (Client-Side Rendering)** - Pages rendered in the browser
- ✅ **SSG (Static Site Generation)** - Pages pre-rendered at build time
- ✅ **ISR (Incremental Static Regeneration)** - Static pages regenerated periodically
- ✅ **API Routes** - Next.js API routes for server-side operations
- ✅ **CRUD Operations** - Full Create, Read, Update, Delete functionality
- ✅ **Modern UI** - Beautiful, responsive design with Tailwind CSS

## 📁 Project Structure

```
movies/
├── frontend/          # Next.js application
│   ├── app/          # App Router pages and routes
│   └── ...
└── backend/          # JSON Server
    ├── db.json       # Database file
    └── ...
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Install Frontend Dependencies**

```bash
cd frontend
npm install
```

2. **Install Backend Dependencies**

```bash
cd backend
npm install
```

### Running the Application

1. **Start JSON Server** (Terminal 1)

```bash
cd backend
npm start
```

The JSON Server will run on [http://localhost:3001](http://localhost:3001)

2. **Start Next.js Development Server** (Terminal 2)

```bash
cd frontend
npm run dev
```

The Next.js app will run on [http://localhost:3000](http://localhost:3000)

## 📖 Pages

- **/** - Home page with navigation to all features
- **/ssr** - Server-Side Rendering example
- **/csr** - Client-Side Rendering example
- **/ssg** - Static Site Generation example
- **/isr** - Incremental Static Regeneration example (revalidates every 10 seconds)
- **/crud** - Full CRUD operations interface

## 🔌 API Endpoints

### Next.js API Routes

- `GET /api/movies` - Get all movies
- `POST /api/movies` - Create a new movie
- `GET /api/movies/[id]` - Get a single movie
- `PUT /api/movies/[id]` - Update a movie
- `DELETE /api/movies/[id]` - Delete a movie

### JSON Server Endpoints

- `GET http://localhost:3001/movies` - Get all movies
- `POST http://localhost:3001/movies` - Create a new movie
- `GET http://localhost:3001/movies/:id` - Get a single movie
- `PUT http://localhost:3001/movies/:id` - Update a movie
- `DELETE http://localhost:3001/movies/:id` - Delete a movie

## 🎨 Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **JSON Server** - Mock REST API
- **React 18** - UI library

## 📝 Notes

- Make sure JSON Server is running before starting the Next.js app
- The ISR page regenerates every 10 seconds
- All pages demonstrate different rendering strategies with the same movie data
- The CRUD page provides a full interface for managing movies

## 🛠️ Development

### Build for Production

```bash
cd frontend
npm run build
npm start
```

### Linting

```bash
cd frontend
npm run lint
```

## 📄 License

This project is open source and available for learning purposes.

