import { ArrowUpRight } from "lucide-react";
import { email } from "@/lib/site";
import Links from "./Links";

export default function Contact() {
  return (
    <section id="contact" className="border-y bg-muted">
      <div className="wrap block-space flex flex-wrap items-center justify-between gap-8">
        <div>
          <h2 className="heading">Let’s work together.</h2>
          <a href={`mailto:${email}`} className="inline-flex items-center gap-2 text-xl font-medium text-primary hover:underline">{email} <ArrowUpRight /></a>
        </div>
        <div className="space-y-4 text-muted-foreground">
          <a href="tel:+84393930709" className="hover:text-primary">+84 393 930 709</a>
          <Links />
        </div>
      </div>
    </section>
  );
}
