import { Router } from "express"
import signUpRoute from "../routes/user/index.js"
const router=Router();
 
router.use("/user",signUpRoute)

export default router; 