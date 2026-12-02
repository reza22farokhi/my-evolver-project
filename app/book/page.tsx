import type { Metadata } from "next";
import BookingForm from "@/components/booking-form";

export const metadata: Metadata = {
  title: "رزرو نوبت",
};

export default function BookPage() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <BookingForm />
    </div>
  );
}