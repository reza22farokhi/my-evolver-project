export type BookingField = "name" | "email" | "date" | "time" | "notes";

export type ActionState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<BookingField, string[]>>;
      submittedValues?: Partial<Record<BookingField, string>>;
    }
  | { status: "success"; message: string };