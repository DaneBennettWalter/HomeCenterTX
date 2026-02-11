# Overview

This is a React web application for the H.O.M.E. Center, a nonprofit organization focused on reducing homelessness to functional zero in Hays County, Texas. The application provides information about the organization's programs, resources for individuals experiencing homelessness, and a contact form for community engagement. The site is built as a full-stack application with a modern React frontend and Express.js backend, featuring multilingual support (English/Spanish) and a comprehensive design system.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for Home, About, Resources, and Contact
- **Styling**: Tailwind CSS with a custom design system based on shadcn/ui components
- **State Management**: React Query (@tanstack/react-query) for server state management and React hooks for local state
- **UI Components**: Comprehensive component library using Radix UI primitives with custom styling
- **Internationalization**: i18next for English/Spanish language support with context providers for theme and language switching
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with endpoints for contact form submissions
- **Request Handling**: JSON body parsing with request/response logging middleware
- **Error Handling**: Centralized error handling with structured error responses
- **Development Setup**: Vite middleware integration for hot module replacement in development

## Data Storage Solutions
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Database**: PostgreSQL (configured via Neon serverless driver)
- **Schema Management**: Shared schema definitions between frontend and backend using Drizzle Zod
- **Development Storage**: In-memory storage implementation for development/testing
- **Migration System**: Drizzle Kit for database schema migrations

## Authentication and Authorization
- **Current State**: Basic user schema defined but no active authentication system implemented
- **Prepared Infrastructure**: User management interfaces and storage methods ready for future authentication implementation
- **Session Handling**: Express session configuration with PostgreSQL session store (connect-pg-simple)

## External Dependencies
- **Database Hosting**: Neon serverless PostgreSQL for production database
- **Asset Management**: Attached assets directory for content and media files
- **Email Integration**: Placeholder for email notification system (contact form submissions currently logged)
- **Font Services**: Google Fonts integration for Inter and Source Serif Pro typography
- **Development Tools**: Replit-specific development plugins and runtime error handling