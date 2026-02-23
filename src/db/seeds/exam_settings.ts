import { db } from '@/db';
import { examSettings } from '@/db/schema';

async function main() {
    const countdownDate = new Date();
    countdownDate.setDate(countdownDate.getDate() + 118);
    
    const sampleExamSettings = [
        {
            settingKey: 'exam_countdown_date',
            settingValue: countdownDate.toISOString(),
            updatedAt: new Date().toISOString(),
        }
    ];

    await db.insert(examSettings).values(sampleExamSettings);
    
    console.log('✅ Exam settings seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});