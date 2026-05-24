# Little Lemon Restaurant - Table Reservation System

A modern, fully responsive table reservation system for the Little Lemon restaurant built with React and Vite.

## Features

- **Modern Design**: Uses a professional color palette and typography system
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Two-Step Reservation Form**:
  - Page 1: Date, time, number of guests, and occasion selection
  - Page 2: Guest information (name, email, phone)
- **Form Validation**: Comprehensive client-side validation for all form fields
- **React Hooks**: Uses React state and useReducer for state management
- **Semantic HTML**: Accessible structure with proper ARIA attributes
- **CSS Grid**: Modern layout techniques for responsive design
- **Unit Tests**: Complete test coverage for validation and form submission

## Color Palette

- Primary Yellow: `#F4CE14`
- Primary Green: `#495E57`
- Secondary Orange: `#EE9972`
- Light Cream: `#FBDABB`
- Light Gray: `#EDEFEE`
- Dark Gray: `#333333`
- Success Green: `#10B981`
- Error Red: `#EF4444`

## Typography

- **Headings**: Markazi Text (serif)
- **Body**: Karla (sans-serif)
- **Font Sizes**: 14px to 48px
- **Font Weights**: 400 (regular), 500 (medium), 700 (bold)

## Project Structure

```
little-lemon/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header with logo
│   │   ├── Header.css
│   │   ├── Footer.jsx          # Footer component
│   │   ├── Footer.css
│   │   ├── ReservationForm.jsx # Main form component
│   │   ├── ReservationForm.css
│   │   ├── ReservationPage1.jsx # First page form
│   │   ├── ReservationPage2.jsx # Second page form
│   │   ├── ReservationForm.test.jsx # Component tests
│   ├── utils/
│   │   ├── validation.js       # Form validation utilities
│   │   ├── validation.test.js  # Validation tests
│   │   ├── timesReducer.js     # useReducer for time management
│   ├── styles/
│   │   └── global.css          # Global styles and variables
│   ├── App.jsx                 # Main application component
│   ├── App.css
│   └── main.jsx                # Entry point
├── index.html                  # HTML template
├── package.json                # Project dependencies
├── vite.config.js              # Vite configuration
├── vitest.config.js            # Vitest configuration
└── README.md                   # This file
```

## Installation

1. Install dependencies:

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The application will open automatically in your browser at `http://localhost:3000`

## Build

Build for production:

```bash
npm run build
```

## Testing

Run unit tests:

```bash
npm test
```

Tests cover:

- Email validation
- Phone number validation
- Date validation (future dates only)
- Time validation
- Guest count validation (1-20 guests)
- Name validation (minimum 2 characters)
- Occasion validation
- Form submission flow
- Error handling
- Navigation between form pages

## Features in Detail

### Header Component

- White background with subtle border
- Hamburger menu on the left (responsive)
- Little Lemon logo in the center
- Restaurant logo on the right
- Mobile-friendly navigation drawer

### Reservation Form

- **Step 1**: Reservation details
  - Date picker (prevents past dates)
  - Time selection (dynamic based on availability)
  - Number of guests (1-20)
  - Occasion selection (Birthday, Anniversary, Engagement, Business, Other)

- **Step 2**: Guest information
  - First name
  - Last name
  - Email address
  - Phone number
  - Submit button

### Validation Rules

- All fields are required
- Email must be valid
- Phone number must be at least 10 digits
- Date must be in the future
- Time must be in valid 24-hour format
- First and last names must be at least 2 characters
- Guest count must be between 1 and 20

### Responsive Design

- Desktop: Full layout with all elements visible
- Tablet (768px and below): Optimized spacing and font sizes
- Mobile (480px and below): Single column layout, touch-friendly buttons

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Vitest**: Unit testing framework
- **React Testing Library**: Component testing utilities
- **CSS3**: Styling with Grid and Flexbox
- **HTML5**: Semantic markup

## Future Enhancements

- Backend API integration for real reservation submission
- Email confirmation system
- Calendar view for date selection
- Real-time availability checking
- User authentication
- Reservation management dashboard
- Payment integration

## License

All rights reserved © 2024 Little Lemon Restaurant
