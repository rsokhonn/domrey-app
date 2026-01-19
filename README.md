# Domrey Lounge

A premium web-based ordering system for Domrey Lounge with a sophisticated dark theme UI and dual-role authentication.

## Features

### Customer Features
- **Login**: Enter name and table number to access the menu
- **Browse Menu**: View items by category (Cocktails, Whiskey, Beer)
- **Highlighted Items**: Featured cocktails displayed prominently
- **Shopping Cart**: Add items, adjust quantities, and review orders
- **Submit Orders**: Send orders directly to the cashier queue
- **Request Bill**: Request bill payment at any time

### Cashier Features
- **Dashboard**: View real-time statistics (pending, processing, completed orders)
- **Order Queue**: See all pending orders with table numbers and timestamps
- **Order Management**:
  - View detailed order information
  - Send orders to kitchen
  - Mark orders as completed
  - Cancel orders when needed
- **Bill Requests**: Handle customer bill requests separately
- **Order Status Tracking**: Monitor orders through different stages

## Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS with custom dark theme
- **State Management**: React Context API
- **Routing**: Next.js App Router

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd domrey-app
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
domrey-app/
├── app/
│   ├── login/           # Login page for customers and cashiers
│   ├── customer/        # Customer interface
│   │   └── cart/        # Shopping cart and order submission
│   ├── cashier/         # Cashier dashboard
│   └── layout.tsx       # Root layout with providers
├── contexts/
│   ├── AuthContext.tsx  # Authentication state management
│   ├── CartContext.tsx  # Shopping cart state management
│   └── OrderContext.tsx # Order queue management
├── data/
│   └── menuItems.ts     # Menu items data
└── types/
    └── index.ts         # TypeScript type definitions
```

## Usage Guide

### For Customers

1. **Login**: Select "Customer" role, enter your name and table number
2. **Browse**: Navigate between Cocktails, Whiskey, and Beer tabs
3. **Add to Cart**: Click on any item to add it to your cart
4. **View Cart**: Click the cart icon in the bottom navigation
5. **Adjust Quantities**: Use +/- buttons to modify item quantities
6. **Submit Order**: Click "Submit Order" when ready
7. **Request Bill**: Click "Request Bill" when finished

### For Cashiers

1. **Login**: Select "Cashier" role and enter your name
2. **View Queue**: See all pending orders in the dashboard
3. **Process Orders**: Click on an order to view details
4. **Send to Kitchen**: Mark orders to be prepared
5. **Handle Bills**: Process bill requests from customers
6. **Complete Orders**: Mark orders as completed when done
7. **Cancel**: Cancel orders if needed

## Design Features

- **Premium Dark Theme**: Sophisticated black background with gold accents
- **Responsive Design**: Works seamlessly on mobile and desktop devices
- **Smooth Animations**: Polished transitions and hover effects
- **Intuitive Navigation**: Easy-to-use bottom navigation for customers
- **Real-time Updates**: Orders appear instantly in cashier queue
- **Visual Feedback**: Clear status indicators and confirmation messages

## Menu Categories

### Cocktails
- Negroni, Dry Martini, Mojito (Highlighted)
- Old Fashioned, Margarita, Whiskey Sour, Manhattan, Espresso Martini

### Whiskey
- Macallan 12, Glenfiddich 15, Johnnie Walker Blue, Lagavulin 16

### Beer
- Angkor Beer, Cambodia Beer, Heineken, Tiger Beer

## License

Proprietary - All rights reserved

## Support

For issues or questions, please contact the development team.
