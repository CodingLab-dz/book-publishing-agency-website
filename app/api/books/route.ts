import { NextResponse } from 'next/server';
import { getBooks, addBook } from '@/lib/store';

export async function GET() {
  return NextResponse.json(getBooks());
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newBook = { 
      ...body, 
      id: body.id || Date.now().toString(),
      salesCount: body.salesCount || 0,
      sales: body.sales || '0',
      additionalImages: body.additionalImages || []
    };
    addBook(newBook);
    return NextResponse.json(newBook, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
