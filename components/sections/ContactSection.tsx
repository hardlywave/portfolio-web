import { contactLinks } from "@/constants/data";

export default function ContactSection() {
  return (
    <section id="contact" className="py-14">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="mb-4 text-2xl font-semibold text-[var(--accent)]">
          Contact
        </h2>
        <div className="space-y-2">
          {contactLinks.map(({ icon, label, href, external }) => (
            <p key={href} className="text-sm md:text-base text-white/80">
              {icon}{" "}
              <a
                href={href}
                className="underline decoration-[color:var(--accent)]/60 underline-offset-4 hover:text-[var(--accent)]"
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {label}
              </a>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
