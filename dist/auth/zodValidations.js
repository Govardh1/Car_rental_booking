import z from "zod";
export const userInputValidation = z.object({
    username: z.string().min(3),
    password: z.string().min(8).max(15),
});
export const bookingsInputValidation = z.object({
    car_name: z.string(),
    days: z.int(),
    rent_per_day: z.int(),
});
//# sourceMappingURL=zodValidations.js.map