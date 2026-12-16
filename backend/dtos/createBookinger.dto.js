import * as z from 'zod';

export const createBookingerSchema = z.object({
    kunde_id: z.number().int().positive("Gyldig kunde_id er påkrævet"),
    missionstype_id: z.number().int().positive("Gyldig missionstype_id er påkrævet"),
    by_id: z.number().int().positive("Gyldig by_id er påkrævet"),
    start_tid: z.string().trim().min(1, "Start tid er påkrævet"),
    slut_tid: z.string().trim().max(20),
    pris: z.number().nonnegative("Prisen skal være 0 eller højere"),
    gebyr: z.number().nonnegative(),
    note: z.string().trim().max(500).optional(),
});