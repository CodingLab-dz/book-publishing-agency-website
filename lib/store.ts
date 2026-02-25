import { books as initialBooks } from '@/data/books';

export type Book = typeof initialBooks[0];

// In-memory store for prototype
export let booksStore: Book[] = [...initialBooks];

export function getBooks() {
  return booksStore;
}

export function getBook(id: string) {
  return booksStore.find(b => b.id === id);
}

export function addBook(book: Book) {
  booksStore.push(book);
}

export function updateBook(id: string, updatedBook: Book) {
  booksStore = booksStore.map(b => b.id === id ? updatedBook : b);
}

export function deleteBook(id: string) {
  booksStore = booksStore.filter(b => b.id !== id);
}
