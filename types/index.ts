export type UserRole = 'customer' | 'cashier';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  tableNumber?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'cocktails' | 'whiskey' | 'beer';
  image: string;
  isHighlight?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type OrderStatus = 'pending' | 'sent_to_kitchen' | 'completed' | 'canceled';

export interface Order {
  id: string;
  tableNumber: number;
  customerName: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  timestamp: Date;
  isBillRequest?: boolean;
}
