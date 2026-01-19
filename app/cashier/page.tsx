'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useOrders } from '@/contexts/OrderContext';
import { useRouter } from 'next/navigation';
import { Order, OrderStatus } from '@/types';

export default function CashierDashboard() {
  const { user, logout } = useAuth();
  const { orders, updateOrderStatus } = useOrders();
  const router = useRouter();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!user || user.role !== 'cashier') {
      router.push('/login');
    }
  }, [user, router]);

  if (!user || user.role !== 'cashier') {
    return null;
  }

  const pendingOrders = orders.filter(order => order.status === 'pending');
  const processingOrders = orders.filter(order => order.status === 'sent_to_kitchen');
  const completedOrders = orders.filter(order =>
    order.status === 'completed' || order.status === 'canceled'
  );

  const handleOrderAction = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status);
    setSelectedOrder(null);
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-gray-900 to-black px-6 pt-8 pb-6 border-b border-gray-800">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold">
              Cashier <span className="text-yellow-500">Dashboard</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Welcome, {user.name}
            </p>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors text-sm"
          >
            Logout
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-yellow-900/30 p-4">
            <div className="text-2xl font-bold text-yellow-500">
              {pendingOrders.length}
            </div>
            <div className="text-gray-400 text-xs mt-1">Pending</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-blue-900/30 p-4">
            <div className="text-2xl font-bold text-blue-500">
              {processingOrders.length}
            </div>
            <div className="text-gray-400 text-xs mt-1">Processing</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-green-900/30 p-4">
            <div className="text-2xl font-bold text-green-500">
              {completedOrders.length}
            </div>
            <div className="text-gray-400 text-xs mt-1">Completed</div>
          </div>
        </div>
      </div>

      {/* Pending Orders Queue */}
      <div className="px-6 py-6">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
          Pending Orders
        </h2>

        {pendingOrders.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-5xl mb-3">✅</div>
            <p className="text-gray-400">No pending orders</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pendingOrders.map((order) => (
              <div
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-yellow-900/30 p-4 hover:border-yellow-500/50 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center">
                      <span className="text-xl font-bold text-yellow-500">
                        {order.tableNumber}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">
                        Table {order.tableNumber}
                      </h3>
                      <p className="text-gray-400 text-sm">{order.customerName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-yellow-500">
                      ${order.totalAmount.toFixed(2)}
                    </div>
                    <div className="text-gray-400 text-xs">
                      {formatTime(order.timestamp)}
                    </div>
                  </div>
                </div>

                {order.isBillRequest ? (
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                    </svg>
                    <span className="text-blue-500 text-sm font-medium">
                      Bill Request
                    </span>
                  </div>
                ) : (
                  <div className="text-gray-400 text-sm">
                    {order.items.length} item(s)
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Processing Orders */}
      {processingOrders.length > 0 && (
        <div className="px-6 py-6 border-t border-gray-800">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            Processing
          </h2>

          <div className="space-y-3">
            {processingOrders.map((order) => (
              <div
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-blue-900/30 p-4 hover:border-blue-500/50 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                      <span className="text-xl font-bold text-blue-500">
                        {order.tableNumber}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">
                        Table {order.tableNumber}
                      </h3>
                      <p className="text-gray-400 text-sm">{order.customerName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-500">
                      ${order.totalAmount.toFixed(2)}
                    </div>
                    <div className="text-gray-400 text-xs">
                      {formatTime(order.timestamp)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-end justify-center z-50">
          <div className="bg-gray-900 rounded-t-3xl border-t border-gray-800 w-full max-w-md max-h-[85vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gray-900 border-b border-gray-800 px-6 py-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold">Order Details</h2>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 hover:bg-gray-800 rounded-full transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                  <span className="text-lg font-bold text-yellow-500">
                    {selectedOrder.tableNumber}
                  </span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Table {selectedOrder.tableNumber}</p>
                  <p className="text-white font-medium">{selectedOrder.customerName}</p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="px-6 py-6">
              {selectedOrder.isBillRequest ? (
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6 text-center mb-6">
                  <svg className="w-16 h-16 text-blue-500 mx-auto mb-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                  </svg>
                  <h3 className="text-xl font-bold text-blue-500 mb-2">
                    Bill Request
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Customer requested the bill for their table
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-bold mb-3">Items</h3>
                  <div className="space-y-3 mb-6">
                    {selectedOrder.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between bg-gray-800/50 rounded-xl p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center">
                            {item.category === 'cocktails' && '🍸'}
                            {item.category === 'whiskey' && '🥃'}
                            {item.category === 'beer' && '🍺'}
                          </div>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-gray-400 text-sm">
                              ${item.price} × {item.quantity}
                            </p>
                          </div>
                        </div>
                        <div className="text-yellow-500 font-bold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between text-gray-400 mb-2">
                      <span>Subtotal</span>
                      <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400 mb-2">
                      <span>Service (10%)</span>
                      <span>${(selectedOrder.totalAmount * 0.1).toFixed(2)}</span>
                    </div>
                    <div className="h-px bg-gray-700 my-3"></div>
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total</span>
                      <span className="text-yellow-500">
                        ${(selectedOrder.totalAmount * 1.1).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* Action Buttons */}
              {selectedOrder.status === 'pending' && (
                <div className="space-y-3">
                  {selectedOrder.isBillRequest ? (
                    <>
                      <button
                        onClick={() => handleOrderAction(selectedOrder.id, 'completed')}
                        className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-green-700 transition-all"
                      >
                        Mark as Settled
                      </button>
                      <button
                        onClick={() => handleOrderAction(selectedOrder.id, 'canceled')}
                        className="w-full py-4 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-700 transition-all"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleOrderAction(selectedOrder.id, 'sent_to_kitchen')}
                        className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-xl hover:from-yellow-600 hover:to-yellow-700 transition-all"
                      >
                        Send to Kitchen
                      </button>
                      <button
                        onClick={() => handleOrderAction(selectedOrder.id, 'canceled')}
                        className="w-full py-4 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-700 transition-all"
                      >
                        Cancel Order
                      </button>
                    </>
                  )}
                </div>
              )}

              {selectedOrder.status === 'sent_to_kitchen' && (
                <button
                  onClick={() => handleOrderAction(selectedOrder.id, 'completed')}
                  className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-green-700 transition-all"
                >
                  Mark as Completed
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
