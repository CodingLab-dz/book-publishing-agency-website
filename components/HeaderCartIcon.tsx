'use client';

import { ShoppingCart } from 'lucide-react';
import { useCart } from './CartContext';

export default function HeaderCartIcon({ className = "" }: { className?: string }) {
  const { cartCount, toggleCart } = useCart();

  return (
    <button 
      onClick={toggleCart}
      className={`relative p-2 hover:bg-black/5 rounded-full transition-colors ${className}`}
      aria-label="Open cart"
    >
      <ShoppingCart size={20} />
      {cartCount > 0 && (
        <span className="absolute top-0 right-0 bg-[#FCD553] text-gray-900 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm transform translate-x-1 -translate-y-1">
          {cartCount}
        </span>
      )}
    </button>
  );
}
