import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
    res.json({ message: 'get all courts' })
})

router.get('/:id', (req, res) => {
    res.json({message: 'get one court'})
})

router.post('/', (req, res) => {
    res.json({message: 'created a court'})
})

router.put('/:id', (req, res) => {
    res.json({message: 'updated a court'})
})

router .delete('/:id', (req, res) => {
    res.json({message: 'deleted a court'})
})

export default router