import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import ServiceFAQ from "@/components/ServiceFAQ";
import { Button } from "@/components/ui/button";

interface ServiceDetailPageProps {
  name: string;
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  tags: string[];
  heroImage: { src: string; alt: string };
  optionsHeading: string;
  optionsIntro: string;
  options: { title: string; desc: string }[];
  gallery: { src: string; alt: string }[];
  faqs: { question: string; answer: string }[];
  ctaHeading: string;
  ctaText: string;
  quotePath: string;
}

const ServiceDetailPage = (p: ServiceDetailPageProps) => (
  <Layout>
    <SEOHead title={p.title} description={p.description} canonicalPath={p.path} />
    <ServiceJsonLd
      name={p.name}
      description={p.description}
      url={`https://hellscanyondesigns.com${p.path}`}
    />

    {/* Hero */}
    <section className="relative py-20 md:py-28">
      <div className="container">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-heading text-sm font-medium tracking-[0.2em] text-primary">{p.eyebrow}</p>
            <h1 className="mt-4 font-heading text-4xl font-bold text-foreground md:text-5xl">{p.heading}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{p.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Button size="lg" asChild className="mt-8 font-heading tracking-wide">
              <Link to={p.quotePath}>
                Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative aspect-square overflow-hidden rounded-lg"
          >
            <img src={p.heroImage.src} alt={p.heroImage.alt} className="h-full w-full object-cover" />
          </motion.div>
        </div>
      </div>
    </section>

    {/* Options */}
    <section className="border-t border-border bg-secondary/30 py-20 md:py-28">
      <div className="container">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">{p.optionsHeading}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{p.optionsIntro}</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {p.options.map((option) => (
            <div key={option.title} className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground">{option.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{option.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Gallery */}
    <section className="border-t border-border py-20 md:py-28">
      <div className="container">
        <h2 className="text-center font-heading text-3xl font-bold text-foreground md:text-4xl">RECENT WORK</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.gallery.map((img) => (
            <div key={img.src} className="aspect-square overflow-hidden rounded-lg">
              <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>

    <ServiceFAQ faqs={p.faqs} className="bg-secondary/30" />

    {/* CTA */}
    <section className="border-t border-border py-16 md:py-20">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">{p.ctaHeading}</h2>
        <p className="mt-4 text-muted-foreground">{p.ctaText}</p>
        <Button size="lg" asChild className="mt-8 font-heading tracking-wide">
          <Link to={p.quotePath}>
            Request Your Free Quote <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  </Layout>
);

export default ServiceDetailPage;
