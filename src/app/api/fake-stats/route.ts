import { NextResponse } from 'next/server';
import { db } from '@/db';
import { fakeStats } from '@/db/schema';

export async function GET() {
  try {
    const stats = await db.select().from(fakeStats);
    
    const statsObject = stats.reduce((acc, stat) => {
      acc[stat.statName] = stat.statValue;
      return acc;
    }, {} as Record<string, number>);
    
    return NextResponse.json(statsObject);
  } catch (error) {
    console.error('Error fetching fake stats:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}