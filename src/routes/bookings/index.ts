import { Router } from "express";
import authMiddleware from "../../auth/authMiddleware.js";
import { bookingsInputValidation } from "../../auth/zodValidations.js";
import { client } from "../../lib/index.js";

const router=Router()

router.post("/bookings",authMiddleware,async(req,res)=>{
	
	const data=bookingsInputValidation.safeParse(req.body)
	if (!data.success) {
		return res.status(400).json({msg:"booking inputs are invalid"})
	}
	const total_cost=data.data.days*data.data.rent_per_day;
	const userbooking=await client.bookings.create({
		data:{
			car_name:data.data.car_name,
			days:data.data.days,
			rent_per_day:data.data.rent_per_day,
			createdAt:new Date(),
			Status:"booked",
			totalCost:total_cost,
			userId:req.user!.userId 
		}
	})
	
	res.status(300).json({
		msg:"Booking successfully comeleted",
		"BookingId":userbooking.id,
		"totalCost":total_cost
	})
})

router.get("/bookings",authMiddleware,async(req,res)=>{
	const bookings=await client.bookings.findMany({
		where:{
			userId:req.user!.userId 
		}
	})
	res.status(200).json({
		bookings
	})
})

export default router;
