import prisma from '../src/config/prisma.js'

async function main() {
    console.log('Seeding database...')

    await prisma.transaction.createMany({
        data: [
            {
                subject: 'Adam',
                amount: 10,
                category: 'Shopping',
                subcategory: 'Mix',
                date: new Date(),
                share: false,
                sharePercent: 0,
                debt: false,
                save: false
            },
            {
                subject: 'Anna',
                amount: 40,
                category: 'Shopping',
                subcategory: 'Mix',
                date: new Date(),
                share: true,
                sharePercent: 0.5,
                debt: true,
                save: false
            }
        ]
    })

    console.log('Database seeded successfully 🌱')
}

main()
    .catch((error) => {
        console.log(error)
        process.exitCode = 1
    })
    .finally(async () => {
        await prisma.$disconnect()
    })