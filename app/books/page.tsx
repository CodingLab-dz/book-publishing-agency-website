import { getBooks } from '@/lib/store';
import Image from 'next/image';
import Link from 'next/link';
import HeaderCartIcon from '@/components/HeaderCartIcon';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SortSelect from '@/components/SortSelect';
import SearchBar from '@/components/SearchBar';
import MobileMenu from '@/components/MobileMenu';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

export default async function BooksPage({ searchParams }: { searchParams: Promise<{ page?: string; sort?: string }> }) {
  const books = getBooks();
  const params = await searchParams;
  const currentPage = parseInt(params.page || '1', 10);
  const sortParam = params.sort || 'default';
  const itemsPerPage = 8;
  
  // Clone the books array so we can sort it safely
  let sortedBooks = [...books];
  
  if (sortParam === 'price-asc') {
    sortedBooks.sort((a, b) => a.price - b.price);
  } else if (sortParam === 'price-desc') {
    sortedBooks.sort((a, b) => b.price - a.price);
  } else if (sortParam === 'date-desc') {
    sortedBooks.sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
  } else if (sortParam === 'date-asc') {
    sortedBooks.sort((a, b) => new Date(a.publicationDate).getTime() - new Date(b.publicationDate).getTime());
  } else if (sortParam === 'popularity') {
    sortedBooks.sort((a, b) => b.salesCount - a.salesCount);
  }
  
  const totalBooks = sortedBooks.length;
  const totalPages = Math.ceil(totalBooks / itemsPerPage);
  
  // Ensure current page is within bounds
  const validPage = Math.max(1, Math.min(currentPage, totalPages));
  
  const startIndex = (validPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBooks = sortedBooks.slice(startIndex, endIndex);

  return (
    <main className="min-h-screen bg-[#FDFBF5] flex flex-col">
      {/* HEADER */}
      <header className="px-8 lg:px-20 py-8 flex items-center justify-between border-b border-gray-200/50 bg-[#FDFBF5] sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2 font-serif font-bold text-2xl text-[#226C63]">
          <div className="w-6 h-6 bg-[#226C63] rounded-sm flex items-center justify-center">
            <div className="w-3 h-4 bg-[#FDFBF5] rounded-sm"></div>
          </div>
          Book
        </Link>
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-[#226C63] transition-colors">Home</Link>
          <Link href="/books" className="text-[#226C63] transition-colors">All Books</Link>
        </nav>
        <div className="flex items-center gap-4 lg:gap-6">
          <HeaderCartIcon className="text-[#226C63]" />
          <div className="lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-8 lg:px-20 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-[#1E1E1E] mb-4">All Books</h1>
            <p className="text-gray-500">Showing {startIndex + 1}-{Math.min(endIndex, totalBooks)} of {totalBooks} books</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full md:w-auto">
            <SearchBar books={books} className="w-full sm:w-80 md:w-96 mb-0" />
            <Suspense fallback={<div className="h-10 w-48 bg-gray-100 rounded-lg animate-pulse"></div>}>
              <SortSelect />
            </Suspense>
          </div>
        </div>

        {/* BOOKS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {currentBooks.map((book) => (
            <Link href={`/book/${book.id}`} key={book.id} className="flex flex-col group cursor-pointer">
              <div className="bg-[#226C63] pt-12 pb-8 px-8 rounded-t-3xl rounded-br-3xl relative mb-6 transition-transform group-hover:-translate-y-2 duration-300">
                <div className="absolute top-4 left-4 w-6 h-6 border-2 border-white/20 rounded-sm"></div>
                <div className="relative w-full aspect-[3/4] shadow-xl">
                  <Image src={book.coverImage} alt={book.title} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg group-hover:text-[#226C63] transition-colors line-clamp-1" title={book.title}>{book.title}</h3>
                <span className="font-bold text-lg shrink-0 ml-2">${book.price}</span>
              </div>
              <p className="text-sm text-gray-500 mb-2">{book.author}</p>
              <p className="text-sm text-gray-600 line-clamp-2">{book.description}</p>
            </Link>
          ))}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2">
            <Link 
              href={`/books?page=${validPage - 1}${sortParam !== 'default' ? `&sort=${sortParam}` : ''}`}
              className={`w-10 h-10 flex items-center justify-center rounded-full border ${validPage === 1 ? 'border-gray-200 text-gray-300 pointer-events-none' : 'border-gray-300 text-gray-700 hover:border-[#226C63] hover:text-[#226C63] transition-colors'}`}
              aria-disabled={validPage === 1}
            >
              <ChevronLeft size={20} />
            </Link>
            
            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              const isActive = pageNum === validPage;
              return (
                <Link 
                  key={pageNum}
                  href={`/books?page=${pageNum}${sortParam !== 'default' ? `&sort=${sortParam}` : ''}`}
                  className={`w-10 h-10 flex items-center justify-center rounded-full font-medium transition-colors ${isActive ? 'bg-[#226C63] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {pageNum}
                </Link>
              );
            })}

            <Link 
              href={`/books?page=${validPage + 1}${sortParam !== 'default' ? `&sort=${sortParam}` : ''}`}
              className={`w-10 h-10 flex items-center justify-center rounded-full border ${validPage === totalPages ? 'border-gray-200 text-gray-300 pointer-events-none' : 'border-gray-300 text-gray-700 hover:border-[#226C63] hover:text-[#226C63] transition-colors'}`}
              aria-disabled={validPage === totalPages}
            >
              <ChevronRight size={20} />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
