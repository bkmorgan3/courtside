import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
    res.status(201).json({ message: 'get all users'})
})

router.get('/:id', (req, res) => {
    res.json({message: 'get one user'})
})

router.put('/:id', (req, res) => {
    res.json({message: 'updated one user'})
})

router.delete('/:id', (req, res) => {
    res.json({message: 'delete user'})
})

export default router