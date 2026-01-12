import jwt, {} from "jsonwebtoken";
export default function (req, res, next) {
    const authtoken = req.headers.authorization;
    try {
        const decodedToken = jwt.verify(authtoken, process.env.JWT_SECRET);
        req.user = {
            userId: decodedToken.userId,
            username: decodedToken.username
        };
        next();
    }
    catch (error) {
        res.json(error);
    }
}
//# sourceMappingURL=authMiddleware.js.map