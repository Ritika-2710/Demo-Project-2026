import { Router } from 'express';
import { signup, login } from "../controller/auth.controller"

const router = Router();
console.log("🚀 ~ router:", router)

router.post('/signup', signup);
router.post('/login', login);

export default router;
