import { z } from "zod";

/**
 * Schema for a booking request. Validated on the server; the client-side
 * checks are only a UX enhancement because browser constraints can be bypassed.
 */
export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ حرف باشد.")
    .max(80, "نام نباید بیشتر از ۸۰ حرف باشد."),
  email: z
    .string()
    .trim()
    .email("ایمیل معتبر وارد کنید."),
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "تاریخ را انتخاب کنید.")
    .refine((value) => value >= todayISO(), "تاریخ نمی‌تواند در گذشته باشد."),
  time: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/, "ساعت را انتخاب کنید."),
  notes: z.string().trim().max(500, "توضیحات نباید بیشتر از ۵۰۰ حرف باشد.").optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

/**
 * Returns today's date as a local `YYYY-MM-DD` string.
 * Avoids `toISOString().slice(0, 10)`, which serializes to UTC and can be
 * off by one day for users in negative UTC offsets during the evening.
 */
export function todayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}