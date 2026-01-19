# Domrey Lounge - Quick Start Guide

## Run the Application

1. **Start the development server:**
```bash
npm run dev
```

2. **Open your browser:**
Navigate to: http://localhost:3000

3. **You'll be redirected to the login page**

## Test the Application

### As a Customer:

1. **Login Page:**
   - Select "Customer" 
   - Enter your name (e.g., "Marcus")
   - Enter table number (e.g., "5")
   - Click "Continue"

2. **Home Page:**
   - See personalized greeting with your name
   - Browse highlighted cocktails (Negroni, Dry Martini, Mojito)
   - Switch between tabs: Cocktails, Whiskey, Beer
   - Click any item to add to cart

3. **Cart:**
   - Click cart icon in bottom navigation
   - Adjust quantities with +/- buttons
   - See total with 10% service charge
   - Submit order or request bill

### As a Cashier:

1. **Login Page:**
   - Select "Cashier"
   - Enter your name
   - Click "Continue"

2. **Dashboard:**
   - View pending orders count
   - See all orders in queue
   - Click any order to view details

3. **Order Management:**
   - View full order details
   - Click "Send to Kitchen" for regular orders
   - Click "Mark as Settled" for bill requests
   - Cancel if needed

## URLs

- **Login:** http://localhost:3000/login
- **Customer Home:** http://localhost:3000/customer
- **Customer Cart:** http://localhost:3000/customer/cart
- **Cashier Dashboard:** http://localhost:3000/cashier
