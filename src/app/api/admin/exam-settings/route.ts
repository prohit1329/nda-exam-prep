import { NextResponse } from 'next/server';
import { db } from '@/db';
import { examSettings } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function PUT(request: Request) {
  try {
    const user = await getCurrentUser(request as any);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { countdownDate } = await request.json();
    
    const existing = await db.select().from(examSettings).where(eq(examSettings.settingKey, 'exam_countdown_date'));
    
    if (existing.length > 0) {
      await db.update(examSettings)
        .set({ 
          settingValue: countdownDate,
          updatedAt: new Date().toISOString()
        })
        .where(eq(examSettings.settingKey, 'exam_countdown_date'));
    } else {
      await db.insert(examSettings).values({
        settingKey: 'exam_countdown_date',
        settingValue: countdownDate,
        updatedAt: new Date().toISOString()
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating exam settings:', error);
    return NextResponse.json({ error: 'Failed to update exam settings' }, { status: 500 });
  }
}