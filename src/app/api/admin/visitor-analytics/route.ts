import { NextResponse } from 'next/server';
import { db } from '@/db';
import { visitorLogs } from '@/db/schema';
import { sql } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser(request as any);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const now = new Date();
    const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
    const todayStart = new Date(now.setHours(0, 0, 0, 0));
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Get current online users (visited in last 5 minutes)
    const onlineResult = await db.select({ count: sql<number>`count(DISTINCT ${visitorLogs.sessionId})` })
      .from(visitorLogs)
      .where(sql`${visitorLogs.visitedAt} >= ${fiveMinutesAgo.toISOString()}`);
    
    const currentOnline = onlineResult[0]?.count || 0;

    // Get today's total visitors
    const todayResult = await db.select({ count: sql<number>`count(DISTINCT ${visitorLogs.sessionId})` })
      .from(visitorLogs)
      .where(sql`${visitorLogs.visitedAt} >= ${todayStart.toISOString()}`);
    
    const todayTotal = todayResult[0]?.count || 0;

    // Get week's total visitors
    const weekResult = await db.select({ count: sql<number>`count(DISTINCT ${visitorLogs.sessionId})` })
      .from(visitorLogs)
      .where(sql`${visitorLogs.visitedAt} >= ${sevenDaysAgo.toISOString()}`);
    
    const weekTotal = weekResult[0]?.count || 0;

    // Generate weekly data
    const weeklyData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayStart = new Date(date.setHours(0, 0, 0, 0));
      const dayEnd = new Date(date.setHours(23, 59, 59, 999));
      
      const dayResult = await db.select({ count: sql<number>`count(DISTINCT ${visitorLogs.sessionId})` })
        .from(visitorLogs)
        .where(sql`${visitorLogs.visitedAt} >= ${dayStart.toISOString()} AND ${visitorLogs.visitedAt} <= ${dayEnd.toISOString()}`);
      
      weeklyData.push({
        date: dayStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        visitors: dayResult[0]?.count || 0
      });
    }

    return NextResponse.json({
      currentOnline,
      todayTotal,
      weekTotal,
      weeklyData
    });
  } catch (error) {
    console.error('Error fetching visitor analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}