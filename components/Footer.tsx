import Link from 'next/link';
import { Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#FDFBF5] pt-20 pb-10 px-8 lg:px-20 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 font-serif font-bold text-2xl text-[#226C63] mb-6">
            <div className="w-6 h-6 bg-[#226C63] rounded-sm flex items-center justify-center">
              <div className="w-3 h-4 bg-[#FDFBF5] rounded-sm"></div>
            </div>
            Book
          </div>
          <p className="text-gray-600 mb-6 text-sm leading-relaxed">
            We are a book publishing company dedicated to bringing the best stories to life.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center hover:bg-[#226C63] hover:text-white transition-colors">
              <Facebook size={14} />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center hover:bg-[#226C63] hover:text-white transition-colors">
              <Twitter size={14} />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center hover:bg-[#226C63] hover:text-white transition-colors">
              <Instagram size={14} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-6">About Us</h4>
          <ul className="space-y-4 text-sm text-gray-600">
            <li><Link href="#" className="hover:text-[#226C63]">Our Story</Link></li>
            <li><Link href="#" className="hover:text-[#226C63]">Careers</Link></li>
            <li><Link href="#" className="hover:text-[#226C63]">Press</Link></li>
            <li><Link href="#" className="hover:text-[#226C63]">Blog</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-gray-600">
            <li><Link href="#" className="hover:text-[#226C63]">FAQ</Link></li>
            <li><Link href="#" className="hover:text-[#226C63]">Contact Us</Link></li>
            <li><Link href="#" className="hover:text-[#226C63]">Shipping</Link></li>
            <li><Link href="#" className="hover:text-[#226C63]">Returns</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-gray-600">
            <li><Link href="#" className="hover:text-[#226C63]">Terms of Service</Link></li>
            <li><Link href="#" className="hover:text-[#226C63]">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-[#226C63]">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Book Publishing. All rights reserved.</p>
        <p>Designed with ❤️</p>
      </div>
    </footer>
  );
}
