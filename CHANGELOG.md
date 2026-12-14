# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Integration hooks for Cloudinary (`cloudinary` and `multer-storage-cloudinary` dependencies added) for future remote image storage implementation.
- Setup for an automated CI/CD pipeline documentation framework.

## [1.0.0] - Initial Release

### Added

- **Monorepo Architecture**: Separated `client` (React/Vite) and `server` (Node/Express).
- **Frontend Core**:
  - React 18 with Vite for fast bundling.
  - Tailwind CSS for utility-first styling.
  - Framer Motion for smooth component animations.
  - Wouter for lightweight client-side routing.
  - TanStack React Query for robust server state management and data caching.
  - Accessible UI components using Radix UI primitives (via shadcn/ui patterns).
- **Public Portfolio Pages**:
  - Hero Section displaying profile avatar, title, and social links.
  - About Section detailing education, experience, and achievements.
  - Projects Section with an interactive grid and detailed modal views.
  - Skills Section visually representing core competencies.
  - Contact Section integrated with the profile data.
- **Admin Dashboard**:
  - Secure login page (`/admin`) utilizing JWT authentication.
  - Centralized dashboard to manage Profile information, Projects, and Skills.
  - Create, Read, Update, Delete (CRUD) capabilities via dedicated admin modals.
- **Backend API**:
  - Express.js server connected to MongoDB via Mongoose.
  - Models created for `Profile`, `Project`, and `Skill`.
  - Secure RESTful routes under `/api` protected by custom authentication middleware.
  - Local file upload functionality using `multer` configured to save to `/uploads`.
- **Deployment Configuration**:
  - `vercel.json` configured with rewrite rules to proxy frontend API calls to the Render backend.
  - Configurable `.env` support for seamless local and production environment transitions.

### Changed

- N/A - Initial release

### Fixed

- N/A - Initial release

### Removed

- N/A - Initial release

### Security

- Implemented `bcryptjs` for secure admin password hashing.
- Integrated `jsonwebtoken` for stateless, secure session management.
- Set payload limits on Express JSON body parser (`limit: "5mb"`) to mitigate large payload attacks.
