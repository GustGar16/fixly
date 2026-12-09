import type { Metadata } from "next";
import BookingWizard from "@/components/book/BookingWizard";

export const metadata: Metadata = { title: "Agendar servicio" };

export default function BookPage({ searchParams }: { searchParams: { category?: string } }) {
  return (
    <section className="bg-zelanto-mist min-h-[70vh]">
      <div className="container py-10 md:py-14 max-w-5xl">
        <BookingWizard initialCategory={searchParams.category} />
      </div>
    </section>
  );
}
