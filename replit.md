# Overview

This is a simple HTML/CSS/JavaScript result checker webpage for 1st Semester examination results. The application validates registration numbers (must be 11 digits starting with "2415710") and displays a YouTube video result when valid. Built with vanilla web technologies for simplicity and mobile responsiveness.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
Simple HTML/CSS/JavaScript application with:

- **Static Files**: Single HTML page (`index.html`) with embedded styling and JavaScript
- **Styling**: Custom CSS with gradient backgrounds and mobile-responsive design
- **Validation**: Client-side JavaScript validation for 11-digit registration numbers starting with "2415710"
- **User Experience**: Real-time input formatting and error handling with shake animations

## Backend Architecture
Minimal Express.js server for static file serving:

- **Static Serving**: Express server configured to serve HTML, CSS, JS, and image files
- **Routing**: Simple catch-all routing to serve the main HTML file
- **No API Required**: All logic handled client-side with embedded YouTube video display

## Data Storage
No database required:

- **Client-side Validation**: Registration number validation handled in JavaScript
- **Static Content**: All content embedded in HTML/CSS/JS files
- **External Media**: YouTube video embedded via iframe for result display

## Authentication and Authorization
Public access application:

- **No Authentication**: Open access to registration number checker
- **Client Validation**: Registration number format validation (11 digits, starts with "2415710")
- **Error Handling**: Client-side error messages for invalid registration numbers

## Application Flow
Simple two-page flow:

- **Main Page**: Registration number input form with logo and validation
- **Result Page**: Opens in new tab/window showing "Fetching your result..." message and embedded YouTube video

# External Dependencies

## Database
- **Drizzle ORM**: Type-safe database toolkit for schema definition and queries
- **PostgreSQL**: Primary database (configured via `@neondatabase/serverless` for Neon database hosting)
- **Connection**: Database URL configuration through environment variables

## UI Framework
- **React**: Core frontend framework with TypeScript support
- **shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Headless UI components for accessibility and customization
- **Tailwind CSS**: Utility-first styling framework with custom design tokens

## Development Tools
- **Vite**: Build tool and development server with React plugin
- **TypeScript**: Type safety across the full stack
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins for Replit platform

## Validation and Forms
- **Zod**: Schema validation for API requests and responses
- **React Hook Form**: Form state management with validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod

## State Management
- **TanStack Query**: Server state management, caching, and synchronization
- **Wouter**: Lightweight routing library for React

## Development and Production
- **Node.js**: Runtime environment for the Express.js server
- **Express.js**: Web framework for the REST API
- **Date-fns**: Date utility library for handling academic calendar dates