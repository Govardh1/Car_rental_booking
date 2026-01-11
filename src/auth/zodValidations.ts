import z from "zod"

export const userInputValidation=z.object({
	username:z.string().min(3),
	password:z.string().min(8).max(15),
	
})