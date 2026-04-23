import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { SITE } from "@/lib/site";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      toast.error("Please fill all fields.");
      return;
    }
    const text = `Hello Nazir Book Center!%0AName: ${form.name}%0APhone: ${form.phone}%0A%0A${form.message}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, "_blank");
    toast.success("Opening WhatsApp to send your message…");
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <>
      <section className="bg-secondary/40 py-16 md:py-20">
        <div className="container-page text-center max-w-3xl mx-auto">
          <span className="eyebrow">Get in touch</span>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold">We'd love to hear from you</h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Visit us in Dhandra, give us a call, or drop a message — we usually reply right away.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4">
            <a href={`tel:${SITE.phoneIntl}`} className="block rounded-2xl border border-border p-6 bg-card hover:border-accent transition-colors">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-accent-foreground"><Phone className="h-5 w-5" /></div>
                <h3 className="font-bold text-lg">Call Us</h3>
              </div>
              <p className="mt-3 text-muted-foreground text-sm">Tap to call instantly.</p>
              <p className="mt-1 font-display text-xl font-bold text-foreground">{SITE.phone}</p>
            </a>

            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="block rounded-2xl border border-border p-6 bg-card hover:border-accent transition-colors">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#25D366] text-white"><MessageCircle className="h-5 w-5" /></div>
                <h3 className="font-bold text-lg">WhatsApp</h3>
              </div>
              <p className="mt-3 text-muted-foreground text-sm">Chat with us — share files for printing.</p>
              <p className="mt-1 font-display text-xl font-bold text-foreground">{SITE.phone}</p>
            </a>

            <div className="rounded-2xl border border-border p-6 bg-card">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground"><MapPin className="h-5 w-5" /></div>
                <h3 className="font-bold text-lg">Visit the Shop</h3>
              </div>
              <p className="mt-3 text-muted-foreground">{SITE.address}</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-2xl bg-card border border-border p-7 md:p-10 shadow-soft">
            <h2 className="font-display text-2xl md:text-3xl font-bold">Send a message</h2>
            <p className="mt-2 text-muted-foreground">We'll reply on WhatsApp.</p>
            <div className="mt-6 grid gap-4">
              <div>
                <label className="text-sm font-medium">Your Name</label>
                <Input className="mt-1.5" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
              </div>
              <div>
                <label className="text-sm font-medium">Phone Number</label>
                <Input className="mt-1.5" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="03xx-xxxxxxx" />
              </div>
              <div>
                <label className="text-sm font-medium">Message</label>
                <Textarea className="mt-1.5 min-h-32" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" />
              </div>
              <Button type="submit" size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Send className="h-4 w-4" /> Send via WhatsApp
              </Button>
            </div>
          </motion.form>
        </div>

        {/* MAP */}
        <div className="container-page mt-14">
          <div className="rounded-2xl overflow-hidden border border-border shadow-soft">
            <iframe
              title="Nazir Book Center location"
              src={SITE.mapsEmbed}
              className="w-full h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
