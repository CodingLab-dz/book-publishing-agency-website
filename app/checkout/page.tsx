'use client';

import { useCart } from '@/components/CartContext';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0 && !isSuccess) {
      router.push('/');
    }
  }, [cartItems.length, isSuccess, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      clearCart();
    }, 1500);
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-[#FDFBF5] flex flex-col items-center justify-center p-8">
        <div className="bg-white p-12 rounded-3xl shadow-xl max-w-lg w-full text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle size={40} />
          </div>
          <h1 className="font-serif text-4xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
          <p className="text-gray-600 mb-8 text-lg">
            Thank you for your purchase. We&apos;ve sent a confirmation email with your order details.
          </p>
          <Link 
            href="/"
            className="bg-[#226C63] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#1a524b] transition-colors shadow-lg shadow-[#226C63]/20"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return null; // Will redirect via useEffect
  }

  const tax = cartTotal * 0.08;
  const shipping = 5.99;
  const finalTotal = cartTotal + tax + shipping;

  return (
    <main className="min-h-screen bg-[#FDFBF5] flex flex-col">
      {/* HEADER */}
      <header className="px-8 lg:px-20 py-8 flex items-center justify-between border-b border-gray-200/50 bg-white">
        <Link href="/" className="flex items-center gap-2 font-serif font-bold text-2xl text-[#226C63]">
          <div className="w-6 h-6 bg-[#226C63] rounded-sm flex items-center justify-center">
            <div className="w-3 h-4 bg-[#FDFBF5] rounded-sm"></div>
          </div>
          Book
        </Link>
        <Link href="/" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#226C63] transition-colors">
          <ArrowLeft size={16} />
          Back to Cart
        </Link>
      </header>

      <div className="flex-1 max-w-7xl mx-auto w-full px-8 lg:px-20 py-12 flex flex-col lg:flex-row gap-12">
        
        {/* Checkout Form */}
        <div className="w-full lg:w-3/5">
          <h1 className="font-serif text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact Information */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                  <input required type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" placeholder="you@example.com" />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                  <input required type="text" id="firstName" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                  <input required type="text" id="lastName" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input required type="text" id="address" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" placeholder="123 Main St" />
                </div>
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input required type="text" id="city" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="zip" className="block text-sm font-medium text-gray-700 mb-1">ZIP / Postal code</label>
                  <input required type="text" id="zip" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" />
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Details</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="cardName" className="block text-sm font-medium text-gray-700 mb-1">Name on card</label>
                  <input required type="text" id="cardName" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">Card number</label>
                  <input required type="text" id="cardNumber" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="exp" className="block text-sm font-medium text-gray-700 mb-1">Expiration date (MM/YY)</label>
                    <input required type="text" id="exp" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" />
                  </div>
                  <div>
                    <label htmlFor="cvc" className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                    <input required type="text" id="cvc" placeholder="123" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] focus:border-transparent outline-none transition-all" />
                  </div>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-[#226C63] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#1a524b] transition-colors shadow-lg shadow-[#226C63]/20 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                `Pay $${finalTotal.toFixed(2)}`
              )}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-2/5">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-32">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative w-16 h-24 shrink-0 rounded-md overflow-hidden bg-gray-100">
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill 
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 line-clamp-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 mb-1">{item.author}</p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Qty: {item.quantity}</span>
                      <span className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-6 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between items-center mt-3">
                <span className="font-bold text-lg text-gray-900">Total</span>
                <span className="font-bold text-2xl text-[#226C63]">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
