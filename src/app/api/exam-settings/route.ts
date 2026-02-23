import { NextResponse } from 'next/server';
import { db } from '@/db';
import { examSettings } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET() {
  try {
    const settings = await db.select().from(examSettings).where(eq(examSettings.settingKey, 'exam_countdown_date'));
    
    if (settings.length === 0) {
      return NextResponse.json({ error: 'Exam date not set' }, { status: 404 });
    }
    
    return NextResponse.json({ countdownDate: settings[0].settingValue });
  } catch (error) {
    console.error('Error fetching exam settings:', error);
    return NextResponse.json({ error: 'Failed to fetch exam settings' }, { status: 500 });
  }
}