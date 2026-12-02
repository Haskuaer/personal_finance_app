import HttpError from '../utils/HttpError.js'

const errorHandler = (error, req, res, next) => {

    if (res.headerSent) {
        return next(error)
    }

    console.error(error)

    //HTTP errors
    if (error instanceof HttpError) {
        return res.status(error.statusCode).json({
            code: error.code,
            message: error.message
        })
    }

    //Prisma errors
    switch (error.code) {
        case 'P2002':
            return res.status(409).json({
                message: 'Resource already exists'
            })

        case 'P2003':
            return res.status(409).json({
                message: 'Foreign key constraint failed'
            })

        case 'P2025':
            return res.status(404).json({
                message: 'Resource not found'
            })
    }

    return res.status(500).json({
        message: 'Internal server error'
    })
}

export default errorHandler