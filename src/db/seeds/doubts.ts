import { db } from '@/db';
import { doubts } from '@/db/schema';

async function main() {
    const now = new Date();
    const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);
    const fiveDaysAgo = new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000);
    const oneDayAgo = new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000);

    const sampleDoubts = [
        {
            title: 'Confusion in Quadratic Equations',
            description: 'I am having trouble understanding how to solve quadratic equations using the discriminant method. Can someone explain with an example?',
            isPublic: true,
            isResolved: false,
            studentName: 'Rahul Kumar',
            studentEmail: 'rahul.k@example.com',
            attachmentUrl: null,
            createdAt: twoDaysAgo.toISOString(),
        },
        {
            title: 'Newtons Third Law Clarification',
            description: 'If action and reaction are equal and opposite, why do objects move at all? I need clarity on this concept.',
            isPublic: true,
            isResolved: true,
            studentName: 'Priya Sharma',
            studentEmail: 'priya.s@example.com',
            attachmentUrl: '/attachments/physics-diagram.jpg',
            createdAt: fiveDaysAgo.toISOString(),
        },
        {
            title: 'Organic Chemistry Nomenclature',
            description: 'How do I name complex organic compounds with multiple functional groups? The IUPAC rules are confusing.',
            isPublic: true,
            isResolved: false,
            studentName: 'Amit Patel',
            studentEmail: 'amit.p@example.com',
            attachmentUrl: null,
            createdAt: oneDayAgo.toISOString(),
        }
    ];

    await db.insert(doubts).values(sampleDoubts);
    
    console.log('✅ Doubts seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});