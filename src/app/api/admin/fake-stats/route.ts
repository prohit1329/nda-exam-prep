import { NextResponse } from 'next/server';
import { db } from '@/db';
import { fakeStats } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function PUT(request: Request) {
  try {
    const user = await getCurrentUser(request as any);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const stats = await request.json();
    
    for (const [statName, statValue] of Object.entries(stats)) {
      const existing = await db.select().from(fakeStats).where(eq(fakeStats.statName, statName));
      
      if (existing.length > 0) {
        await db.update(fakeStats)
          .set({ 
            statValue: statValue as number,
            updatedAt: new Date().toISOString()
          })
          .where(eq(fakeStats.statName, statName));
      } else {
        await db.insert(fakeStats).values({
          statName,
          statValue: statValue as number,
          updatedAt: new Date().toISOString()
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating fake stats:', error);
    return NextResponse.json({ error: 'Failed to update stats' }, { status: 500 });
  }
}