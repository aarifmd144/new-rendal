# Room Rental System

A premium, modern, and responsive full-stack web application for property rentals.

## Tech Stack
- **Frontend:** React.js, Tailwind CSS, Framer Motion, Lucide React
- **Backend:** Node.js, Express.js, MongoDB (Mongoose)
- **Authentication:** JWT, Bcryptjs
- **Image Storage:** Cloudinary

## Key Features
- **Three User Roles:** Admin, Landlord, Tenant
- **Secure Authentication:** Role-based access control with protected routes
- **Admin Panel (Hidden):** Accessible via `/admin-login`. Manage users, listings, and view system analytics.
- **Landlord Dashboard:** Create/Edit listings with multi-image upload, manage booking requests.
- **Tenant Experience:** Search & Filter rooms, Wishlist functionality, and booking status tracking.
- **Premium UI:** Airbnb-style layout, smooth animations, responsive design, and skeleton loaders.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB (local or Atlas)
- Cloudinary account for image uploads

### 1. Clone & Install Dependencies
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment Variables
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 3. Run the Application
```bash
# Start backend (from /server)
npm run dev

# Start frontend (from /client)
npm run dev
```

## Folder Structure
- `server/`: MVC architecture (Models, Views/Routes, Controllers)
- `client/`: Component-based React architecture with custom hooks and context
