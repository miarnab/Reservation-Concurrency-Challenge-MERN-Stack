# Tourism Reservation Backend

Express.js REST API for the Tourism and Reservation Platform.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration

4. Start server:
```bash
npm run dev
```

## Scripts

- `npm run dev` - Start with nodemon (development)
- `npm start` - Start server (production)
- `npm test` - Run tests

## Environment Variables

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tourism-db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=your_stripe_key
FRONTEND_URL=http://localhost:3000
```

## API Documentation

See main README.md for detailed API endpoints documentation.

## Database Models

### User
- firstName, lastName, email, password
- role (user/admin)
- phone, address
- profileImage
- timestamps

### Destination
- name, description
- location (city, country, coordinates)
- images, category
- price, duration, maxCapacity
- amenities, rating, reviews
- availability, availableDates

### Booking
- user, destination
- startDate, endDate
- numberOfGuests, totalPrice
- status, paymentStatus, paymentId
- guestDetails, specialRequests

### Review
- user, destination, booking
- rating, title, comment
- images, helpful count

## Authentication

Uses JWT (JSON Web Tokens) for authentication.

- Token sent in Authorization header: `Bearer <token>`
- Token expires after 7 days
- Admin routes require admin role

## Middleware

### authMiddleware
- Verifies JWT token
- Attaches user info to request
- Protects authenticated routes

### adminMiddleware
- Checks user role
- Restricts admin operations

## Error Handling

All endpoints return consistent error response:
```json
{
  "status": 500,
  "message": "Error description"
}
```

## Development Tips

- Use Postman or similar tool to test API
- Check server logs for debugging
- Use MongoDB Compass to view database
- Test with Stripe test keys first
