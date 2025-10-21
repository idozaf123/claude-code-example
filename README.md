# FamilyFinance - Household Budget Management Platform

A modern, minimalist web application for managing household finances with secure user authentication and personal account access.

## Features

- **Minimalist Design**: Eye-friendly color palette with soft blues, greens, and neutral tones
- **Interactive UI**: Smooth animations, hover effects, and responsive design
- **Secure Authentication**: User registration and login with encrypted password storage
- **Password Requirements**: 8-12 character passwords for optimal security
- **Session Management**: Secure session handling for persistent login
- **Personal Dashboard**: Each user has access to their own private financial dashboard
- **Budget Tracking**: Monitor income, expenses, and savings
- **Goal Setting**: Track progress toward financial goals
- **Transaction History**: View and manage recent transactions

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js with Express
- **Database**: SQLite with better-sqlite3
- **Authentication**: bcryptjs for password hashing
- **Session Management**: express-session

## Installation

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Setup Instructions

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd claude-code-example
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Usage

### Registration

1. Click "Get Started Free" or "Login" button on the landing page
2. Click "Sign up" to switch to registration form
3. Enter a username (or email address)
4. Create a password between 8-12 characters
5. Confirm your password
6. Click "Create Account"

### Login

1. Click "Login" button on the landing page
2. Enter your username/email and password
3. Click "Login"
4. You'll be redirected to your personal dashboard

### Dashboard

After logging in, you'll have access to:
- **Financial Overview**: See your total income, expenses, savings, and goal progress
- **Budget Tracking**: Monitor spending across different categories
- **Recent Transactions**: View your latest financial activities
- **Savings Goals**: Track progress toward your financial objectives

## Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs before storage
- **Session Security**: HTTP-only cookies prevent XSS attacks
- **Input Validation**: Both client-side and server-side validation
- **Password Length**: Enforced 8-12 character requirement
- **Personal Access**: Each user can only access their own data

## API Endpoints

### POST /api/register
Register a new user account

**Request Body:**
```json
{
  "username": "user@example.com",
  "password": "password123"
}
```

### POST /api/login
Authenticate a user

**Request Body:**
```json
{
  "username": "user@example.com",
  "password": "password123"
}
```

### POST /api/logout
Log out the current user

### GET /api/user
Get current authenticated user information (requires authentication)

## Project Structure

```
claude-code-example/
├── index.html          # Landing page
├── styles.css          # Main stylesheet
├── script.js           # Landing page JavaScript
├── dashboard.html      # User dashboard
├── dashboard.css       # Dashboard stylesheet
├── dashboard.js        # Dashboard JavaScript
├── server.js           # Express server
├── package.json        # Project dependencies
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Color Palette

The application uses an eye-friendly color scheme:
- **Primary**: #6B9BD1 (Soft Blue)
- **Secondary**: #7BC9A6 (Mint Green)
- **Accent**: #F4A261 (Warm Peach)
- **Text**: #2C3E50 (Dark Gray)
- **Background**: #FAFBFC (Light Gray)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Running in Development Mode

```bash
npm run dev
```

This uses nodemon to automatically restart the server when files change.

### Database

The application uses SQLite for data storage. The database file (`familyfinance.db`) is created automatically when you first run the server.

## Future Enhancements

- Add real transaction management functionality
- Implement budget creation and editing
- Add financial reports and analytics
- Export data to CSV/PDF
- Multi-device synchronization
- Mobile app version
- Integration with banking APIs
- Category customization
- Recurring transaction support

## License

MIT

## Support

For issues or questions, please open an issue on the GitHub repository.