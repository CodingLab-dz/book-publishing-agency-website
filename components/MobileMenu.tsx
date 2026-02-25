'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="p-2 -mr-2 text-[#226C63] hover:bg-gray-100 rounded-full transition-colors"
        aria-label="Open menu"
      >
        <Menu size={24} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div 
            className="fixed inset-0 bg-black/50 transition-opacity" 
            onClick={() => setIsOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-2 font-serif font-bold text-2xl text-[#226C63]">
                <div className="w-6 h-6 bg-[#226C63] rounded-sm flex items-center justify-center">
                  <div className="w-3 h-4 bg-[#FDFBF5] rounded-sm"></div>
                </div>
                Book
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 -mr-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col p-6 gap-6 text-lg font-medium">
              <Link href="#" onClick={() => setIsOpen(false)} className="hover:text-[#226C63] transition-colors">About</Link>
              <Link href="/books" onClick={() => setIsOpen(false)} className="hover:text-[#226C63] transition-colors">Book</Link>
              <Link href="#" onClick={() => setIsOpen(false)} className="hover:text-[#226C63] transition-colors">Popular</Link>
              <Link href="#" onClick={() => setIsOpen(false)} className="hover:text-[#226C63] transition-colors">Help</Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
