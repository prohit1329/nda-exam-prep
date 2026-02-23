import { NextResponse } from 'next/server';
import { db } from '@/db';
import { pdfs } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const subject = searchParams.get('subject');
    
    let allPdfs;
    if (subject) {
      allPdfs = await db.select().from(pdfs).where(eq(pdfs.subject, subject));
    } else {
      allPdfs = await db.select().from(pdfs);
    }
    
    return NextResponse.json(allPdfs);
  } catch (error) {
    console.error('Error fetching PDFs:', error);
    return NextResponse.json({ error: 'Failed to fetch PDFs' }, { status: 500 });
  }
}