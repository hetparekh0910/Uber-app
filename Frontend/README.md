# Uber Clone - Frontend

A modern React + Vite application that replicates the core functionality of Uber, including user and captain (driver) authentication, ride booking, real-time tracking, and ride completion features.

## 🚀 Project Overview

This is the frontend application for an Uber clone built with React and Vite. It includes two main user types:
- **Users**: Can request rides, track drivers, and rate their experience
- **Captains (Drivers)**: Can accept ride requests, navigate to pickups/dropoffs, and complete rides

## 📋 Table of Contents

- [Installation](#installation)
- [Project Structure](#project-structure)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Scripts](#scripts)
- [File Organization](#file-organization)
- [Component Documentation](#component-documentation)
- [Context API](#context-api)
- [Pages & Routes](#pages--routes)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Uber-clone/Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🗂️ Project Structure

```
Frontend/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, icons, and media files
│   ├── components/        # Reusable React components
│   ├── context/           # Context API for state management
│   ├── pages/             # Page components (full page views)
│   ├── App.jsx            # Main App component
│   ├── App.css            # Global app styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── eslint.config.js       # ESLint configuration
└── README.md              # This file
```

## ✨ Features

### User Features
- ✅ User Registration & Login
- ✅ Real-time ride request
- ✅ View available vehicles
- ✅ Track driver location in real-time
- ✅ Rate completed rides
- ✅ View ride history
- ✅ Secure logout

### Captain (Driver) Features
- ✅ Captain Registration & Login
- ✅ Receive ride requests
- ✅ Accept/Decline rides
- ✅ Real-time location tracking
- ✅ Navigate to pickup and dropoff locations
- ✅ Complete rides
- ✅ View earnings and completed rides
- ✅ Secure logout

## 🛠️ Technologies Used

- **React 18**: Frontend library for building UI
- **Vite**: Fast build tool and dev server
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Remixicon**: Icon library for UI elements
- **Context API**: State management for user and captain data
- **ESLint**: Code quality and linting

## 📜 Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

```

## 📁 File Organization

### `/src/assets/`
Contains all static assets including:
- Driver profile images
- Vehicle images
- App icons and logos

### `/src/components/`
Reusable UI components used across pages:

- **`CaptainDetails.jsx`** - Displays captain/driver information with rating and vehicle details
- **`ConfirmRide.jsx`** - Ride confirmation screen after selection
- **`ConfirmRidePopUp.jsx`** - Modal popup for confirming ride with OTP verification
- **`FinishRide.jsx`** - Post-ride completion screen with fare details, rating, and feedback
- **`LocationSearchPanel.jsx`** - Search panel for entering pickup and dropoff locations
- **`LookingForDriver.jsx`** - Loading/searching animation shown while looking for available drivers
- **`RidePopUp.jsx`** - Initial popup showing ride options and fare estimates
- **`VehiclePanel.jsx`** - Panel displaying available vehicle types (UberGo, UberX, etc.)
- **`WaitingForDriver.jsx`** - Waiting screen after driver accepts the ride

### `/src/context/`
Global state management using React Context API:

- **`CaptainContext.jsx`** - Manages captain/driver authentication state, current ride info, and driver location
- **`Usercontext.jsx`** - Manages user authentication state, ride requests, and user preferences

### `/src/pages/`
Full-page components representing different routes:

#### User Pages
- **`Home.jsx`** - Main user home page with map and location input
- **`UserLogin.jsx`** - User login page with email/password form
- **`UserSignup.jsx`** - User registration page
- **`UserLogout.jsx`** - User logout handler
- **`Riding.jsx`** - Active ride page showing real-time tracking
- **`UserProtectWrapper.jsx`** - Route protection component to prevent unauthorized access

#### Captain Pages
- **`CaptainHome.jsx`** - Captain/driver home dashboard showing available requests
- **`CaptainLogin.jsx`** - Captain login page
- **`CaptainSignup.jsx`** - Captain registration page
- **`CaptainLogout.jsx`** - Captain logout handler
- **`CaptainRiding.jsx`** - Active ride page for captain with dropoff navigation
- **`CaptainProtectWrapper.jsx`** - Route protection for captain-only pages

#### Start Page
- **`Start.jsx`** - Landing/welcome page with options to login as user or captain

## 🔄 Context API

### UserContext
Manages user-related state:
```javascript
{
  user: {
    email: string,
    fullName: string,
    ...
  },
  isLoading: boolean,
  error: string | null
}
```

### CaptainContext
Manages captain/driver-related state:
```javascript
{
  captain: {
    email: string,
    fullName: string,
    vehicleType: string,
    ...
  },
  isLoading: boolean,
  error: string | null,
  currentRide: object | null
}
```

## 🛣️ Pages & Routes

| Route | Component | Type | Description |
|-------|-----------|------|-------------|
| `/` | `Start.jsx` | Public | Landing page |
| `/login` | `UserLogin.jsx` | Public | User login |
| `/signup` | `UserSignup.jsx` | Public | User registration |
| `/home` | `Home.jsx` | Protected | User home dashboard |
| `/riding` | `Riding.jsx` | Protected | Active user ride |
| `/logout` | `UserLogout.jsx` | Protected | User logout |
| `/captain-login` | `CaptainLogin.jsx` | Public | Captain login |
| `/captain-signup` | `CaptainSignup.jsx` | Public | Captain registration |
| `/captain-home` | `CaptainHome.jsx` | Protected | Captain dashboard |
| `/captain-riding` | `CaptainRiding.jsx` | Protected | Active captain ride |
| `/captain-logout` | `CaptainLogout.jsx` | Protected | Captain logout |

## 🔐 Authentication

- Routes are protected using `ProtectWrapper` components
- Authentication tokens are stored in localStorage
- User and Captain contexts manage authentication state globally
- Automatic redirect to login for unauthorized access

## 🎨 Styling

- **Tailwind CSS** for responsive and utility-first styling
- **Custom CSS** for component-specific styles in `App.css` and `index.css`
- Mobile-first responsive design
- Consistent color scheme and typography

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop browsers
- Tablets
- Mobile devices
