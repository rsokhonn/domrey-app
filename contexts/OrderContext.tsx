'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order, OrderStatus, CartItem } from '@/types';

interface OrderContextType {
  orders: Order[];
  addOrder: (tableNumber: number, customerName: string, items: CartItem[], isBillRequest?: boolean) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrderById: (orderId: string) => Order | undefined;
  getPendingOrders: () => Order[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const addOrder = (
    tableNumber: number,
    customerName: string,
    items: CartItem[],
    isBillRequest: boolean = false
  ) => {
    const totalAmount = items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const newOrder: Order = {
      id: Math.random().toString(36).substring(7),
      tableNumber,
      customerName,
      items,
      totalAmount,
      status: 'pending',
      timestamp: new Date(),
      isBillRequest,
    };

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const getOrderById = (orderId: string) => {
    return orders.find((order) => order.id === orderId);
  };

  const getPendingOrders = () => {
    return orders.filter((order) => order.status === 'pending');
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        getOrderById,
        getPendingOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
