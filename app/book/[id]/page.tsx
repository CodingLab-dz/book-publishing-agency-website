import { getBook } from '@/lib/store';
import { ArrowLeft, Star, BookOpen, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCartButton from '@/components/AddToCartButton';
import HeaderCartIcon from '@/components/HeaderCartIcon';
import MobileMenu from '@/components/MobileMenu';

export const dynamic = 'force-dynamic';

export default async function BookDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = getBook(id);

  if (!book) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FDFBF5] flex flex-col">
      {/* HEADER */}
      <header className="px-8 lg:px-20 py-8 flex items-center justify-between border-b border-gray-200/50">
        <Link href="/" className="flex items-center gap-2 font-serif font-bold text-2xl text-[#226C63]">
          <div className="w-6 h-6 bg-[#226C63] rounded-sm flex items-center justify-center">
            <div className="w-3 h-4 bg-[#FDFBF5] rounded-sm"></div>
          </div>
          Book
        </Link>
        <div className="flex items-center gap-4 lg:gap-6">
          <Link href="/" className="hidden sm:flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#226C63] transition-colors">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <HeaderCartIcon className="text-[#226C63]" />
          <div className="lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </header>

      {/* BOOK DETAILS */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-8 lg:px-20 py-16 flex flex-col lg:flex-row gap-16">
        
        {/* Left Side - Images */}
        <div className="w-full lg:w-5/12 flex flex-col gap-6">
          <div className="bg-[#226C63] pt-16 pb-12 px-12 rounded-t-3xl rounded-br-3xl relative">
            <div className="absolute top-6 left-6 w-8 h-8 border-2 border-white/20 rounded-sm"></div>
            <div className="relative w-full aspect-[3/4] shadow-2xl">
              <Image 
                src={book.coverImage} 
                alt={book.title} 
                fill 
                className="object-cover rounded-sm" 
                referrerPolicy="no-referrer" 
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {book.additionalImages.map((img, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden shadow-md">
                <Image 
                  src={img} 
                  alt={`${book.title} detail ${index + 1}`} 
                  fill 
                  className="object-cover hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Info */}
        <div className="w-full lg:w-7/12 flex flex-col justify-center">
          <div className="mb-4 flex items-center gap-4">
            <span className="bg-[#FCD553] text-gray-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Bestseller
            </span>
            <div className="flex items-center gap-1 text-sm font-medium text-gray-600">
              <Star size={16} className="fill-[#FCD553] text-[#FCD553]" />
              4.9 (2.4k reviews)
            </div>
          </div>

          <h1 className="font-serif text-5xl lg:text-6xl font-bold text-[#1E1E1E] mb-2">
            {book.title}
          </h1>
          <p className="text-xl text-gray-500 mb-8 font-medium">by {book.author}</p>

          <div className="flex items-end gap-4 mb-10">
            <span className="text-4xl font-bold text-[#226C63]">${book.price}</span>
            <span className="text-lg text-gray-400 line-through mb-1">${(book.price * 1.2).toFixed(2)}</span>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-12">
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#FDFBF5] flex items-center justify-center text-[#226C63]">
                <TrendingUp size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Total Sales</p>
                <p className="text-xl font-bold text-gray-900">{book.sales}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#FDFBF5] flex items-center justify-center text-[#226C63]">
                <BookOpen size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Pages</p>
                <p className="text-xl font-bold text-gray-900">320</p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-xl font-bold mb-4 text-gray-900">About this book</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {book.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <AddToCartButton book={book} />
            <button className="flex-1 bg-white text-[#226C63] border-2 border-[#226C63] px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-colors">
              Read Sample
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
