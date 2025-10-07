import express from 'express'
import GiftsController from '../controllers/gifts.js'

const router = express.Router()

router.get('/', GiftsController.getGifts) // all gifts
router.get('/:giftId', GiftsController.getGiftById) // single gift

export default router
