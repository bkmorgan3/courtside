import { Router } from "express";
import { validateBody } from "../middleware/validation.ts";
import { insertUserSchema } from "../db/schema.ts";
import { register } from "../controllers/authController.ts";


const router = Router()

router.post('/register', validateBody(insertUserSchema), register)

export default router