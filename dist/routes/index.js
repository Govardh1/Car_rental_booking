import { Router } from "express";
import signUpRoute from "../routes/user/index.js";
import BookingRoute from "../routes/bookings/index.js";
const router = Router();
router.use("/user", signUpRoute);
router.use("/booking", BookingRoute);
export default router;
//# sourceMappingURL=index.js.map