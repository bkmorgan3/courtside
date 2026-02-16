import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import { isTest } from '../env.ts'
import userRoutes from './routes/userRoutes.ts'
import courtRoutes from './routes/courtRoutes.ts'
import authRoutes from './routes/authRoutes.ts'

const app = express()
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev', {
    skip: () => isTest()
}))
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/courts', courtRoutes)

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'Pickleball court'
    })
})

export { app }
export default app