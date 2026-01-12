import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken"


export default function(req: Request,res: Response,next: NextFunction){
	const authtoken=req.headers.authorization;
	try {
		const decodedToken=jwt.verify(authtoken!,process.env.JWT_SECRET!) as JwtPayload
	req.user={
		userId:decodedToken.userId,
		username:decodedToken.username
	}
	next()
	} catch (error) {
		res.json(error)
	}
}