import { Search, Facebook, Twitter, Instagram, Linkedin, CheckCircle, ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import { getBooks } from '@/lib/store';
import HeaderCartIcon from '@/components/HeaderCartIcon';
import SearchBar from '@/components/SearchBar';
import MobileMenu from '@/components/MobileMenu';

export const dynamic = 'force-dynamic';

export default function Page() {
  const books = getBooks();
  return (
    <main className="min-h-screen flex flex-col">
      {/* HEADER & HERO SECTION */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Side - Cream */}
        <div className="w-full lg:w-1/2 bg-[#FDFBF5] flex flex-col pt-8 px-8 lg:px-20 pb-16 relative z-10">
          <header className="flex items-center justify-between mb-12 lg:mb-24">
            <div className="flex items-center gap-2 font-serif font-bold text-2xl text-[#226C63]">
              <div className="w-6 h-6 bg-[#226C63] rounded-sm flex items-center justify-center">
                <div className="w-3 h-4 bg-[#FDFBF5] rounded-sm"></div>
              </div>
              Book
            </div>
            
            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
              <Link href="#" className="hover:text-[#226C63] transition-colors">About</Link>
              <Link href="/books" className="hover:text-[#226C63] transition-colors">Book</Link>
              <Link href="#" className="hover:text-[#226C63] transition-colors">Popular</Link>
              <Link href="#" className="hover:text-[#226C63] transition-colors">Help</Link>
            </nav>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-4">
              <HeaderCartIcon className="text-[#226C63]" />
              <MobileMenu />
            </div>
          </header>

          <div className="flex-1 flex flex-col justify-center max-w-lg">
            <h1 className="font-serif text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-[#1E1E1E]">
              A book can<br />change your<br />life.
            </h1>
            <p className="text-gray-600 mb-10 text-lg">
              The most search book site on google.
            </p>

            <SearchBar books={books} />

            <div className="flex items-center gap-6 mt-auto">
              <span className="text-sm font-medium text-gray-500">Follow us :</span>
              <div className="flex items-center gap-4">
                <a href="#" className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-[#226C63] transition-colors">
                  <Facebook size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-[#226C63] transition-colors">
                  <Twitter size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-[#226C63] transition-colors">
                  <Instagram size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-[#226C63] transition-colors">
                  <Linkedin size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Teal */}
        <div className="w-full lg:w-1/2 bg-[#226C63] relative flex flex-col pt-8 px-8 lg:px-20 pb-16 overflow-hidden">
          <div className="hidden lg:flex justify-end items-center gap-4 mb-24 relative z-20">
            <HeaderCartIcon className="text-white hover:bg-white/10" />
          </div>

          <div className="flex-1 flex items-center justify-center relative">
            {/* Floating Icons */}
            <div className="absolute top-10 left-20 w-12 h-12 bg-[#8BC34A] rounded-2xl flex items-center justify-center shadow-lg rotate-12">
              <div className="w-6 h-6 border-2 border-white rounded-sm"></div>
            </div>
            <div className="absolute top-20 right-32 w-12 h-12 bg-[#9C27B0] rounded-2xl flex items-center justify-center shadow-lg -rotate-12">
              <div className="w-4 h-4 rounded-full border-2 border-white"></div>
            </div>
            <div className="absolute bottom-32 right-20 w-12 h-12 bg-[#FF9800] rounded-2xl flex items-center justify-center shadow-lg rotate-45">
              <div className="w-6 h-6 border-2 border-white rounded-full"></div>
            </div>

            {/* Hand holding book image */}
            <div className="relative w-[400px] h-[500px] z-10">
              <Image 
                src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop" 
                alt="Hand holding a book" 
                fill
                className="object-contain drop-shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* TRUSTED BY SECTION */}
      <section className="bg-[#FCD553] py-12 px-8 lg:px-20 flex flex-col items-center justify-center">
        <p className="text-sm font-medium mb-8 text-gray-800">Trusted by thousands of companies around the world</p>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-80">
          <span className="font-serif text-2xl font-bold">Google</span>
          <span className="font-serif text-2xl font-bold italic">Disney</span>
          <span className="font-sans text-2xl font-bold tracking-tighter">amazon</span>
          <span className="font-sans text-2xl font-semibold">Microsoft</span>
          <span className="font-serif text-2xl font-bold italic">dribbble</span>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section className="bg-white py-24 px-8 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              About Our Publishing House
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We are a passionate book publishing company dedicated to bringing extraordinary stories to life. Founded on the belief that literature has the power to transform perspectives, we curate a diverse collection of voices from around the globe.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our mission is to bridge the gap between brilliant authors and avid readers, fostering a community where ideas flourish. Whether it&apos;s gripping fiction, insightful non-fiction, or timeless classics, we are committed to excellence in every page we print.
            </p>
            <Link href="#" className="inline-flex items-center gap-2 text-[#226C63] font-bold hover:gap-4 transition-all">
              Learn more about our journey <ArrowRight size={20} />
            </Link>
          </div>
          <div className="w-full lg:w-1/2 relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2228&auto=format&fit=crop" 
              alt="Library interior" 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#226C63]/10 mix-blend-multiply"></div>
          </div>
        </div>
      </section>

      {/* BEST SELLING BOOKS */}
      <section className="bg-[#FDFBF5] py-24 px-8 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-center mb-16">Our Best Selling Book</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {books.map((book) => (
              <Link href={`/book/${book.id}`} key={book.id} className="flex flex-col group cursor-pointer">
                <div className="bg-[#226C63] pt-12 pb-8 px-8 rounded-t-3xl rounded-br-3xl relative mb-6 transition-transform group-hover:-translate-y-2 duration-300">
                  <div className="absolute top-4 left-4 w-6 h-6 border-2 border-white/20 rounded-sm"></div>
                  <div className="relative w-full aspect-[3/4] shadow-xl">
                    <Image src={book.coverImage} alt={book.title} fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg group-hover:text-[#226C63] transition-colors">{book.title}</h3>
                  <span className="font-bold text-lg">${book.price}</span>
                </div>
                <p className="text-sm text-gray-500 mb-2">{book.author}</p>
                <p className="text-sm text-gray-600 line-clamp-2">{book.description.split('.')[0]}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="bg-[#FDFBF5] py-24 px-8 lg:px-20 border-t border-gray-200/50">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative h-[400px] flex items-center justify-center">
            {/* Overlapping Books */}
            <div className="relative w-48 h-72 shadow-2xl z-10 transform -rotate-6 transition-transform hover:rotate-0 duration-300">
              <Image src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400&auto=format&fit=crop" alt="Book 1" fill className="object-cover rounded-sm" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute w-48 h-72 shadow-2xl z-20 transform translate-x-16 translate-y-8 rotate-6 transition-transform hover:rotate-0 duration-300">
              <Image src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=400&auto=format&fit=crop" alt="Book 2" fill className="object-cover rounded-sm" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute w-48 h-72 shadow-2xl z-0 transform -translate-x-16 -translate-y-4 -rotate-12 transition-transform hover:rotate-0 duration-300">
              <Image src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=400&auto=format&fit=crop" alt="Book 3" fill className="object-cover rounded-sm" referrerPolicy="no-referrer" />
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <h2 className="font-serif text-4xl font-bold mb-8">Benefits Of Reading book</h2>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <CheckCircle className="text-[#226C63] mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-lg mb-1">Mental Stimulation</h4>
                  <p className="text-gray-600">Reading keeps your brain active and engaged, preventing it from losing power.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="text-[#226C63] mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-lg mb-1">Improve Your Skill</h4>
                  <p className="text-gray-600">Learn new things and improve your existing skills through reading.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="text-[#226C63] mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-lg mb-1">Improve Your Memory</h4>
                  <p className="text-gray-600">Remembering characters, plots, and details helps strengthen your memory.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="text-[#226C63] mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-lg mb-1">Expands Your Brain</h4>
                  <p className="text-gray-600">Reading introduces you to new vocabulary and concepts.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="bg-[#226C63] py-20 px-8 lg:px-20">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-48 h-48 rounded-full overflow-hidden shrink-0 border-4 border-white/10">
            <Image src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" alt="Tom Byrom" width={192} height={192} className="object-cover w-full h-full" referrerPolicy="no-referrer" />
          </div>
          <div className="text-white">
            <h3 className="font-serif text-2xl font-bold mb-4">Tom Byrom</h3>
            <p className="text-white/80 text-lg leading-relaxed italic mb-6">
              &quot;Books are the quietest and most constant of friends; they are the most accessible and wisest of counselors, and the most patient of teachers. Reading is to the mind what exercise is to the body.&quot;
            </p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={20} className="fill-[#FCD553] text-[#FCD553]" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER FEEDBACK */}
      <TestimonialCarousel />

      {/* CTA SECTION */}
      <section className="relative py-32 px-8 lg:px-20 flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2000&auto=format&fit=crop" alt="Library" fill className="object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 bg-[#226C63] p-12 md:p-20 rounded-sm max-w-3xl w-full text-center shadow-2xl">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-10">
            Make Your Life Beautiful<br />with us.
          </h2>
          <button className="bg-white text-[#226C63] px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
            Get Started
          </button>
        </div>
      </section>
    </main>
  );
}
