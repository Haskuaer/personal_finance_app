import prisma from '../config/prisma.js'

export async function getOwner() {

    // Fetch owner
    const owners = await prisma.subject.findMany({
        where: {
            isOwner: true
        }
    })

    // Validate owner count
    if (owners.length !== 1) 
        throw new Error("Exactly one owner must exist")

    const owner = owners[0]

    // Validate owner type
    if (owner.type !== 'Person')
        throw new Error('Owner must be a person')

    // Return owner
    return owner
}