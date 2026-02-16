import { Router } from "express";
import { validateBody } from "../middleware/validation.ts";
import { insertUserSchema } from "../db/schema.ts";


const router = Router()

router.post('/register', validateBody(insertUserSchema), (req, res) => {
    res.json({message: 'created a user'})
})

export default router