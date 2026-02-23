import { NextResponse } from 'next/server';
import { db } from '@/db';
import { pdfs } from '@/db/schema';
import { getCurrentUser } from '@/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file type
    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are allowed' }, { status: 400 });
    }

    // Validate file size (max 40MB)
    const maxSize = 40 * 1024 * 1024; // 40MB
    if (file.size > maxSize) {
      return NextResponse.json({ error: 'File size must be less than 40MB' }, { status: 400 });
    }

    // Create uploads directory if it doesn't exist
    const uploadsDir = join(process.cwd(), 'public', 'uploads', 'pdfs');
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${timestamp}_${originalName}`;
    const filepath = join(uploadsDir, filename);

    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filepath, buffer);

    // Get other form data
    const subject = formData.get('subject') as string;
    const chapter = formData.get('chapter') as string;
    const title = formData.get('title') as string;
    const type = formData.get('type') as string;
    const difficulty = formData.get('difficulty') as string;
    const durationStr = formData.get('duration') as string;
    const duration = durationStr ? parseInt(durationStr) : null;

    // Save to database
    const fileUrl = `/uploads/pdfs/${filename}`;
    await db.insert(pdfs).values({
      subject,
      chapter,
      title,
      type,
      difficulty,
      duration,
      fileUrl,
      thumbnailUrl: null,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, fileUrl });
  } catch (error) {
    console.error('Error creating PDF:', error);
    return NextResponse.json({ error: 'Failed to create PDF' }, { status: 500 });
  }
}