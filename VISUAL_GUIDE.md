# Domrey Lounge - Visual Guide

## 🎨 Color Scheme
- **Background:** Pure black (#000000)
- **Primary Accent:** Gold gradient (#fbbf24 to #d97706)
- **Cards:** Dark gray with transparency (bg-gray-900/50)
- **Borders:** Gold/yellow with transparency
- **Text:** White for primary, gray-400 for secondary

## 📱 Pages Overview

### 1. Login Page (`/login`)
```
┌─────────────────────────────────────┐
│                                     │
│         Domrey Lounge               │ ← Gold gradient text
│     Premium Experience Awaits       │
│                                     │
│  ┌───────────────────────────────┐ │
│  │      Welcome                   │ │
│  │                                │ │
│  │  I am a:                       │ │
│  │  [Customer] [Cashier]          │ ← Gold buttons
│  │                                │ │
│  │  Name: ____________            │ │
│  │  Table Number: ____            │ │
│  │                                │ │
│  │  [     Continue      ]         │ ← Gold button
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

### 2. Customer Home (`/customer`)
```
┌─────────────────────────────────────┐
│ Good afternoon!                  👤 │
│ Hello! Marcus                       │
│ Table 5                             │
│                                     │
│ ┌─────────────────────────────────┐│
│ │  Bold. Smooth.            🥃    ││ ← Premium ad card
│ │  Distinguished.                 ││
│ │  Premium whiskey...             ││
│ └─────────────────────────────────┘│
│                                     │
│ [Cocktails] [Whiskey] [Beer]       │ ← Category tabs
│ ━━━━━━━                            │
│                                     │
│ Highlight                  View all │
│                                     │
│ ┌─────────────────────────────────┐│
│ │ 🍸  Negroni        $16         ││ ← Highlighted items
│ │     Bold & Bitter              ││
│ └─────────────────────────────────┘│
│ ┌─────────────────────────────────┐│
│ │ 🍸  Dry Martini    $18         ││
│ │     Classic & Elegant          ││
│ └─────────────────────────────────┘│
│                                     │
│ All Cocktails                       │
│ [More items...]                     │
│                                     │
├─────────────────────────────────────┤
│  🏠      🔍      🛒(2)      ⏰      │ ← Bottom nav
└─────────────────────────────────────┘
```

### 3. Cart Page (`/customer/cart`)
```
┌─────────────────────────────────────┐
│ ← Your Order                        │
│   Table 5                           │
├─────────────────────────────────────┤
│                                     │
│ ┌─────────────────────────────────┐│
│ │ 🍸  Negroni               $16   ││
│ │     Bold & Bitter               ││
│ │     [-]  2  [+]  [🗑️]          ││
│ └─────────────────────────────────┘│
│ ┌─────────────────────────────────┐│
│ │ 🍸  Mojito                $14   ││
│ │     Refreshing & Minty          ││
│ │     [-]  1  [+]  [🗑️]          ││
│ └─────────────────────────────────┘│
│                                     │
│ ┌─────────────────────────────────┐│
│ │ Order Summary                   ││
│ │ Subtotal           $46.00       ││
│ │ Service (10%)       $4.60       ││
│ │ ─────────────────────────────   ││
│ │ Total              $50.60       ││ ← Gold text
│ └─────────────────────────────────┘│
├─────────────────────────────────────┤
│ [     Submit Order     ]            │ ← Gold button
│ [    Request Bill      ]            │ ← Gray button
└─────────────────────────────────────┘
```

### 4. Cashier Dashboard (`/cashier`)
```
┌─────────────────────────────────────┐
│ Cashier Dashboard          [Logout] │
│ Welcome, John                       │
│                                     │
│ ┌─────┐  ┌─────┐  ┌─────┐         │
│ │  3  │  │  1  │  │  5  │         │ ← Stats cards
│ │Pend │  │Proc │  │Comp │         │
│ └─────┘  └─────┘  └─────┘         │
│                                     │
│ ● Pending Orders                    │
│                                     │
│ ┌─────────────────────────────────┐│
│ │  5   Table 5        $46.00     ││ ← Order card
│ │      Marcus         2:30 PM    ││
│ │      3 items                   ││
│ └─────────────────────────────────┘│
│ ┌─────────────────────────────────┐│
│ │  3   Table 3        $28.00     ││
│ │      Sarah          2:35 PM    ││
│ │      📄 Bill Request            ││ ← Bill request
│ └─────────────────────────────────┘│
│                                     │
│ ● Processing                        │
│ [Orders in kitchen...]              │
└─────────────────────────────────────┘
```

### 5. Order Detail Modal (Cashier)
```
┌─────────────────────────────────────┐
│ Order Details               [✕]     │
│                                     │
│  5   Table 5                        │
│      Marcus                         │
├─────────────────────────────────────┤
│ Items                               │
│                                     │
│ 🍸 Negroni                          │
│    $16 × 2                   $32.00 │
│                                     │
│ 🍸 Mojito                           │
│    $14 × 1                   $14.00 │
│                                     │
│ ┌─────────────────────────────────┐│
│ │ Subtotal           $46.00       ││
│ │ Service (10%)       $4.60       ││
│ │ ─────────────────────────────   ││
│ │ Total              $50.60       ││
│ └─────────────────────────────────┘│
│                                     │
│ [   Send to Kitchen    ]            │ ← Gold button
│ [    Cancel Order      ]            │ ← Gray button
└─────────────────────────────────────┘
```

## 🎯 Interactive Features

### Customer Flow:
1. Login → Browse Menu → Add to Cart → Submit Order
2. Login → Request Bill (anytime)

### Cashier Flow:
1. View Orders → Click Order → Send to Kitchen → Mark Complete
2. View Bill Request → Click → Mark as Settled

## 🌐 Responsive Design
- Mobile-first approach
- Works on phones, tablets, and desktops
- Bottom navigation for easy thumb access on mobile
- Touch-friendly buttons and controls
