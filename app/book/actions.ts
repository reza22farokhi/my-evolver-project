"use server";

import { bookingSchema } from "@/lib/validation/booking";
import type { ActionState, BookingField } from "@/types/form-state";

/**
 * Server Action for the booking form.
 *
 * Uses `safeParse` and returns structured state instead of throwing, so
 * validation failures never crash to an error boundary or unmount the form.
 * `throw` is reserved for unrecoverable faults.
 */
export async function createBooking(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const submittedValues: Partial<Record<BookingField, string>> = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    date: String(formData.get("date") ?? ""),
    time: String(formData.get("time") ?? ""),
    notes: String(formData.get("notes") ?? ""),
  };

  const result = bookingSchema.safeParse({
    name: submittedValues.name,
    email: submittedValues.email,
    date: submittedValues.date,
    time: submittedValues.time,
    notes: submittedValues.notes,
  });

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors as Partial<
      Record<BookingField, string[]>
    >;
    return {
      status: "error",
      message: "لطفاً خطاهای فرم را برطرف کنید.",
      fieldErrors,
      submittedValues,
    };
  }

  // In a real app you would persist the booking here (DB insert, email, etc.).
  // Prevent double booking in the database with an exclusion constraint or
  // row lock, not with an application-level availability check.
  const when = `${result.data.date} ${result.data.time}`;

  return {
    status: "success",
    message: `نوبت شما برای ${when} با موفقیت رزرو شد.`,
  };
}