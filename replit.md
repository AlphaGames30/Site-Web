# Discord Relay Hub

## Overview

Discord Relay Hub is a web application that enables real-time message relaying between multiple Discord servers and channels. The system uses Discord bots to monitor channels and relay messages across different servers, providing a centralized dashboard for managing these connections. Built with React and Express, it features a modern UI for configuring Discord channels, monitoring bot status, and viewing real-time message activity.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui components for consistent design
- **Styling**: Tailwind CSS with a dark theme design system using CSS custom properties
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Real-time Updates**: WebSocket integration for live message streaming and bot status updates

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful API with structured error handling and logging middleware
- **Real-time Communication**: WebSocket server for bidirectional communication with clients
- **Bot Management**: Discord.js for managing multiple Discord bot instances simultaneously

### Data Storage Solutions
- **Database**: PostgreSQL configured for production with Drizzle ORM
- **Development Storage**: In-memory storage implementation for rapid development and testing
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **Data Validation**: Zod schemas shared between frontend and backend for consistent validation

### Discord Integration
- **Bot Framework**: Discord.js with proper gateway intents for message monitoring
- **Multi-Bot Support**: Ability to connect multiple Discord bots to different channels simultaneously
- **Message Filtering**: Configurable filters for message content and bot message handling
- **Channel Management**: Support for cross-server message relaying with target channel configuration

### Development Workflow
- **Build System**: Vite for fast development and optimized production builds
- **Development Server**: Hot module replacement with error overlay for rapid iteration
- **Code Quality**: TypeScript strict mode with path mapping for clean imports
- **Deployment**: Single build command that packages both frontend and backend for production

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **WebSocket Protocol**: Real-time bidirectional communication between client and server

### Discord Platform
- **Discord.js Library**: Official Discord API wrapper for bot functionality
- **Discord Bot API**: Integration with Discord's gateway for message monitoring and sending
- **Discord OAuth**: Potential future integration for user authentication

### Development Tools
- **Replit Platform**: Development environment with integrated deployment capabilities
- **Vite Plugins**: Replit-specific plugins for error handling and development experience
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer

### UI and Styling
- **Radix UI**: Headless UI primitives for accessible component foundation
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Lucide Icons**: Icon library for consistent iconography
- **Google Fonts**: Web fonts (Inter) for typography