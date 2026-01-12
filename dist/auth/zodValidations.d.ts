import z from "zod";
export declare const userInputValidation: z.ZodObject<{
    username: z.ZodString;
    password: z.ZodString;
}, z.z.core.$strip>;
export declare const bookingsInputValidation: z.ZodObject<{
    car_name: z.ZodString;
    days: z.ZodInt;
    rent_per_day: z.ZodInt;
}, z.z.core.$strip>;
//# sourceMappingURL=zodValidations.d.ts.map