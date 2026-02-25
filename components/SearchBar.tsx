'use client';

import { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Book } from '@/lib/store';

export default function SearchBar({ className = "mb-16", books = [] }: { className?: string, books?: Book[] }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const highlightMatch = (text: string, query: string) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <>
        {parts.map((part, index) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <span key={index} className="bg-[#FCD553] text-gray-900 rounded-sm px-0.5">
              {part}
            </span>
          ) : (
            part
          )
        )}
      </>
    );
  };

  const filteredBooks = books.filter((book) => {
    const searchLower = query.toLowerCase();
    return (
      book.title.toLowerCase().includes(searchLower) ||
      book.author.toLowerCase().includes(searchLower) ||
      book.isbn.includes(searchLower)
    );
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={`relative w-full max-w-md z-50 ${className}`}>
      <div className="flex items-center bg-white rounded-full p-2 shadow-sm border border-gray-100">
        <input 
          type="text" 
          placeholder="Find your book by title, author, or ISBN..." 
          className="flex-1 bg-transparent px-4 outline-none text-sm"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        <button className="bg-[#226C63] text-white w-10 h-10 sm:w-auto sm:px-8 sm:py-3 rounded-full text-sm font-medium hover:bg-[#1a524b] transition-colors flex items-center justify-center">
          <Search size={18} className="sm:hidden" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </div>

      {isOpen && query.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {filteredBooks.length > 0 ? (
            <div className="max-h-80 overflow-y-auto py-2">
              {filteredBooks.map((book) => (
                <Link 
                  key={book.id} 
                  href={`/book/${book.id}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors"
                >
                  <div className="relative w-12 h-16 shrink-0 rounded overflow-hidden">
                    <Image 
                      src={book.coverImage} 
                      alt={book.title} 
                      fill 
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 truncate">
                      {highlightMatch(book.title, query)}
                    </h4>
                    <p className="text-sm text-gray-500 truncate">
                      {highlightMatch(book.author, query)}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      ISBN: {highlightMatch(book.isbn, query)}
                    </p>
                  </div>
                  <div className="text-[#226C63] font-bold">
                    ${book.price}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-gray-500">
              No books found matching &quot;{query}&quot;
            </div>
          )}
        </div>
      )}
    </div>
  );
}
