import FAQJsonLd from "@/components/FAQJsonLd";

interface ServiceFAQProps {
  faqs: { question: string; answer: string }[];
  className?: string;
}

/** Always-visible FAQ block for service pages, with matching FAQ structured data. */
const ServiceFAQ = ({ faqs, className = "" }: ServiceFAQProps) => (
  <section className={`border-t border-border py-16 md:py-20 ${className}`}>
    <FAQJsonLd faqs={faqs} />
    <div className="container">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-heading text-3xl font-bold text-foreground md:text-4xl">
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <div className="mt-10 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-heading text-base font-semibold text-foreground">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ServiceFAQ;
