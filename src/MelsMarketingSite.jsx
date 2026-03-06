import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

/**
 * Modern redesign of melsmarketingbk.com as a single-file React app
 * - Uses TailwindCSS utility classes
 * - No external UI kit required
 * - Three pages: Home, About, Contact (client-side tabs)
 * - Accessible, responsive, and print-friendly
 *
 * How to use:
 * 1) Drop this file into any React/Vite/Next app and render <MelsMarketingSite />
 * 2) Tailwind is recommended but not strictly required (the UI still degrades gracefully)
 * 3) Replace PLACEHOLDER_* content blocks with brand assets, copy, and links
 */

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const CONTACT = {
  phone: "(347) 533-7900",
  fax: "(347) 533-7909",
  email: "info@melsmarketingbk.com",
  address: "1022 Rutland Road, Brooklyn, NY 11212",
  hours: [
    { days: "Mon–Fri", time: "9:00 am – 4:30 pm" },
    { days: "Sat", time: "9:30 am – 4:00 pm" },
  ],
};

const SERVICES = [
  { title: "Business Consulting", desc: "Strategy and guidance for new and existing businesses." },
  { title: "Fax & Copy", desc: "Fast, reliable document services while you wait." },
  { title: "Notary Public", desc: "On-site notarization to make your paperwork official." },
  { title: "Forms & Applications", desc: "Help completing forms clearly and correctly." },
];

const FUTURE_CTA = [
  "Small Business Setup",
  "Digital Filing & Scanning",
  "Translations",
  "Resume & Letter Writing",
];

function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>{children}</section>
  );
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-6 md:px-8 ${className}`}>{children}</div>
  );
}

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      {/* Replace with the actual logo image */}
      <div className="h-9 w-9 rounded-xl bg-black text-white grid place-items-center font-bold">M</div>
      <div className="leading-tight">
        <div className="font-semibold tracking-tight">Mel’s Marketing</div>
        <div className="text-xs text-neutral-500">& Consulting Services</div>
      </div>
    </div>
  );
}

function Header({ page, setPage }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <Container className="flex h-16 items-center justify-between">
        <BrandMark />
        <nav aria-label="Primary" className="hidden gap-1 sm:flex">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                page === item.id
                  ? "bg-black text-white"
                  : "hover:bg-neutral-100 text-neutral-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            setPage("contact");
            const el = document.getElementById("contact-top");
            el?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          <Phone className="h-4 w-4" /> Call Us
        </a>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <Section id="hero" className="pt-8 md:pt-12">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Multi‑Service Business Center in Brooklyn
            </h1>
            <p className="mt-4 text-lg text-neutral-600">
              Consulting • Fax • Copy • Notary Public — friendly, fast, and reliable service for the
              Remsen Village & East Flatbush communities since 2010.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#services" className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-white">
                View Services <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border px-5 py-3">
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Visual placeholder – replace with a photo of the storefront or Brooklyn Bridge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border bg-gradient-to-br from-neutral-100 to-neutral-200"
            aria-label="Storefront image placeholder"
            role="img"
          >
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="text-7xl">🏙️</div>
                <p className="mt-2 text-sm text-neutral-600">Replace with storefront / Brooklyn image</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" className="bg-neutral-50">
      <Container>
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Our Services</h2>
        <p className="mt-2 max-w-2xl text-neutral-600">
          We provide everyday essentials for residents and small businesses — whether you need a quick copy or
          long‑term consulting, we’ve got you covered.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="mb-4 text-2xl">📄</div>
              <div className="font-semibold">{s.title}</div>
              <p className="mt-2 text-sm text-neutral-600">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border bg-white p-6">
          <div className="mb-4 text-sm font-medium text-neutral-500">Additional/Seasonal</div>
          <div className="flex flex-wrap gap-3">
            {FUTURE_CTA.map((item) => (
              <span key={item} className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm">
                <CheckCircle2 className="h-4 w-4" /> {item}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function About() {
  return (
    <Section id="about">
      <Container>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">About Us</h2>
            <p className="mt-4 text-neutral-700">
              We opened our doors in 2010 and have proudly served the Remsen Village and East Flatbush communities ever since.
              Our team focuses on delivering courteous, efficient service — whether it’s a simple fax or a bespoke consulting engagement.
            </p>
            <p className="mt-4 text-neutral-700">
              Our aim is to provide the highest level of customer service for every client, every time.
            </p>
          </div>
          <div className="rounded-3xl border bg-neutral-50 p-6">
            <div className="mb-3 text-sm font-semibold text-neutral-500">Quick Facts</div>
            <ul className="space-y-3 text-sm">
              <li><strong>Established:</strong> 2010</li>
              <li><strong>Neighborhoods:</strong> Remsen Village & East Flatbush</li>
              <li><strong>Services:</strong> Consulting, Fax, Copy, Notary Public, Forms Assistance</li>
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" className="bg-neutral-50">
      <Container>
        <div id="contact-top" className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Contact Us</h2>
            <div className="mt-6 space-y-4 text-sm text-neutral-700">
              <div className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4"/><span><strong>Phone:</strong> {CONTACT.phone}</span></div>
              <div className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 rotate-90"/><span><strong>Fax:</strong> {CONTACT.fax}</span></div>
              <div className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4"/><span><strong>Email:</strong> {CONTACT.email}</span></div>
              <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4"/><span><strong>Address:</strong> {CONTACT.address}</span></div>
              <div className="flex items-start gap-3"><Clock className="mt-0.5 h-4 w-4"/><span><strong>Hours:</strong> {CONTACT.hours.map(h => `${h.days} ${h.time}`).join("; ")}</span></div>
            </div>

            <form className="mt-8 space-y-3" onSubmit={(e) => e.preventDefault()} aria-label="Contact form">
              <div>
                <label className="mb-1 block text-sm font-medium" htmlFor="name">Name</label>
                <input id="name" required className="w-full rounded-xl border px-3 py-2" placeholder="Your name"/>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium" htmlFor="email">Email</label>
                <input id="email" type="email" required className="w-full rounded-xl border px-3 py-2" placeholder="you@example.com"/>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium" htmlFor="subject">Subject</label>
                <input id="subject" className="w-full rounded-xl border px-3 py-2" placeholder="How can we help?"/>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium" htmlFor="message">Message</label>
                <textarea id="message" rows={4} className="w-full rounded-xl border px-3 py-2" placeholder="Write your message here..." />
              </div>
              <button className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 font-semibold text-white">
                Send Message <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-neutral-500">This demo form does not submit anywhere. Connect it to your email/service of choice.</p>
            </form>
          </div>

          <div>
            {/* Map placeholder – replace the iframe src with a real Google Maps embed */}
            <div className="overflow-hidden rounded-3xl border">
              <div className="aspect-[4/3] w-full bg-neutral-200 grid place-items-center text-neutral-600">
                <div className="text-center">
                  <div className="text-6xl">🗺️</div>
                  <p className="mt-2 text-sm">Replace with Google Maps embed for 1022 Rutland Road, Brooklyn, NY 11212</p>
                </div>
              </div>
            </div>
            <div className="mt-4 text-xs text-neutral-500">Parking: Street parking typically available.</div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <Container className="flex flex-col items-center justify-between gap-3 py-10 text-sm md:flex-row">
        <div className="text-neutral-600">© {new Date().getFullYear()} Mel’s Marketing & Consulting Services Inc.</div>
        <div className="flex items-center gap-4 text-neutral-600">
          <a href="tel:+13475337900" className="underline-offset-4 hover:underline">Call</a>
          <a href="mailto:info@melsmarketingbk.com" className="underline-offset-4 hover:underline">Email</a>
          <a href="#contact" className="underline-offset-4 hover:underline">Directions</a>
        </div>
      </Container>
    </footer>
  );
}

export default function MelsMarketingSite() {
  const [page, setPage] = useState("home");
  const PageBody = useMemo(() => {
    switch (page) {
      case "about":
        return (
          <>
            <About />
          </>
        );
      case "contact":
        return (
          <>
            <Contact />
          </>
        );
      default:
        return (
          <>
            <Hero />
            <Services />
            <About />
            <Contact />
          </>
        );
    }
  }, [page]);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <Header page={page} setPage={setPage} />
      <main id="main">{PageBody}</main>
      <Footer />
    </div>
  );
}
