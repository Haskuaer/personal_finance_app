import prisma from '#config/prisma.js'
import HttpStatus from '#utils/HttpStatus.js'
import HttpError from '#utils/HttpError.js'
import ErrorCode from '#utils/ErrorCode.js'

const getCategories = async (req, res, next) => {

    const categories = await prisma.category.findMany({
        include: {
            subcategories: true
        }
    })

    if (!categories) {
        throw new HttpError(
            HttpStatus.NOT_FOUND,
            ErrorCode.CATEGORIES_NOT_FOUND,
            'Categories not found'
        )
    }

    res.status(HttpStatus.OK).json(categories)
}

export default {
    getCategories
}