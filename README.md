# 🏕️ Campgrounds - A MERN Stack Application

A full-stack web application built with the MERN stack that allows users to discover, create, review, and manage campground listings with interactive maps and image galleries.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Database Models](#database-models)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Core Functionality
- **Browse Campgrounds** - View a comprehensive list of all available campgrounds with detailed information
- **Create Campgrounds** - Authenticated users can add new campgrounds with multiple images
- **Edit Campgrounds** - Modify existing campground details, pricing, and descriptions
- **Delete Campgrounds** - Remove campgrounds from the platform
- **Campground Details** - View comprehensive information about each campground including reviews and author details

### User Management
- **User Registration** - Create new user accounts with email validation
- **User Login/Authentication** - Secure login using Passport.js with local strategy
- **User Logout** - Secure session termination
- **User-Specific Operations** - Only campground creators can edit or delete their listings

### Reviews System
- **Add Reviews** - Authenticated users can leave reviews and ratings on campgrounds
- **Review Rating System** - Numeric rating system for reviews
- **Delete Reviews** - Users can remove their reviews
- **Review Author Tracking** - Each review tracks who created it using nested population

### Image Management
- **Cloudinary Integration** - Seamless cloud-based image storage and retrieval
- **Multiple Images per Campground** - Upload and manage multiple images per listing
- **Image Carousel Support** - Display multiple images in a gallery format
- **Image Deletion** - Remove specific images from Cloudinary while maintaining database consistency
- **Image Validation** - Support for JPEG, PNG, and JPG formats only

### Map Integration
- **MapTiler API** - Interactive map visualization for campground locations
- **Geocoding** - Automatic conversion of location names to coordinates
- **Geospatial Data** - Store and retrieve campground coordinates for mapping

### Security Features
- **Password Hashing** - Secure password storage using Passport.js
- **Session Management** - Express session configuration with secure cookies
- **Flash Messages** - User feedback for successful/failed operations
- **Authorization Middleware** - Protect routes that require authentication
- **Error Handling** - Custom error handling with ExpressError utility
- **Data Validation** - Joi schema validation for input data

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Frontend
- **EJS** - Templating engine with EJS-Mate
- **Bootstrap/CSS** - Styling and responsive design

### Authentication & Authorization
- **Passport.js** - Authentication middleware
- **passport-local** - Local authentication strategy
- **express-session** - Session management
- **connect-flash** - Flash message middleware

### External Services
- **Cloudinary** - Image hosting and management
- **multer** - File upload middleware
- **multer-storage-cloudinary** - Cloudinary storage engine for multer
- **MapTiler** - Mapping and geocoding API

### Utilities
- **method-override** - HTTP method override for PUT/DELETE in forms
- **joi** - Schema validation
- **dotenv** - Environment variable management

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/dtw-code/Campgrounds.git
cd Campgrounds
