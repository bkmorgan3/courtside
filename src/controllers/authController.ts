import type { Request, Response } from 'express'
import { db } from '../db/connection.ts'
import { hashPassword } from '../utils/passwords.ts'
import { users } from '../db/schema.ts'
import { generateToken } from '../utils/jwt.ts'

export const register = async (req: Request, res: Response) => {
  try {
    const hashedPassword = await hashPassword(req.body.password)
    const [user] = await db
      .insert(users)
      .values({
        ...req.body,
        password: hashedPassword,
      })
      .returning({
        id: users.id,
        email: users.email,
        username: users.username,
        createdAt: users.createdAt,
      })
    const token = await generateToken({
      id: user.id,
      email: user.email,
      username: user.username,
    })

    return res.status(201).json({ message: 'User Created', user, token })
  } catch (err) {
    console.error('Registration error', err)
    res.status(500).json({ error: 'Failed to create user' })
  }
}
