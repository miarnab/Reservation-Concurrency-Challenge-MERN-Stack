# Tourism Reservation Frontend

React-based web application for the Tourism and Reservation Platform.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

The app will open on http://localhost:3000

## Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

## Project Structure

- `src/pages/` - Page components
- `src/components/` - Reusable components
- `src/context/` - Context API state management
- `src/styles/` - CSS files

## Features

### Pages
- **Home** - Browse destinations with search and filters
- **DestinationDetail** - View destination information
- **Booking** - Create a reservation
- **MyBookings** - View user's bookings
- **Profile** - Manage user profile
- **AdminDashboard** - Admin management interface
- **Login** - User authentication
- **Register** - User registration

### Components
- **Navigation** - Top navigation bar
- **PrivateRoute** - Protected user routes
- **AdminRoute** - Protected admin routes
- **DestinationCard** - Destination display card
- **SearchBar** - Search and filter interface

## Configuration

Update API URLs in components:
```javascript
const API_URL = 'http://localhost:5000/api';
```

## Technologies

- React 19.2.7
- React Router 6.16.0
- CSS3 for styling
- Context API for state management
- Fetch API for HTTP requests

## Authentication

- User credentials stored in localStorage
- JWT token used for API requests
- Auto-logout on invalid token
- Protected routes redirect to login

## Styling

- Responsive design (mobile-first)
- CSS Grid and Flexbox
- Color scheme: #2c3e50 (primary), #667eea (accent)
- Card-based layout for destinations

## Development Tips

- Use React DevTools for debugging
- Check browser console for errors
- Test on different screen sizes
- Use network tab to inspect API calls

## Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
