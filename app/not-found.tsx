import type { Metadata } from "next";
import { Button } from "@/components/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center py-40">
      <p className="eyebrow text-ink-soft">Page not found</p>
      <h1 className="display mt-6 max-w-[14ch] text-[clamp(2.75rem,8vw,7.75rem)]">
        This thread doesn’t <em className="text-coral-deep">lead anywhere.</em>
      </h1>
      <p className="mt-8 max-w-[48ch] text-lg">
        The page you’re looking for may have moved. Let’s get you back on the path.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/contact/" variant="outline">Contact Us</Button>
      </div>
    </section>
  );
}
