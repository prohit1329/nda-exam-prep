import { NextResponse } from 'next/server';
import { db } from '@/db';
import { doubtReplies } from '@/db/schema';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json();
    const { id } = await params;
    
    await db.insert(doubtReplies).values({
      doubtId: parseInt(id),
      replyText: body.replyText,
      isAdmin: body.isAdmin ?? false,
      replierName: body.replierName,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error creating reply:', error);
    return NextResponse.json({ error: 'Failed to create reply' }, { status: 500 });
  }
}