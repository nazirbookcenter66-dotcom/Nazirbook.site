import { useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

type Product = {
  name: string;
  category: string;
  price: string;
  desc: string;
  emoji: string;
};

const products: Product[] = [
  { name: "Primary School Books", category: "School Books", price: "From Rs. 150", desc: "Punjab Textbook Board & private board books for all classes.", emoji: "📘" },
  { name: "Notebooks & Registers", category: "Stationery", price: "From Rs. 60", desc: "Quality notebooks, registers and copies in all sizes.", emoji: "📓" },
  { name: "F.Sc / F.A Books", category: "College Books", price: "From Rs. 350", desc: "Intermediate textbooks and key books for BISE Faisalabad.", emoji: "📗" },
  { name: "Famous Urdu Novels", category: "Novels", price: "From Rs. 400", desc: "Classic and modern Urdu novels by popular authors.", emoji: "📖" },
  { name: "Holy Quran & Tafseer", category: "Islamic Books", price: "From Rs. 250", desc: "Quran with translation, tafseer, hadith and dua books.", emoji: "🕌" },
  { name: "Geometry & Math Sets", category: "Stationery", price: "From Rs. 120", desc: "Compass, scales, calculators and exam essentials.", emoji: "📐" },
  { name: "English Course Books", category: "School Books", price: "From Rs. 200", desc: "Oxford & Cambridge series for grammar and literature.", emoji: "📕" },
  { name: "Children Story Books", category: "Novels", price: "From Rs. 100", desc: "Colourful storybooks for early readers, English & Urdu.", emoji: "📚" },
];

const categories = ["All", "School Books", "College Books", "Novels", "Islamic Books", "Stationery"];

const Books = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <>
      <section className="bg-secondary/40 py-16 md:py-20">
        <div className="container-page text-center max-w-3xl mx-auto">
          <span className="eyebrow">Our Collection</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold">Books & Stationery</h1>
          <p className="mt-5 text-lg text-muted-foreground">
            A wide range of school, college, Islamic and reading books along with quality stationery — all at honest prices.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((c) => (
              <button key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${
                  active === c
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border hover:border-accent text-foreground/80"
                }`}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((p, i) => (
              <motion.div key={p.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                className="group rounded-2xl bg-card border border-border overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition-all duration-500">
                <div className="aspect-square bg-gradient-warm grid place-items-center text-7xl group-hover:scale-110 transition-transform duration-500">
                  {p.emoji}
                </div>
                <div className="p-5">
                  <span className="text-xs uppercase tracking-wider text-accent font-semibold">{p.category}</span>
                  <h3 className="mt-1 font-display font-bold text-lg leading-snug">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-bold text-foreground">{p.price}</span>
                    <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi, I want to ask about: ${p.name}`)}`}
                      target="_blank" rel="noopener noreferrer"
                      className="text-xs font-semibold text-accent hover:underline">
                      Enquire →
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 text-center rounded-2xl bg-gradient-ink text-primary-foreground p-10">
            <h3 className="font-display text-2xl md:text-3xl font-bold">Looking for a specific book?</h3>
            <p className="mt-2 text-primary-foreground/80">We can source it for you. Just give us a call or WhatsApp.</p>
            <Button asChild size="lg" className="mt-6 bg-gold text-gold-foreground hover:bg-gold/90">
              <a href={`tel:${SITE.phoneIntl}`}><Phone className="h-4 w-4" /> Call {SITE.phone}</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Books;
