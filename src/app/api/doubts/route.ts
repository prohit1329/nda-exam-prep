import { NextResponse } from 'next/server';
import { db } from '@/db';
import { doubts, doubtReplies } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';

export async function GET() {
  try {
    const allDoubts = await db.select().from(doubts).orderBy(desc(doubts.createdAt));
    
    // Get replies for each doubt
    const doubtsWithReplies = await Promise.all(
      allDoubts.map(async (doubt) => {
        const replies = await db
          .select()
          .from(doubtReplies)
          .where(eq(doubtReplies.doubtId, doubt.id))
          .orderBy(doubtReplies.createdAt);
        
        return { ...doubt, replies };
      })
    );
    
    return NextResponse.json(doubtsWithReplies);
  } catch (error) {
    console.error('Error fetching doubts:', error);
    return NextResponse.json({ error: 'Failed to fetch doubts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    await db.insert(doubts).values({
      title: body.title,
      description: body.description,
      isPublic: body.isPublic ?? true,
      isResolved: false,
      studentName: body.studentName,
      studentEmail: body.studentEmail,
      attachmentUrl: body.attachmentUrl || null,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error creating doubt:', error);
    return NextResponse.json({ error: 'Failed to create doubt' }, { status: 500 });
  }
}