import { NextResponse } from 'next/server';
import { getBook, updateBook, deleteBook } from '@/lib/store';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = getBook(id);
  if (!book) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(book);
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const book = getBook(id);
    if (!book) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    
    const body = await request.json();
    const updatedBook = { ...book, ...body };
    updateBook(id, updatedBook);
    return NextResponse.json(updatedBook);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = getBook(id);
  if (!book) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  
  deleteBook(id);
  return new NextResponse(null, { status: 204 });
}
