'use client';

import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from './CartContext';
import { useState } from 'react';
import { motion } from 'motion/react';

type AddToCartButtonProps = {
  book: {
    id: string;
    title: string;
    price: number;
    coverImage: string;
    author: string;
  };
};

export default function AddToCartButton({ book }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id: book.id,
      title: book.title,
      price: book.price,
      image: book.coverImage,
      author: book.author,
    });
    
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  return (
    <motion.button 
      onClick={handleAddToCart}
      whileTap={{ scale: 0.95 }}
      animate={{
        backgroundColor: isAdded ? '#10B981' : '#226C63',
        scale: isAdded ? [1, 1.05, 1] : 1,
      }}
      transition={{ duration: 0.3 }}
      className={`flex-1 text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 shadow-lg ${
        isAdded ? 'shadow-emerald-500/30' : 'shadow-[#226C63]/30 hover:bg-[#1a524b]'
      } transition-shadow`}
    >
      {isAdded ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2"
        >
          <Check size={20} />
          Added to Cart
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2"
        >
          <ShoppingCart size={20} />
          Add to Cart
        </motion.div>
      )}
    </motion.button>
  );
}
