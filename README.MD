# AI Art Prompt Library

A full-stack MERN application acting as a marketplace and gallery for high-quality AI art prompts (Midjourney, DALL-E). Built with a focus on security, performance, and an immersive, animated user interface.

## Project Architecture & Stack
- **Frontend:** React (Vite), Tailwind CSS v4 (CSS-first config, Dark mode enabled), Framer Motion.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB (Mongoose).
- **Security:** Helmet, CORS, Environment Variables (.env).

## Development Phases

### Phase 1: Initialization & Architecture Setup
- [x] Initialized root workspace with separated `frontend` and `backend` directories.
- [x] Bootstrapped Node.js/Express server with essential security middleware (`helmet`, `cors`, `dotenv`).
- [x] Initialized React application using Vite for optimized local development.
- [x] Configured Tailwind CSS v4 via `@tailwindcss/vite` with manual dark theme support.

### Phase 1.5: Backend Foundation & Version Control
- [x] Initialized Git repository with comprehensive `.gitignore`.
- [x] Established Git workflow (branching and merging feature branches).
- [x] Configured backend environment variables (`.env`).
- [x] Set up Express server with ES Modules, MongoDB connection, and security middleware.
- [x] Created `/api/health` endpoint for uptime monitoring.

### Phase 2: Database Data Modeling
- [x] Utilized Git branching strategy for feature isolation (`feature/database-schemas`).
- [x] Created `User` schema with references to purchased digital assets.
- [x] Created `Prompt` schema to house metadata, pricing, and the protected AI prompt strings.
- [x] Established one-to-many relationship mapping between Users and Prompts.

### Phase 3: API Controllers & Data Protection Strategy
- [x] Utilized Git branching (`feature/api-controllers`).
- [x] Implemented API architecture to serve strictly low-resolution/compressed `previewImage` URLs to the frontend to deter asset theft.
- [x] Built controller logic to strictly exclude the `promptText` payload from public GET requests, securing the core product from network inspection.
- [x] Established scalable Express routing structure (`/api/prompts`).

### Phase 4: Frontend UI Foundation & Animation Setup
- [x] Utilized Git branching (`feature/frontend-init`).
- [x] Installed `framer-motion` for complex, high-performance UI animations.
- [x] Installed `react-router-dom` for client-side routing.
- [x] Established scalable React folder structure (`components`, `pages`, `context`).
- [x] Applied global CSS gradient base for the "Antigravity" dark theme aesthetic.