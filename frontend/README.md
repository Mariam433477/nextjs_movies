# Movie App - Frontend

A Next.js 14 application demonstrating different rendering strategies: SSR, CSR, SSG, ISR, and API routes with CRUD operations.

## Features

- **SSR (Server-Side Rendering)**: Pages rendered on the server for each request
- **CSR (Client-Side Rendering)**: Pages rendered in the browser using React hooks
- **SSG (Static Site Generation)**: Pages pre-rendered at build time
- **ISR (Incremental Static Regeneration)**: Static pages regenerated in the background
- **API Routes**: Next.js API routes for CRUD operations
- **CRUD Operations**: Full Create, Read, Update, Delete functionality with a beautiful UI

## Getting Started

### Prerequisites

- Node.js 18+ installed
- JSON Server running on port 3001 (see backend folder)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/
│   ├── api/
│   │   └── movies/          # API routes for CRUD operations
│   ├── crud/                # CRUD operations page
│   ├── csr/                 # Client-Side Rendering page
│   ├── isr/                 # Incremental Static Regeneration page
│   ├── ssg/                 # Static Site Generation page
│   ├── ssr/                 # Server-Side Rendering page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── package.json
└── tsconfig.json
```

## Pages

- **/** - Home page with navigation
- **/ssr** - Server-Side Rendering example
- **/csr** - Client-Side Rendering example
- **/ssg** - Static Site Generation example
- **/isr** - Incremental Static Regeneration example
- **/crud** - CRUD operations interface

## API Routes

- `GET /api/movies` - Get all movies
- `POST /api/movies` - Create a new movie
- `GET /api/movies/[id]` - Get a single movie
- `PUT /api/movies/[id]` - Update a movie
- `DELETE /api/movies/[id]` - Delete a movie

