"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const resources = [
        {
            title: 'Mental Health Resources for Students',
            description: 'A guide to mental health support on campus.',
            url: 'https://example.com/student-mental-health',
            category: 'General',
        },
        {
            title: 'Coping with Stress',
            description: 'Tips for managing stress during exams.',
            url: 'https://example.com/stress-coping',
            category: 'Stress',
        },
        {
            title: 'Anxiety Support',
            description: 'Resources for dealing with anxiety.',
            url: 'https://example.com/anxiety-support',
            category: 'Anxiety',
        },
        {
            title: 'Depression Help',
            description: 'Information on depression and how to seek help.',
            url: 'https://example.com/depression-help',
            category: 'Depression',
        },
        {
            title: 'Suicide Prevention',
            description: 'Hotlines and support for suicide prevention.',
            url: 'https://example.com/suicide-prevention',
            category: 'Crisis',
        },
    ];
    for (const resource of resources) {
        await prisma.resource.create({
            data: resource,
        });
    }
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map