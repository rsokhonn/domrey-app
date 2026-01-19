'use client';

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { user } = useAuth();
  const { cart, updateQuantity, removeFromCart, clearCart, getTotalAmount } = useCart();
  const { addOrder } = useOrders();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'customer') {
      router.push('/login');
    }
  }, [user, router]);

  if (!user || user.role !== 'customer') {
    return null;
  }

  const handleSubmitOrder = () => {
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    addOrder(user.tableNumber!, user.name, cart, false);
    clearCart();
    alert('Order submitted successfully! The cashier will process it shortly.');
    router.push('/customer');
  };

  const handleRequestBill = () => {
    addOrder(user.tableNumber!, user.name, [], true);
    alert('Bill request sent! The cashier will process it shortly.');
    router.push('/customer');
  };

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 border-b border-gray-800">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={() => router.push('/customer')}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold">Your Order</h1>
        </div>
        <p className="text-gray-400 text-sm ml-14">
          Table {user.tableNumber}
        </p>
      </div>

      {/* Cart Items */}
      <div className="px-6 py-6">
        {cart.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-gray-400 text-lg mb-2">Your cart is empty</p>
            <p className="text-gray-500 text-sm">Add some items to get started</p>
            <button
              onClick={() => router.push('/customer')}
              className="mt-6 px-8 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-xl hover:from-yellow-600 hover:to-yellow-700 transition-all"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gray-800 rounded-xl flex items-center justify-center text-2xl">
                      {item.category === 'cocktails' && '🍸'}
                      {item.category === 'whiskey' && '🥃'}
                      {item.category === 'beer' && '🍺'}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-1">
                        {item.name}
                      </h3>
                      <p className="text-gray-400 text-sm mb-3">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="text-xl font-bold text-yellow-500">
                          ${item.price}
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                            </svg>
                          </button>
                          <span className="w-8 text-center font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                            </svg>
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="ml-2 p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-yellow-900/30 p-6">
              <h3 className="text-lg font-bold mb-4">Order Summary</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${getTotalAmount().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Service Charge (10%)</span>
                  <span>${(getTotalAmount() * 0.1).toFixed(2)}</span>
                </div>
                <div className="h-px bg-gray-800 my-3"></div>
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-yellow-500">
                    ${(getTotalAmount() * 1.1).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-lg border-t border-gray-800 px-6 py-4">
        <div className="max-w-md mx-auto space-y-3">
          {cart.length > 0 && (
            <button
              onClick={handleSubmitOrder}
              className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-xl hover:from-yellow-600 hover:to-yellow-700 transition-all shadow-lg"
            >
              Submit Order
            </button>
          )}
          <button
            onClick={handleRequestBill}
            className="w-full py-4 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-700 transition-all border border-gray-700"
          >
            Request Bill
          </button>
        </div>
      </div>
    </div>
  );
}
