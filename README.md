# Tourism and Reservation Platform

A full-stack web application for tourism destinations browsing, booking management, and reservation processing with payment integration.

## Features

### 🎯 Core Features
- **Destination Browsing**: Search and filter tourism destinations by category
- **User Authentication**: Secure login and registration with JWT
- **Booking System**: Create and manage travel reservations
- **Payment Integration**: Stripe integration for secure payments
- **User Profile**: Manage personal information and view booking history
- **Admin Dashboard**: Manage destinations, bookings, and view analytics

### 👥 User Roles
- **Guest**: Browse destinations, register, and login
- **User**: Create bookings, manage profile, view booking history
- **Admin**: Manage destinations, process bookings, view dashboard

## Project Structure

```
Reservation Concurrency Challenge/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Destination.js
│   │   ├── Booking.js
│   │   └── Review.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── destinationController.js
│   │   ├── bookingController.js
│   │   ├── paymentController.js
│   │   ├── userController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── destinationRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── userRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navigation.js
    │   │   ├── PrivateRoute.js
    │   │   ├── AdminRoute.js
    │   │   ├── DestinationCard.js
    │   │   └── SearchBar.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── DestinationDetail.js
    │   │   ├── Booking.js
    │   │   ├── MyBookings.js
    │   │   ├── Profile.js
    │   │   ├── AdminDashboard.js
    │   │   ├── Login.js
    │   │   └── Register.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── styles/
    │   │   ├── Navigation.css
    │   │   ├── DestinationCard.css
    │   │   ├── SearchBar.css
    │   │   ├── Home.css
    │   │   ├── DestinationDetail.css
    │   │   ├── Booking.css
    │   │   ├── MyBookings.css
    │   │   ├── Auth.css
    │   │   ├── Profile.css
    │   │   └── AdminDashboard.css
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    ├── package.json
    └── README.md
```

## Backend Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tourism-db
JWT_SECRET=your_secure_secret_key
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=your_stripe_secret_key
FRONTEND_URL=http://localhost:3000
```

5. Start MongoDB (if local):
```bash
mongod
```

6. Run the server:
```bash
npm run dev
```

The backend will start on http://localhost:5000

## Frontend Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will open on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Destinations
- `GET /api/destinations` - Get all destinations with search/filter
- `GET /api/destinations/:id` - Get single destination
- `GET /api/destinations/category/:category` - Get destinations by category
- `POST /api/destinations` - Create destination (admin only)
- `PUT /api/destinations/:id` - Update destination (admin only)
- `DELETE /api/destinations/:id` - Delete destination (admin only)

### Bookings
- `POST /api/bookings` - Create a booking
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get booking details
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking
- `GET /api/bookings` - Get all bookings (admin only)

### Payments
- `POST /api/payments/create-intent` - Create payment intent
- `POST /api/payments/confirm` - Confirm payment
- `GET /api/payments/history` - Get payment history
- `POST /api/payments/refund` - Refund payment

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/bookings` - Get user bookings
- `POST /api/users/change-password` - Change password

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/bookings` - Get all bookings
- `PUT /api/admin/bookings/:id` - Update booking status
- `GET /api/admin/analytics` - Get booking analytics

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Stripe** - Payment processing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **React Router** - Routing
- **CSS3** - Styling
- **Context API** - State management
- **Fetch API** - HTTP requests

## Usage

### For Users
1. Register an account or login
2. Browse destinations on the home page
3. Use search and filters to find destinations
4. Click on a destination to view details
5. Click "Book Now" to create a reservation
6. Fill in travel dates and guest information
7. Proceed to payment
8. View your bookings in "My Bookings"

### For Admin
1. Login with admin account
2. Navigate to Admin Dashboard
3. View statistics and recent bookings
4. Manage booking statuses
5. View booking analytics

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tourism-db
JWT_SECRET=your_very_secret_key
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=sk_test_...
FRONTEND_URL=http://localhost:3000
```

### Important Security Notes
- Never commit `.env` file to version control
- Use strong JWT_SECRET in production
- Enable SSL/TLS in production
- Use environment-specific configurations

## Development

### Running Tests
```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

### Building for Production

Backend:
```bash
cd backend
npm run build
```

Frontend:
```bash
cd frontend
npm run build
```

## Future Enhancements

- [ ] Email notifications for bookings
- [ ] Review and rating system
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Real-time notifications (WebSocket)
- [ ] Image upload for destinations
- [ ] Dynamic pricing based on demand
- [ ] Loyalty points system
- [ ] Travel insurance integration

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify network connectivity

### Frontend Can't Connect to Backend
- Check BACKEND_URL in frontend configuration
- Ensure backend server is running on correct port
- Check CORS configuration in backend

### Payment Integration Issues
- Verify Stripe API keys
- Check Stripe account permissions
- Test with Stripe test keys first

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## Support

For support, please open an issue on GitHub or contact the development team.

---

Built with ❤️ for tourism enthusiasts and travelers
