import Router from 'express'
import controller from '#controllers/subjects.controller.js'

const {
    getSubjects
} = controller

const router = new Router()

router.get('/', getSubjects)

export default router