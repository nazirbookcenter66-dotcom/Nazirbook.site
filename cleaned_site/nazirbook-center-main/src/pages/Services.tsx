import { motion } from "framer-motion";
import { Copy, Printer, Palette, ScanLine, BookCopy, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

const services = [
  { icon: Copy,     name: "Black & White Photocopy", price: 10, unit: "per page", desc: "Crisp, fast photostate copies for all your documents." },
  { icon: Palette,  name: "Colour Photocopy",        price: 50, unit: "per page", desc: "Vibrant colour reproduction for important pages." },
  { icon: Printer,  name: "Black & White Printing",  price: 10, unit: "per page", desc: "Sharp laser printing for assignments and reports." },
  { icon: Zap,      name: "Colour Printing",         price: 15, unit: "per page", desc: "Premium colour prints for projects and presentations." },
  { icon: ScanLine, name: "Document Scanning",       price: 50, unit: "per document", desc: "High-resolution digital scans, emailed instantly." },
  { icon: BookCopy, name: "Spiral Binding",          price: 60, unit: "per book", desc: "Neat, durable spiral binding for thesis and notes." },
];

const Services = () => {
  return (
    <>
      <section className="bg-secondary/40 py-16 md:py-20">
        <div className="container-page text-center max-w-3xl mx-auto">
          <span className="eyebrow">Services & Pricing</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold">Photocopy, Printing & More</h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Affordable pricing with fast and reliable service — everything a student or professional needs, under one roof.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <motion.div key={s.name}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative rounded-2xl border border-border bg-card p-7 hover:shadow-elegant hover:border-accent/40 transition-all overflow-hidden">
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gold/10 group-hover:scale-150 transition-transform duration-700" />
                <div className="relative">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-ink text-primary-foreground">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold">{s.name}</h3>
                  <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-3xl font-display font-bold text-accent">Rs. {s.price}</span>
                    <span className="text-sm text-muted-foreground">/ {s.unit}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-10 text-center italic text-muted-foreground">
            Note: Affordable pricing with fast and reliable service. Bulk orders welcome — call for custom quotes.
          </p>

          <div className="mt-12 text-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
                Get a Quote on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-gradient-warm">
        <div className="container-page max-w-3xl">
          <div className="text-center mb-12">
            <span className="eyebrow">Frequently asked</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Questions, answered</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "Do you offer bulk discounts on printing?", a: "Yes — for orders above 100 pages we offer special rates. Call or WhatsApp us for a quote." },
              { q: "Can I send my file on WhatsApp for printing?", a: "Absolutely. Send us the PDF or document on WhatsApp and we'll have it ready when you arrive." },
              { q: "Do you stock all school board books?", a: "We carry Punjab Textbook Board and most private board syllabi. If we don't have it, we'll order it for you." },
              { q: "What are your shop timings?", a: "We are open every day from morning to evening. Call before visiting on Fridays for prayer break timing." },
              { q: "Do you provide colour printing same-day?", a: "Yes, most colour printing and photocopy jobs are completed while you wait." },
            ].map((f, i) => (
              <motion.details key={i}
                initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-xl bg-card border border-border p-5 cursor-pointer">
                <summary className="font-display font-semibold text-lg flex items-center justify-between list-none">
                  {f.q}
                  <span className="text-accent text-2xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
