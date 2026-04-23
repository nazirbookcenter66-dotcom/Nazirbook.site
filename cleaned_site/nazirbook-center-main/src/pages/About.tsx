import { motion } from "framer-motion";
import { Heart, Users, Award } from "lucide-react";
import ownerAtiq from "@/assets/owner-atiq.jpg";
import ownerAniq from "@/assets/owner-aniq.jpg";
import founderFaqir from "@/assets/founder-faqir-muhammad.jpg";
import interior1 from "@/assets/store-interior-1.jpg";
import interior2 from "@/assets/store-interior-2.jpg";
import interior3 from "@/assets/store-interior-3.jpg";
import interior4 from "@/assets/store-interior-4.jpg";
import interior5 from "@/assets/store-interior-5.jpg";
import interior6 from "@/assets/store-interior-6.jpg";

const About = () => {
  return (
    <>
      <section className="section bg-secondary/40">
        <div className="container-page max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="eyebrow">About Us</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-bold leading-tight">
              A trusted local bookstore, built on care since 2006.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
              Established in 2006, Nazir Book Center has been a friendly, dependable name
              in Chak No 66jb, Dhandra and across Faisalabad — focused on affordability
              and on supporting students at every stage of their education.
            </p>
            <p className="mt-4 text-lg italic text-accent font-display">
              "Serving the community with dedication and care."
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid md:grid-cols-3 gap-6">
          {[
            { i: Heart, t: "Care First", d: "We treat every customer like family — from a single pencil to a full course set." },
            { i: Users, t: "Student Focused", d: "Affordable pricing and honest advice tailored to students and parents." },
            { i: Award, t: "Quality Assured", d: "Original books, neat printing, and binding that lasts." },
          ].map((v, i) => (
            <motion.div key={v.t}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-border p-7 bg-card hover:shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-foreground">
                <v.i className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{v.t}</h3>
              <p className="mt-2 text-muted-foreground">{v.d}</p>
            </motion.div>
          ))}
        </div>
      </section>
      {/* OWNERS */}
      <section className="section bg-gradient-warm">
        <div className="container-page">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16">
            <span className="eyebrow">Meet the owners</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">The brothers behind the counter</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Nazir Book Center is proudly managed by two brothers committed to serving
              their community with dedication, trust, and quality service.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
            {[
              {
                name: "Atiq",
                role: "Co-Owner",
                img: ownerAtiq,
                position: "center 25%",
                desc: "Dedicated to providing quality books and reliable services, he ensures every customer receives the best experience with honesty and care.",
              },
              {
                name: "Aniq",
                role: "Co-Owner",
                img: ownerAniq,
                position: "center 12%",
                desc: "Focused on customer satisfaction and fast service, he plays a key role in supporting students and the local community.",
              },
            ].map((o, i) => (
              <motion.div key={o.name}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.15 }}
                className="text-center">
                <div className="relative mx-auto w-56 h-56 md:w-64 md:h-64">
                  <div className="absolute -inset-3 rounded-3xl bg-gradient-ink opacity-10 rotate-3" />
                  <img src={o.img} alt={`${o.name}, ${o.role} of Nazir Book Center`}
                    width={512} height={512} loading="lazy"
                    style={{ objectPosition: o.position }}
                    className="relative h-full w-full object-cover rounded-3xl shadow-elegant" />
                </div>
                <h3 className="mt-7 font-display text-2xl md:text-3xl font-bold">{o.name}</h3>
                <div className="mt-1 text-sm uppercase tracking-[0.2em] text-accent font-semibold">{o.role}</div>
                <p className="mt-4 text-muted-foreground leading-relaxed max-w-sm mx-auto">{o.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LONG-SERVING TEAM MEMBER */}
      <section className="section">
        <div className="container-page">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Our Team</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">A familiar face at the counter</h2>
          </motion.div>

          <div className="grid md:grid-cols-[auto,1fr] gap-8 md:gap-12 items-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="relative mx-auto">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-ink opacity-10 -rotate-3" />
              <img
                src={founderFaqir}
                alt="Faqir Muhammad, team member at Nazir Book Center since 2013"
                width={400} height={400} loading="lazy"
                style={{ objectPosition: "center 18%" }}
                className="relative w-48 h-48 md:w-56 md:h-56 object-cover rounded-3xl shadow-elegant"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center md:text-left">
              <h3 className="font-display text-2xl md:text-3xl font-bold">Faqir Muhammad</h3>
              <div className="mt-1 text-sm uppercase tracking-[0.2em] text-accent font-semibold">
                Senior Team Member · Since 2013
              </div>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                A trusted part of the Nazir Book Center family for over a decade, Faqir
                Muhammad is often the first friendly face customers meet. Known for his
                patience, product knowledge, and quick service at the photocopy and
                printing counter.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INSIDE OUR STORE GALLERY */}
      <section className="section bg-secondary/40">
        <div className="container-page">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Step inside</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold">Inside Nazir Book Center</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              A glimpse of our shelves — books, stationery, school bags, pens and
              everything a student needs, all under one roof.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 max-w-6xl mx-auto">
            {[
              { src: interior1, alt: "Main counter with stationery and school bags display", span: "col-span-2 row-span-2 aspect-square md:aspect-auto" },
              { src: interior2, alt: "Wall of notebooks and stationery shelves" },
              { src: interior3, alt: "Pens, pencils and colorful student supplies" },
              { src: interior6, alt: "Premium fountain pens and glue display" },
              { src: interior4, alt: "Wallets and notebooks in display cabinet" },
              { src: interior5, alt: "Wide variety of pens neatly arranged" },
            ].map((p, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`group relative overflow-hidden rounded-2xl shadow-soft ${p.span ?? "aspect-square"}`}>
                <img src={p.src} alt={p.alt} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
