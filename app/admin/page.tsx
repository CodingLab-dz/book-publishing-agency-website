'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Book } from '@/lib/store';
import { Trash2, Edit, Plus, TrendingUp, BookOpen, DollarSign } from 'lucide-react';
import Image from 'next/image';

export default function AdminPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Stats
  const [totalRevenue, setTotalRevenue] = useState(0);

  const fetchBooks = async () => {
    try {
      const res = await fetch('/api/books');
      let data = await res.json();
      
      // Merge with localStorage books if any
      const localBooksStr = localStorage.getItem('localBooks');
      if (localBooksStr) {
        const localBooks = JSON.parse(localBooksStr);
        // Filter out duplicates by ID
        const existingIds = new Set(data.map((b: Book) => b.id));
        const newLocalBooks = localBooks.filter((b: Book) => !existingIds.has(b.id));
        data = [...data, ...newLocalBooks];
      }

      setBooks(data);
      
      // Calculate mock revenue (price * salesCount)
      const revenue = data.reduce((acc: number, book: Book) => acc + (book.price * (book.salesCount || 0)), 0);
      setTotalRevenue(revenue);
    } catch (error) {
      console.error('Failed to fetch books', error);
      // Fallback to localStorage
      const localBooksStr = localStorage.getItem('localBooks');
      if (localBooksStr) {
        const data = JSON.parse(localBooksStr);
        setBooks(data);
        const revenue = data.reduce((acc: number, book: Book) => acc + (book.price * (book.salesCount || 0)), 0);
        setTotalRevenue(revenue);
      }
    }
  };

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth === 'true') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAuthenticated(true);
      fetchBooks();
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoading(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Simple hardcoded password for prototype
      localStorage.setItem('adminAuth', 'true');
      setIsAuthenticated(true);
      fetchBooks();
    } else {
      alert('Invalid password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this book?')) {
      await fetch(`/api/books/${id}`, { method: 'DELETE' });
      fetchBooks();
    }
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FDFBF5] flex items-center justify-center p-8">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full">
          <h1 className="font-serif text-3xl font-bold text-gray-900 mb-6 text-center">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#226C63] outline-none"
                placeholder="Enter admin password"
              />
              <p className="text-xs text-gray-500 mt-2">Hint: admin123</p>
            </div>
            <button type="submit" className="w-full bg-[#226C63] text-white py-3 rounded-xl font-bold hover:bg-[#1a524b] transition-colors">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-serif text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <div className="flex gap-4">
            <button 
              onClick={() => router.push('/admin/books/new')}
              className="bg-[#226C63] text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-[#1a524b] transition-colors"
            >
              <Plus size={18} /> Add Book
            </button>
            <button 
              onClick={handleLogout}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <BookOpen size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Books</p>
              <p className="text-2xl font-bold text-gray-900">{books.length}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${(totalRevenue / 1000000).toFixed(2)}M</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Avg Price</p>
              <p className="text-2xl font-bold text-gray-900">
                ${books.length ? (books.reduce((a, b) => a + b.price, 0) / books.length).toFixed(2) : '0.00'}
              </p>
            </div>
          </div>
        </div>

        {/* Books List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="p-4 font-medium text-gray-600">Book</th>
                  <th className="p-4 font-medium text-gray-600">Price</th>
                  <th className="p-4 font-medium text-gray-600">Sales</th>
                  <th className="p-4 font-medium text-gray-600">Est. Revenue</th>
                  <th className="p-4 font-medium text-gray-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="relative w-10 h-14 rounded overflow-hidden bg-gray-100 shrink-0">
                        <Image src={book.coverImage} alt={book.title} fill className="object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 line-clamp-1">{book.title}</p>
                        <p className="text-sm text-gray-500">{book.author}</p>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-gray-900">${book.price.toFixed(2)}</td>
                    <td className="p-4 text-gray-600">{book.sales}</td>
                    <td className="p-4 font-medium text-green-600">
                      ${((book.price * (book.salesCount || 0)) / 1000000).toFixed(2)}M
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => window.location.href = `/admin/books/${book.id}/edit`}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(book.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {books.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">No books found. Add one to get started.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
