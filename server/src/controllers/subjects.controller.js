import prisma from '#config/prisma.js'
import HttpStatus from '#utils/HttpStatus.js'
import HttpError from '#utils/HttpError.js'
import ErrorCode from '#utils/ErrorCode.js'

const getSubjects = async (req, res, next) => {

    const subjects = await prisma.subject.findMany()

    if (!subjects) {
        throw new HttpError(
            HttpStatus.NOT_FOUND,
            ErrorCode.SUBJECTS_NOT_FOUND,
            'Subjects not found'
        )
    } 

    res.status(HttpStatus.OK).json(subjects)
}

export default {
    getSubjects
}