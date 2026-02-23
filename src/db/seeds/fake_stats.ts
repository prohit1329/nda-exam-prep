import { db } from '@/db';
import { fakeStats } from '@/db/schema';

async function main() {
    const sampleFakeStats = [
        {
            statName: 'visitors',
            statValue: 15420,
            updatedAt: new Date().toISOString(),
        },
        {
            statName: 'purchases',
            statValue: 892,
            updatedAt: new Date().toISOString(),
        },
        {
            statName: 'active_users',
            statValue: 234,
            updatedAt: new Date().toISOString(),
        }
    ];

    await db.insert(fakeStats).values(sampleFakeStats);
    
    console.log('✅ Fake stats seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});