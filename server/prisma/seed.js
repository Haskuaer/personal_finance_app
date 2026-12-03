import prisma from '../src/config/prisma.js'
import { subjects } from '../src/data/subjects.js'
import { categories } from '../src/data/categories.js'
import { transactions } from '../src/data/transactions.js'

const clearDatabase = async () => {
    await prisma.transaction.deleteMany()
    await prisma.subcategory.deleteMany()
    await prisma.category.deleteMany()
    await prisma.subject.deleteMany()

    console.log('Database cleared 🗑️')
}

const seedSubjects = async () => {
    for (const subject of subjects) {
        await prisma.subject.createMany({
            data: {
                name: subject.name,
                type: subject.type
            }
    })
    }

    console.log('Subjects seeded 🤵')
}

const seedCategories = async () => {
    for (const category of categories) {
        await prisma.category.create({
            data: {
                name: category.name,
                subcategories: {
                    create: category.subcategories.map(name => ({
                        name
                    }))
                }
            }
        })
    }

    console.log('Categories and subcategories seeded ⏹️')
}

const seedTransactions = async () => {
    for (const transaction of transactions) {
        await prisma.transaction.create({
            data: {
                date: new Date(),
                subject: transaction.subject,
                amount: transaction.amount,
                category: transaction.category,
                subcategory: transaction.subcategory,
                share: transaction.share,
                paidBy: transaction.paidBy,
                paidFor: transaction.paidFor,
                sharePercent: transaction.sharePercent,
                debt: transaction.debt,
                save: transaction.save
            }
        })
    }

    console.log('Transactions seeded 🔁')
}

async function main() {
    console.log('Seeding database...')

    await clearDatabase()
    await seedSubjects()
    await seedCategories()
    await seedTransactions()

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