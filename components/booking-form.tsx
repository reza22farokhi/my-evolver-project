"use client";

import { useActionState } from "react";
import { createBooking } from "@/app/book/actions";
import type { ActionState, BookingField } from "@/types/form-state";
import { todayISO } from "@/lib/validation/booking";

const initialState: ActionState = { status: "idle" };

const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
];

function FieldError({
  id,
  errors,
}: {
  id: string;
  errors?: string[];
}) {
  if (!errors || errors.length === 0) return null;
  return (
    <p id={id} className="mt-1 text-sm text-red-600">
      {errors.join(" ")}
    </p>
  );
}

export default function BookingForm() {
  const [state, formAction, isPending] = useActionState(
    createBooking,
    initialState,
  );

  const submitted = state.status === "error" ? state.submittedValues : undefined;
  const fieldErrors: Partial<Record<BookingField, string[]>> =
    state.status === "error" ? (state.fieldErrors ?? {}) : {};

  const describedBy = (field: BookingField, hint?: string) => {
    const ids = [`${field}-error`];
    if (hint) ids.push(hint);
    return ids.join(" ");
  };

  const inputClass = (field: BookingField) =>
    [
      "w-full rounded-md border bg-white px-3 py-2 text-sm shadow-sm",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
      fieldErrors[field]
        ? "border-red-500"
        : "border-gray-300",
    ].join(" ");

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-green-200 bg-green-50 p-6 text-green-800"
      >
        <p className="text-lg font-semibold">رزرو با موفقیت انجام شد</p>
        <p className="mt-2 text-sm">{state.message}</p>
        <a
          href="/book"
          className="mt-4 inline-block text-sm font-medium text-brand-700 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          رزرو نوبت جدید
        </a>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-5" aria-labelledby="book-heading">
      <div>
        <h1 id="book-heading" className="text-2xl font-bold text-gray-900">
          فرم رزرو نوبت
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          برای رزرو نوبت، اطلاعات زیر را تکمیل کنید.
        </p>
      </div>

      {state.status === "error" && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {state.message}
        </div>
      )}

      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-800">
          نام و نام خانوادگی
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          defaultValue={submitted?.name ?? ""}
          aria-invalid={fieldErrors.name ? true : undefined}
          aria-describedby={describedBy("name")}
          className={inputClass("name")}
        />
        <FieldError id="name-error" errors={fieldErrors.name} />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-800">
          ایمیل
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={submitted?.email ?? ""}
          aria-invalid={fieldErrors.email ? true : undefined}
          aria-describedby={describedBy("email")}
          className={inputClass("email")}
        />
        <FieldError id="email-error" errors={fieldErrors.email} />
      </div>

      <fieldset className="space-y-2">
        <legend className="mb-1 text-sm font-medium text-gray-800">
          تاریخ و ساعت
        </legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="date" className="mb-1 block text-xs text-gray-600">
              تاریخ
            </label>
            <input
              id="date"
              name="date"
              type="date"
              min={todayISO()}
              defaultValue={submitted?.date ?? ""}
              aria-invalid={fieldErrors.date ? true : undefined}
              aria-describedby={describedBy("date")}
              className={inputClass("date")}
            />
            <FieldError id="date-error" errors={fieldErrors.date} />
          </div>
          <div>
            <label htmlFor="time" className="mb-1 block text-xs text-gray-600">
              ساعت
            </label>
            <select
              id="time"
              name="time"
              defaultValue={submitted?.time ?? ""}
              aria-invalid={fieldErrors.time ? true : undefined}
              aria-describedby={describedBy("time")}
              className={inputClass("time")}
            >
              <option value="">انتخاب کنید</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            <FieldError id="time-error" errors={fieldErrors.time} />
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="notes" className="mb-1 block text-sm font-medium text-gray-800">
          توضیحات (اختیاری)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          defaultValue={submitted?.notes ?? ""}
          aria-invalid={fieldErrors.notes ? true : undefined}
          aria-describedby={describedBy("notes")}
          className={inputClass("notes")}
        />
        <FieldError id="notes-error" errors={fieldErrors.notes} />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center rounded-md bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isPending ? "در حال ارسال…" : "رزرو نوبت"}
      </button>
    </form>
  );
}