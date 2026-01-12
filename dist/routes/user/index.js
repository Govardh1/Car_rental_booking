import { Router } from "express";
import { userInputValidation } from "../../auth/zodValidations.js";
import { date, success } from "zod";
import { client } from "../../lib/index.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const router = Router();
router.post("/signup", async (req, res) => {
    const data = userInputValidation.safeParse(req.body);
    if (!data.success) {
        res.status(401).json({
            msg: "User iputs are invalid"
        });
    }
    const hashedPassword = await bcrypt.hash(data.data?.password, 10);
    const user = await client.user.create({
        data: {
            username: data.data?.username,
            password: hashedPassword,
            createdAt: new Date()
        }
    });
    res.status(200).json({
        msg: "user is created succesfully",
        userId: user.id
    });
});
router.post("/signin", async (req, res) => {
    try {
        const data = userInputValidation.safeParse(req.body);
        if (!data.success) {
            res.status(401).json({
                msg: "user inputs are invalid"
            });
        }
        const user = await client.user.findFirst({
            where: {
                username: data.data?.username
            }
        });
        if (!user?.password || !data.data?.password) {
            return res.status(402).json({
                msg: "password is wrong"
            });
        }
        const isValidPassword = bcrypt.compare(data.data?.password, user?.password);
        if (!isValidPassword) {
            return res.json("Invalid credentials");
        }
        if (!process.env.JWT_SECRET) {
            return res.json("JWT_SECRET IS NEEDED");
        }
        const token = jwt.sign({
            sub: user.id,
        }, process.env.JWT_SECRET);
        res.status(200).json({
            token,
            user
        });
    }
    catch (error) {
        res.send("the error in signin ep " + error);
    }
});
export default router;
//# sourceMappingURL=index.js.map