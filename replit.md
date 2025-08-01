# Overview

This is a Software License Manager application built with a full-stack TypeScript architecture. The system tracks software licenses, vendors, and categories for an organization, providing features for license renewal management, cost tracking, and reporting. The application includes a modern React frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation resolvers

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Validation**: Zod schemas for runtime type validation
- **Development**: Hot module replacement with Vite middleware integration
- **Storage Pattern**: Interface-based storage layer with in-memory fallback for development

## Database Schema
- **Users**: Basic user authentication structure
- **Vendors**: Software vendor information with contact details
- **Categories**: License categorization system with color coding
- **Licenses**: Core license entities with renewal dates, costs, and status tracking
- **Relationships**: Foreign key relationships between licenses, vendors, and categories

## Application Features
- **Dashboard**: Overview with statistics cards and filtering capabilities
- **License Management**: CRUD operations for software licenses with detailed tracking
- **Vendor Management**: Vendor information and relationship management
- **Category Management**: License categorization with visual indicators
- **Filtering & Search**: Multi-dimensional filtering by status, vendor, and category
- **Export Functionality**: CSV export capabilities for reporting

## External Dependencies

- **Database**: Neon serverless PostgreSQL database
- **UI Components**: Radix UI primitives for accessible component foundation
- **Icons**: Lucide React icon library
- **Date Handling**: date-fns for date formatting and calculations
- **Currency**: Multi-currency support (AED/USD) with conversion utilities
- **Development Tools**: Replit-specific development plugins and error handling