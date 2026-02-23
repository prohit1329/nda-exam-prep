import { db } from '@/db';
import { pdfs } from '@/db/schema';

async function main() {
    const samplePdfs = [
        {
            subject: 'maths',
            chapter: 'Algebra',
            title: 'Introduction to Algebra - Class Notes',
            type: 'notes',
            difficulty: 'easy',
            duration: null,
            fileUrl: '/pdfs/maths-algebra-notes.pdf',
            thumbnailUrl: '/thumbnails/maths-algebra.jpg',
            createdAt: new Date().toISOString(),
        },
        {
            subject: 'maths',
            chapter: 'Trigonometry',
            title: 'Trigonometry Mock Test - Practice Set 1',
            type: 'mock_test',
            difficulty: 'medium',
            duration: 60,
            fileUrl: '/pdfs/maths-trigonometry-test.pdf',
            thumbnailUrl: '/thumbnails/maths-trig.jpg',
            createdAt: new Date().toISOString(),
        },
        {
            subject: 'physics',
            chapter: 'Mechanics',
            title: 'Laws of Motion - Comprehensive Notes',
            type: 'notes',
            difficulty: 'medium',
            duration: null,
            fileUrl: '/pdfs/physics-mechanics-notes.pdf',
            thumbnailUrl: '/thumbnails/physics-mechanics.jpg',
            createdAt: new Date().toISOString(),
        },
        {
            subject: 'chemistry',
            chapter: 'Organic Chemistry',
            title: 'Organic Chemistry Mock Test - Advanced',
            type: 'mock_test',
            difficulty: 'hard',
            duration: 90,
            fileUrl: '/pdfs/chemistry-organic-test.pdf',
            thumbnailUrl: '/thumbnails/chemistry-organic.jpg',
            createdAt: new Date().toISOString(),
        }
    ];

    await db.insert(pdfs).values(samplePdfs);
    
    console.log('✅ PDFs seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});