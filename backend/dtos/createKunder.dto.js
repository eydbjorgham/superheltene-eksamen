import * as z from 'zod';

export const createKunderSchema = z.object({
    navn: z.string().trim().min(1, "Navn er påkrævet"),
    kundetype: z.string().trim().min(1, "Kundetype er påkrævet"),
    email: z.string().trim().email("Ugyldig e-mailadresse"),
    telefon: z.string().trim().min(1, "Telefonnummer er påkrævet"),
    adresse: z.string().trim().min(1, "Adresse er påkrævet"),
    by_id: z.number().int().positive("Gyldig by_id er påkrævet"),
});