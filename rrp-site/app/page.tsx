'use client';
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Megaphone, Users, Ticket, Star, Handshake, MapPin, Instagram, Facebook, Phone, ExternalLink, HeartHandshake, ChevronUp } from "lucide-react";

const BRAND = {
  name: "Rhodes&Rhodes Productions",
  tagline: "Story. Community. Excellence.",
  phone: "985-208-7064",
  email: "rrhodesproductions@gmail.com",
  location: "Thibodaux, Louisiana",
  socials: {
    instagram: "https://www.instagram.com/rhodesrhodesprod/",
    facebook: "https://www.facebook.com/RhodesRhodesProductions",
    linktree: "https://linktr.ee/rhodesrhodes",
  },
  cta: {
    tickets: "https://linktr.ee/rhodesrhodes",
    auditions: "https://linktr.ee/rhodesrhodes",
    donate: "https://linktr.ee/rhodesrhodes",
  },
  logo: "/assets/logo.png",
  colors: {
    primary: "#92278F",
    accent: "#FDB913",
  },
};

const NAV = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Productions", href: "#productions" },
  { label: "Programs", href: "#programs" },
  { label: "Auditions", href: "#auditions" },
  { label: "Tickets", href: "#tickets" },
  { label: "Get Involved", href: "#donate" },
  { label: "Contact", href: "#contact" },
];

const SHOWS = [
  {
    title: "Carrie: The Musical",
    subtitle: "Fall 2025",
    blurb: "A bold, haunting production exploring outsiderhood, power, and forgiveness—presented with R&R's signature heart.",
    image: "https://images.unsplash.com/photo-1515168833906-d2a3b82b302a?q=80&w=1600&auto=format&fit=crop",
    ctas: [
      { label: "Get Tickets", href: "#tickets", icon: Ticket },
      { label: "Volunteer", href: "#donate", icon: HeartHandshake },
    ],
    tags: ["Mainstage", "Musical"],
  },
  {
    title: "Hadestown: Teen Edition",
    subtitle: "July 2025 — Completed",
    blurb: "Our 25-person teen cast reimagined the underground with grit and poetry. Thank you for a sold-out summer!",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop",
    ctas: [{ label: "Show Photos", href: "#gallery", icon: ExternalLink }],
    tags: ["Education", "Teen Edition"],
  },
  {
    title: "Willy Wonka JR.",
    subtitle: "Spring 2025 — Completed",
    blurb: "A sweet, imaginative journey led by our youth company—packed houses and golden‑ticket smiles.",
    image: "https://images.unsplash.com/photo-1520975922361-24a6b3af2a58?q=80&w=1600&auto=format&fit=crop",
    ctas: [{ label: "Highlights", href: "#gallery", icon: ExternalLink }],
    tags: ["Youth", "JR Series"],
  },
];

const PROGRAMS = [
  { title: "Training Studio", icon: Users, text: "Acting, voice, and movement labs for artists of all ages. Technique with a focus on truthful storytelling and ensemble craft." },
  { title: "Rhodes&Rhodes Creative Arts Program", icon: Star, text: "Tue/Thu 6:00–7:30 PM at Bayou Region Incubator. Affordable, high‑impact training with annual showcase." },
  { title: "Community Partnerships", icon: Handshake, text: "We collaborate with schools, libraries, and nonprofits to expand arts access and literacy across the Bayou region." },
];

const Section = ({ id, className = "", children }: any) => (
  <section id={id} className={`py-16 md:py-24 ${className}`}>
    <div className="mx-auto max-w-7xl px-6 lg:px-8">{children}</div>
  </section>
);

const ThemedH2 = ({ children }: any) => (
  <h2 className="text-3xl font-semibold tracking-tight text-[var(--brand-primary)]">
    <span className="relative inline-block">
      {children}
      <span className="absolute -bottom-2 left-0 h-2 w-full bg-[var(--brand-accent)]/50"></span>
    </span>
  </h2>
);

const Header = () => (
  <div className="sticky top-0 z-40 border-b border-[var(--brand-primary)]/15 bg-white/90 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
      <a href="#top" className="flex items-center gap-3 font-semibold text-[var(--brand-primary)]">
        <img src={BRAND.logo} alt="Logo" className="h-10" /> {BRAND.name}
      </a>
      <nav className="hidden gap-6 md:flex items-center">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className="text-sm text-neutral-700 hover:text-[var(--brand-primary)]">{n.label}</a>
        ))}
        <a href={BRAND.socials.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[var(--brand-primary)] hover:text-[var(--brand-accent)] text-sm">
          <Instagram className="h-4 w-4" />
        </a>
        <a href={BRAND.socials.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[var(--brand-primary)] hover:text-[var(--brand-accent)] text-sm">
          <Facebook className="h-4 w-4" />
        </a>
        <a href={BRAND.socials.linktree} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[var(--brand-primary)] hover:text-[var(--brand-accent)] text-sm">
          <ExternalLink className="h-4 w-4" />
        </a>
      </nav>
      <Button className="rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-accent)] text-white border border-[var(--brand-accent)]/40">
        <a href="#tickets" className="inline-flex items-center"><Ticket className="mr-2 h-4 w-4"/>Tickets</a>
      </Button>
    </div>
  </div>
);

const Hero = () => (
  <div className="relative isolate overflow-hidden bg-gradient-to-br from-[var(--brand-primary)] via-purple-700 to-[var(--brand-primary)] text-white" id="top">
    <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[var(--brand-accent)]/40 via-transparent to-transparent" />
    <div className="mx-auto max-w-7xl px-6 py-24 md:py-36 lg:px-8">
      <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-bold sm:text-6xl">
        {BRAND.name}
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="mt-4 max-w-2xl text-lg text-neutral-100">
        {BRAND.tagline}
      </motion.p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button className="rounded-2xl bg-[var(--brand-accent)] hover:bg-yellow-400 text-black">
          <a href={BRAND.cta.tickets} className="inline-flex items-center"><Ticket className="mr-2 h-5 w-5" />Get Tickets</a>
        </Button>
        <Button className="rounded-2xl border-2 border-[var(--brand-accent)] text-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-black">
          <a href={BRAND.cta.auditions} className="inline-flex items-center"><Megaphone className="mr-2 h-5 w-5" />Auditions</a>
        </Button>
        <Button className="rounded-2xl bg-white/10 hover:bg-white/20 border border-white/30">
          <a href={BRAND.cta.donate} className="inline-flex items-center"><HeartHandshake className="mr-2 h-5 w-5" />Donate / Sponsor</a>
        </Button>
      </div>
    </div>
  </div>
);

const About = () => (
  <Section id="about">
    <ThemedH2>About Us</ThemedH2>
    <div className="mt-8 grid gap-8 md:grid-cols-2">
      <div>
        <p className="text-neutral-700 leading-relaxed">
          Rhodes&Rhodes Productions is a Bayou‑born theatre company helmed by Lauren J. Rhodes‑Charles and DJ Rhodes. We develop artists, build audiences,
          and tell truthful stories—center stage and in the classroom. From bold mainstage musicals to youth training, we champion access, excellence, and community.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge className="bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] border-[var(--brand-primary)]/20">Equity & Access</Badge>
          <Badge className="bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] border-[var(--brand-primary)]/20">Artist Development</Badge>
          <Badge className="bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] border-[var(--brand-primary)]/20">Community Partnerships</Badge>
        </div>
      </div>
      <div className="rounded-2xl border border-[var(--brand-primary)]/20 p-4">
        <div className="aspect-video w-full rounded-xl bg-gradient-to-br from-[var(--brand-accent)]/40 to-[var(--brand-primary)]/20 grid place-items-center text-sm text-neutral-700">
          Company Reel Placeholder
        </div>
        <p className="mt-2 text-sm text-neutral-500">Replace the placeholder with an embedded video.</p>
      </div>
    </div>
  </Section>
);

const Productions = () => (
  <Section id="productions" className="bg-neutral-50">
    <div className="flex items-center justify-between gap-4">
      <ThemedH2>Productions</ThemedH2>
      <a href="#gallery" className="text-sm text-[var(--brand-primary)] hover:underline">See gallery</a>
    </div>
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {SHOWS.map((s, i) => (
        <Card key={i} className="overflow-hidden rounded-2xl border-[var(--brand-primary)]/15">
          <div className="h-52 w-full bg-neutral-200" style={{ backgroundImage: `url(${s.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
          <CardHeader>
            <div className="flex items-center gap-2">
              {s.tags.map((t, idx) => (
                <Badge key={idx} className="border-[var(--brand-accent)]/40 bg-[var(--brand-accent)]/15 text-[var(--brand-primary)]">{t}</Badge>
              ))}
            </div>
            <CardTitle className="mt-2 text-xl text-[var(--brand-primary)]">{s.title}</CardTitle>
            <p className="text-sm text-neutral-500">{s.subtitle}</p>
          </CardHeader>
          <CardContent>
            <p className="text-neutral-700">{s.blurb}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.ctas.map((c: any, j: number) => {
                const Icon = c.icon;
                return (
                  <Button key={j} className={`rounded-xl ${j === 0 ? 'bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-accent)] hover:text-black' : 'bg-white border-2 border-[var(--brand-primary)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white'}`}>
                    <a href={c.href} className="inline-flex items-center"><Icon className="mr-2 h-4 w-4" />{c.label}</a>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </Section>
);

const Programs = () => (
  <Section id="programs">
    <ThemedH2>Programs</ThemedH2>
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {PROGRAMS.map((p, i) => (
        <Card key={i} className="rounded-2xl border-[var(--brand-primary)]/20">
          <CardHeader>
            <CardTitle className="text-xl text-[var(--brand-primary)] flex items-center gap-2">
              {React.createElement(p.icon, { className: "h-5 w-5 text-[var(--brand-accent)]" })}
              {p.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-neutral-700">{p.text}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </Section>
);

const Auditions = () => (
  <Section id="auditions" className="bg-neutral-50">
    <ThemedH2>Auditions</ThemedH2>
    <div className="mt-8 grid gap-8 md:grid-cols-2">
      <div>
        <p className="text-neutral-700">We post open calls here and on our socials. Prepare 16–32 bars in the style of the show and a 60‑second contemporary monologue unless otherwise noted.</p>
        <ul className="mt-6 space-y-3 text-neutral-700 list-disc list-inside">
          <li>Bring a headshot & resume</li>
          <li>Wear movement‑friendly clothing and closed‑toe shoes</li>
          <li>Conflicts calendar required at sign‑in</li>
        </ul>
      </div>
      <Card className="rounded-2xl border-[var(--brand-primary)]/20">
        <CardHeader>
          <CardTitle className="text-xl text-[var(--brand-primary)]">Join the Audition List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            <Button className="rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-accent)] hover:text-black">
              <a href={BRAND.cta.auditions} className="inline-flex items-center"><Megaphone className="mr-2 h-5 w-5" />Go to Linktree</a>
            </Button>
            <p className="text-xs text-neutral-500">You’ll be redirected to our Linktree to sign up.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  </Section>
);

const Tickets = () => (
  <Section id="tickets">
    <ThemedH2>Tickets</ThemedH2>
    <div className="mt-8 grid gap-8 md:grid-cols-2">
      <div>
        <p className="text-neutral-700">Purchase securely online. Doors open 30 minutes prior to curtain. All sales final unless a performance is canceled or rescheduled.</p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Card className="rounded-2xl border-[var(--brand-primary)]/20">
            <CardHeader>
              <CardTitle className="text-[var(--brand-primary)]">General Admission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-[var(--brand-primary)]">$20</p>
              <p className="text-sm text-neutral-600">Standard seating</p>
              <Button className="mt-4 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-accent)] hover:text-black"><a href={BRAND.cta.tickets}>Buy Now</a></Button>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-[var(--brand-primary)]/20">
            <CardHeader>
              <CardTitle className="text-[var(--brand-primary)]">Student / Senior</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-[var(--brand-primary)]">$15</p>
              <p className="text-sm text-neutral-600">ID required at door</p>
              <Button className="mt-4 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-accent)] hover:text-black"><a href={BRAND.cta.tickets}>Buy Now</a></Button>
            </CardContent>
          </Card>
        </div>
      </div>
      <Card className="rounded-2xl border-[var(--brand-primary)]/20">
        <CardHeader>
          <CardTitle className="text-xl text-[var(--brand-primary)]">Venue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-neutral-700"><MapPin className="h-5 w-5 text-[var(--brand-accent)]" /> HL Bourgeois Auditorium, Gray, LA</div>
          <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-[var(--brand-primary)]/20 bg-white" />
          <p className="mt-2 text-sm text-neutral-500">Accessible seating available. Please email us for accommodations.</p>
        </CardContent>
      </Card>
    </div>
  </Section>
);

const Donate = () => (
  <Section id="donate" className="bg-neutral-50">
    <ThemedH2>Get Involved</ThemedH2>
    <div className="mt-8 grid gap-8 md:grid-cols-2">
      <div>
        <p className="text-neutral-700">Your support powers training, productions, and scholarships. Join our circle of donors and sponsors.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { name: "Community Friend", amount: "$100+" },
            { name: "Supporter", amount: "$500+" },
            { name: "Patron", amount: "$1,000+" },
            { name: "Producer Circle", amount: "$2,000+" },
          ].map((t, i) => (
            <Card key={i} className="rounded-2xl border-[var(--brand-primary)]/20">
              <CardHeader>
                <CardTitle className="text-[var(--brand-primary)]">{t.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-[var(--brand-primary)]">{t.amount}</p>
                <Button className="mt-4 rounded-xl bg-[var(--brand-accent)] text-black hover:brightness-110"><a href={BRAND.cta.donate}>Donate</a></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <Card className="rounded-2xl border-[var(--brand-primary)]/20">
        <CardHeader>
          <CardTitle className="text-xl text-[var(--brand-primary)]">Sponsor Inquiry</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            <Button className="rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-accent)] hover:text-black"><a href={BRAND.cta.donate}>Go to Linktree</a></Button>
            <p className="text-xs text-neutral-500">You’ll be redirected to our Linktree to contact us.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  </Section>
);

const Contact = () => (
  <Section id="contact">
    <ThemedH2>Contact</ThemedH2>
    <div className="mt-8 grid gap-8 md:grid-cols-2">
      <div>
        <div className="space-y-3 text-neutral-700">
          <p className="flex items-center gap-2"><Phone className="h-5 w-5 text-[var(--brand-accent)]" /> {BRAND.phone}</p>
          <p className="flex items-center gap-2"><Mail className="h-5 w-5 text-[var(--brand-accent)]" /> <a className="underline text-[var(--brand-primary)]" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></p>
          <p className="flex items-center gap-2"><Instagram className="h-5 w-5 text-[var(--brand-accent)]" /> <a className="underline text-[var(--brand-primary)]" href={BRAND.socials.instagram}>Instagram</a></p>
          <p className="flex items-center gap-2"><Facebook className="h-5 w-5 text-[var(--brand-accent)]" /> <a className="underline text-[var(--brand-primary)]" href={BRAND.socials.facebook}>Facebook</a></p>
        </div>
      </div>
      <Card className="rounded-2xl border-[var(--brand-primary)]/20">
        <CardHeader>
          <CardTitle className="text-xl text-[var(--brand-primary)]">Send a Message</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            <Button className="rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-accent)] hover:text-black"><a href={BRAND.socials.linktree}>Contact via Linktree</a></Button>
          </div>
        </CardContent>
      </Card>
    </div>
  </Section>
);

const Footer = () => (
  <footer className="border-t border-[var(--brand-primary)]/15 bg-white">
    <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-neutral-600 lg:px-8">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Rhodes&Rhodes Productions. All rights reserved.</p>
        <nav className="flex flex-wrap gap-4 items-center">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-[var(--brand-primary)]">{n.label}</a>
          ))}
          <a href={BRAND.socials.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[var(--brand-primary)] hover:text-[var(--brand-accent)]">
            <Instagram className="h-4 w-4" /> Instagram
          </a>
          <a href={BRAND.socials.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[var(--brand-primary)] hover:text-[var(--brand-accent)]">
            <Facebook className="h-4 w-4" /> Facebook
          </a>
          <a href={BRAND.socials.linktree} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[var(--brand-primary)] hover:text-[var(--brand-accent)]">
            <ExternalLink className="h-4 w-4" /> Linktree
          </a>
        </nav>
      </div>
      <p className="mt-3 text-xs text-neutral-500">Built with Next.js, Tailwind, and minimal UI components.</p>
    </div>
  </footer>
);

const FloatingSocials = () => (
  <div className="fixed top-1/3 left-4 z-50 flex flex-col gap-4">
    <a href={BRAND.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-accent)]">
      <Instagram className="h-5 w-5" />
    </a>
    <a href={BRAND.socials.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-accent)]">
      <Facebook className="h-5 w-5" />
    </a>
    <a href={BRAND.socials.linktree} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-accent)]">
      <ExternalLink className="h-5 w-5" />
    </a>
  </div>
);

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 rounded-full border-2 border-[var(--brand-accent)] bg-[var(--brand-primary)] p-3 text-white shadow-lg transition hover:brightness-110"
    >
      <ChevronUp className="h-5 w-5" />
    </button>
  );
};

export default function RhodesRhodesSite() {
  return (
    <div className="min-h-screen bg-white text-neutral-900" style={{["--brand-primary" as any]: BRAND.colors.primary, ["--brand-accent" as any]: BRAND.colors.accent}}>
      <Header />
      <Hero />
      <About />
      <Productions />
      <Programs />
      <Auditions />
      <Tickets />
      <Donate />
      <Contact />
      <FloatingSocials />
      <BackToTop />
      <Footer />
    </div>
  );
}
