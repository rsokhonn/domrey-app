'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useRouter } from 'next/navigation';
import { menuItems } from '@/data/menuItems';
import { MenuItem } from '@/types';

type Category = 'cocktails' | 'whiskey' | 'beer';

export default function CustomerHome() {
  const { user, logout } = useAuth();
  const { addToCart, cart } = useCart();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<Category>('cocktails');
  const [greeting, setGreeting] = useState('Good afternoon!');

  useEffect(() => {
    if (!user || user.role !== 'customer') {
      router.push('/login');
    }

    // Set greeting based on time
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning!');
    else if (hour < 18) setGreeting('Good afternoon!');
    else setGreeting('Good evening!');
  }, [user, router]);

  if (!user || user.role !== 'customer') {
    return null;
  }

  const filteredItems = menuItems.filter(item => item.category === selectedCategory);
  const highlightItems = menuItems.filter(item => item.isHighlight);

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-gray-400 text-sm mb-2">{greeting}</p>
            <h1 className="text-3xl font-bold">
              Hello! <span className="text-yellow-500">{user.name}</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">Table {user.tableNumber}</p>
          </div>
          <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-2xl relative">
            👤
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-black"></div>
          </div>
        </div>

        {/* Premium Ad Card */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 border border-yellow-900/30 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              Bold. Smooth.
              <br />
              Distinguished.
            </h2>
            <p className="text-gray-400 text-sm">
              Premium whiskey for
              <br />
              the discerning
              <br />
              gentleman.
            </p>
          </div>
          <div className="text-6xl">🥃</div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="px-6 mb-6">
        <div className="flex gap-6 border-b border-gray-800">
          <button
            onClick={() => setSelectedCategory('cocktails')}
            className={`pb-3 px-1 font-medium transition-all relative ${
              selectedCategory === 'cocktails'
                ? 'text-white'
                : 'text-gray-500'
            }`}
          >
            Cocktails
            {selectedCategory === 'cocktails' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full"></div>
            )}
          </button>
          <button
            onClick={() => setSelectedCategory('whiskey')}
            className={`pb-3 px-1 font-medium transition-all relative ${
              selectedCategory === 'whiskey'
                ? 'text-white'
                : 'text-gray-500'
            }`}
          >
            Whiskey
            {selectedCategory === 'whiskey' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full"></div>
            )}
          </button>
          <button
            onClick={() => setSelectedCategory('beer')}
            className={`pb-3 px-1 font-medium transition-all relative ${
              selectedCategory === 'beer'
                ? 'text-white'
                : 'text-gray-500'
            }`}
          >
            Beer
            {selectedCategory === 'beer' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full"></div>
            )}
          </button>
        </div>
      </div>

      {/* Highlight Section (only for cocktails) */}
      {selectedCategory === 'cocktails' && (
        <div className="px-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-yellow-500">Highlight</h2>
            <button className="text-yellow-500 text-sm">View all</button>
          </div>

          <div className="space-y-4">
            {highlightItems.map((item) => (
              <div
                key={item.id}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-4 flex items-center gap-4 hover:border-yellow-900/50 transition-colors cursor-pointer"
                onClick={() => handleAddToCart(item)}
              >
                <div className="w-20 h-20 bg-gray-800 rounded-xl flex items-center justify-center text-3xl">
                  🍸
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
                <div className="text-2xl font-bold text-yellow-500">
                  ${item.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Items in Category */}
      <div className="px-6">
        <h2 className="text-xl font-bold mb-4">
          {selectedCategory === 'cocktails' && 'All Cocktails'}
          {selectedCategory === 'whiskey' && 'Whiskey Collection'}
          {selectedCategory === 'beer' && 'Beer Selection'}
        </h2>

        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-4 flex items-center gap-4 hover:border-yellow-900/50 transition-colors cursor-pointer"
              onClick={() => handleAddToCart(item)}
            >
              <div className="w-20 h-20 bg-gray-800 rounded-xl flex items-center justify-center text-3xl">
                {selectedCategory === 'cocktails' && '🍸'}
                {selectedCategory === 'whiskey' && '🥃'}
                {selectedCategory === 'beer' && '🍺'}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">{item.name}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
              <div className="text-2xl font-bold text-yellow-500">
                ${item.price}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-lg border-t border-gray-800 px-8 py-4">
        <div className="max-w-md mx-auto flex justify-around items-center">
          <button className="p-3 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
          </button>
          <button className="p-3 text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            onClick={() => router.push('/customer/cart')}
            className="p-3 text-gray-400 hover:text-white transition-colors relative"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
            {cart.length > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>
          <button
            onClick={logout}
            className="p-3 text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
