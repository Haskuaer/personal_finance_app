import prisma from '#config/prisma.js'

const update = await prisma.transaction.update({
    where: { id: 14 },
    data: { subcategoryId: 151 }
})

console.log(update)