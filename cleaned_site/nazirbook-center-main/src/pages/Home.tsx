import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Printer, Pencil, CheckCircle2, Star, Quote, Facebook, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-bookstore.jpg";
import catBooks from "@/assets/cat-books.jpg";
import catStationery from "@/assets/cat-stationery.jpg";
import catPrinting from "@/assets/cat-printing.jpg";
import { SITE } from "@/lib/site";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as const },
};

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="Nazir Book Center bookstore in Faisalabad" className="h-full w-full object-cover" width={1600} height={1100} />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="container-page relative py-24 md:py-36 lg:py-44 text-primary-foreground">
          <motion.div {...fadeUp} className="max-w-3xl">
            <span className="eyebrow text-gold">★ Faisalabad's Trusted Bookstore</span>
            <h1 className="mt-5 font-display font-bold text-4xl sm:text-5xl lg:text-7xl leading-[1.05]">
              Your Trusted <em className="text-gold not-italic">Bookstore</em> & Printing Partner in Faisalabad
            </h1>
            <p className="mt-6 text-lg md:text-xl text-primary-foreground/85 max-w-2xl">
              Books, Stationery, Photocopy & Printing Services at affordable prices —
              serving students and the community with care.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gold hover:bg-gold/90 text-gold-foreground font-semibold shadow-warm">
                <Link to="/books">Browse Books <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-primary-foreground/75">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold" /> Affordable prices</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold" /> Fast service</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-gold" /> Student friendly</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section paper-texture">
        <div className="container-page grid lg:grid-cols-12 gap-10 items-center">
          <motion.div {...fadeUp} className="lg:col-span-7">
            <span className="eyebrow">About Nazir Book Center</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground leading-tight">
              A neighbourhood bookstore where students, readers and professionals all feel at home.
            </h2>
          </motion.div>
          <motion.p {...fadeUp} className="lg:col-span-5 text-lg text-muted-foreground leading-relaxed">
            From school textbooks and novels to high-quality colour printing and binding,
            Nazir Book Center has served the people of Chak No 66jb, Dhandra and greater
            Faisalabad with honesty, speed and a smile.
          </motion.p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section bg-secondary/40">
        <div className="container-page">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">What we offer</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Explore our categories</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Books", desc: "School, college, novels, Islamic & more.", img: catBooks, icon: BookOpen, href: "/books" },
              { title: "Stationery", desc: "Pens, notebooks, geometry sets, art supplies.", img: catStationery, icon: Pencil, href: "/books" },
              { title: "Printing & Copy", desc: "Photocopy, colour printing, scanning, binding.", img: catPrinting, icon: Printer, href: "/services" },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link to={c.href} className="group block overflow-hidden rounded-2xl bg-card shadow-soft hover:shadow-elegant transition-all duration-500">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={c.img} alt={c.title} loading="lazy" width={900} height={900}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-secondary text-accent">
                        <c.icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-2xl font-bold">{c.title}</h3>
                    </div>
                    <p className="mt-3 text-muted-foreground">{c.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:gap-3 transition-all">
                      Explore <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section">
        <div className="container-page">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">Why choose us</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Built on trust. Powered by care.</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { t: "Affordable Prices", d: "Honest, student-friendly rates on every book and service." },
              { t: "Fast Service", d: "Quick photocopy, printing and binding while you wait." },
              { t: "Student Friendly", d: "We know what students need and recommend what's right." },
              { t: "Wide Range", d: "From kindergarten to college, novels to Islamic books." },
            ].map((f, i) => (
              <motion.div key={f.t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-border bg-card p-6 hover:border-accent/50 hover:shadow-soft transition-all">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-ink text-primary-foreground">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-bold">{f.t}</h3>
                <p className="mt-2 text-muted-foreground">{f.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section bg-gradient-warm">
        <div className="container-page">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">Kind words</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Loved by students & families</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "Ahmed Raza", r: "College Student", t: "Best place in Dhandra for books and printing. Always reasonable and quick. Highly recommended." },
              { n: "Sana Bibi", r: "Parent", t: "I buy all my children's school books from Nazir Book Center. Friendly staff and fair prices." },
              { n: "Hamza Khan", r: "University Student", t: "Their colour printing quality is excellent and the spiral binding is neat. My go-to shop." },
            ].map((t, i) => (
              <motion.div key={t.n} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative rounded-2xl bg-card p-7 shadow-soft">
                <Quote className="absolute -top-4 left-6 h-8 w-8 text-gold" />
                <div className="flex gap-0.5 text-gold mb-3">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-foreground/85 leading-relaxed">"{t.t}"</p>
                <div className="mt-5 pt-5 border-t border-border">
                  <div className="font-semibold">{t.n}</div>
                  <div className="text-sm text-muted-foreground">{t.r}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL FOLLOW */}
      <section className="section">
        <div className="container-page">
          <motion.div {...fadeUp} className="rounded-3xl bg-gradient-ink text-primary-foreground p-10 md:p-16 text-center shadow-elegant">
            <span className="eyebrow text-gold">Follow us</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Stay connected on social media</h2>
            <p className="mt-4 max-w-xl mx-auto text-primary-foreground/75">
              New arrivals, offers, and behind-the-scenes from the shop.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {[
                { icon: Facebook, href: SITE.social.facebook, label: "Facebook" },
                { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
                { icon: Youtube, href: SITE.social.youtube, label: "YouTube" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-primary-foreground/10 hover:bg-gold hover:text-gold-foreground px-6 py-3 font-medium transition-all">
                  <s.icon className="h-5 w-5" /> {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
