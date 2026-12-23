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
    await prisma.subject.createMany({
        data: subjects
    })

    console.log('Subjects seeded 🤵')
}

const seedCategories = async () => {
    for (const category of categories) {
        await prisma.category.create({
            data: {
                name: category.name,
                color: category.color,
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

        const subject = await prisma.subject.findFirst({
            where: { name: transaction.subject }
        })

        const category = await prisma.category.findFirst({
            where: { name: transaction.category }
        })

        if (!subject || !category) {
            throw new Error(
                `Subject or category not found: ${transaction.subject}, ${transaction.category}`
            )
        }

        const subcategory = transaction.subcategory
            ? await prisma.subcategory.findUnique({
                where: {
                    name_categoryId: {
                        name: transaction.subcategory,
                        categoryId: category.id
                    }
                }
            })
            : null

        const paidBy = transaction.paidBy
            ? await prisma.subject.findFirst({
                where: { name: transaction.paidBy }
            })
            : null
        
        const paidFor = transaction.paidFor
            ? await prisma.subject.findFirst({
                where: { name: transaction.paidFor }
            })
            : null

        if (!subcategory) throw new Error("Subcategory doesn't exist")
        if (transaction.debt && (!paidBy || !paidFor)) throw new Error("There should be two debt subjects")

        await prisma.transaction.create({
            data: {
                date: new Date(transaction.date),
                amountCents: transaction.amountCents,
                description: transaction.description ?? null,

                subjectId: subject.id,
                categoryId: category.id,
                subcategoryId: subcategory.id,

                paidById: paidBy?.id ?? null,
                paidForId: paidFor?.id ?? null,

                share: transaction.share,
                ownerShareBps: transaction.ownerShareBps,
                debt: transaction.debt,
                settled: transaction.settled,
                save: transaction.save
            }
        })
    }

    console.log('Transactions seeded 💸')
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