import { Router } from "express";
import { userInputValidation } from "../../auth/zodValidations.js";
import { date, success } from "zod";
import { client } from "../../lib/index.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router=Router()

router.post("/signup",async(req,res)=>{
	const data=userInputValidation.safeParse(req.body)

	if (!success) {
		res.json({
			msg:"User iputs are invalid"
		}).status(401)
	}
	const hashedPassword= await bcrypt.hash(data.data?.password!,10)
	
	const user=await client.user.create({
		data:{
			username:data.data?.username!,
			password:hashedPassword,
			createdAt:new Date()
		}
	})

	res.status(200).json({
		msg:"user is created succesfully",
		userId:user.id
	})

})

router.post("/signin",async(req,res)=>{
	const data=userInputValidation.safeParse(req.body)
	if (!success) {
		res.json({
			msg:"user inputs are invalid"
		}).status(401)
	}
	const user=await client.user.findFirst({
		where:{
			username:data.data?.username!
		}
	})
	const isValidPassword=await bcrypt.compare(data.data?.password!,user.hashedPassword)
	if (!isValidPassword) {
  		throw new Error("Invalid credentials")
	}
	const token=jwt.sign({
		userId:user.id,
		username:data.data?.username
	},process.env.JWT_SECRET!)
	res.json({
		token,
		user
	}).status(200)
})

export default router;
