'use client';

import { useState } from 'react';
import { Star, ArrowRight, ArrowLeft } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    id: 1,
    text: "This platform has completely changed how I discover new books. The recommendations are spot on and the purchasing process is seamless. Highly recommended for any avid reader!",
    name: "Sarah Jenkins",
    role: "Avid Reader",
    rating: 5,
  },
  {
    id: 2,
    text: "I love the variety of books available. The interface is clean and easy to use. I've found so many hidden gems here that I wouldn't have found elsewhere.",
    name: "Michael Chen",
    role: "Book Enthusiast",
    rating: 5,
  },
  {
    id: 3,
    text: "The delivery is always fast and the books arrive in perfect condition. Customer service is also very responsive. A great experience overall!",
    name: "Emily Rodriguez",
    role: "Literature Student",
    rating: 4,
  },
  {
    id: 4,
    text: "As an author, I appreciate how this platform supports independent writers. The community is fantastic and the reading experience is top-notch.",
    name: "David Smith",
    role: "Indie Author",
    rating: 5,
  },
  {
    id: 5,
    text: "The best book purchasing experience I've had online. The curated lists are amazing and I always find something new to read.",
    name: "Jessica Taylor",
    role: "Teacher",
    rating: 5,
  }
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <section className="bg-[#FDFBF5] py-24 px-8 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="font-serif text-4xl font-bold">Customer feedback.</h2>
          <div className="hidden md:flex gap-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-900 flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-[#226C63] text-white flex items-center justify-center hover:bg-[#1a524b] transition-colors"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-500">
          {visibleTestimonials.map((testimonial, index) => {
            // Highlight the middle one (index 1) on desktop, or the first one on mobile
            const isHighlighted = index === 1;
            
            return (
              <div 
                key={`${testimonial.id}-${index}`} 
                className={`p-8 rounded-2xl shadow-sm transition-all duration-300 ${
                  isHighlighted 
                    ? 'bg-[#FCD553] transform md:-translate-y-4' 
                    : 'bg-white border border-gray-100 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={`${
                        i < testimonial.rating 
                          ? (isHighlighted ? 'fill-gray-900 text-gray-900' : 'fill-[#FCD553] text-[#FCD553]') 
                          : 'text-gray-300'
                      }`} 
                    />
                  ))}
                </div>
                <p className={`font-medium mb-8 leading-relaxed ${isHighlighted ? 'text-gray-900' : 'text-gray-600'}`}>
                  &quot;{testimonial.text}&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 shrink-0">
                    <Image 
                      src={`https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop&sig=${testimonial.id}`} 
                      alt={testimonial.name} 
                      width={48} 
                      height={48} 
                      className="object-cover w-full h-full" 
                      referrerPolicy="no-referrer" 
                    />
                  </div>
                  <div>
                    <h4 className={`font-bold ${isHighlighted ? 'text-gray-900' : 'text-gray-800'}`}>
                      {testimonial.name}
                    </h4>
                    <p className={`text-sm ${isHighlighted ? 'text-gray-800' : 'text-gray-500'}`}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="flex md:hidden justify-center gap-4 mt-8">
          <button 
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-900 flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-[#226C63] text-white flex items-center justify-center hover:bg-[#1a524b] transition-colors"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
