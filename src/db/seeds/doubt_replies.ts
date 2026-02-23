import { db } from '@/db';
import { doubtReplies } from '@/db/schema';

async function main() {
    const sampleDoubtReplies = [
        {
            doubtId: 1,
            replyText: 'The discriminant (b²-4ac) helps determine the nature of roots. If positive, you get two real roots. Use the quadratic formula: x = (-b ± √(b²-4ac)) / 2a',
            isAdmin: true,
            replierName: 'Teacher Gupta',
            createdAt: new Date('2024-01-16').toISOString(),
        },
        {
            doubtId: 2,
            replyText: 'Great question! Action-reaction pairs act on DIFFERENT objects. When you push a wall, you experience the reaction force, but the wall experiences your action force. Objects move when there is a NET force on them.',
            isAdmin: true,
            replierName: 'Physics Mentor',
            createdAt: new Date('2024-01-21').toISOString(),
        },
        {
            doubtId: 2,
            replyText: 'Thank you so much! That makes perfect sense now. The key is that they act on different objects.',
            isAdmin: false,
            replierName: 'Priya Sharma',
            createdAt: new Date('2024-01-22').toISOString(),
        },
        {
            doubtId: 3,
            replyText: 'Start with the longest carbon chain, identify all functional groups, number the chain to give lowest numbers to functional groups, then name in order: prefix-root-suffix. Would you like a specific example?',
            isAdmin: true,
            replierName: 'Chemistry Expert',
            createdAt: new Date('2024-02-02T06:00:00.000Z').toISOString(),
        },
    ];

    await db.insert(doubtReplies).values(sampleDoubtReplies);
    
    console.log('✅ Doubt replies seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});