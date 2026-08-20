import { useState, useEffect } from 'react'
import LOGO_SRC from './imports/Untitled_design.png'

// ─── Constants & Storage ──────────────────────────────────────────────────────
const STORAGE_KEY = "genmedia_content_v1"

// ─── Types ────────────────────────────────────────────────────────────────────
interface Stat { value: string; label: string }
interface Service {
  id: number; number: string; title: string; tagline: string
  description: string; features: string[]; cta: string
}
interface PricingPlan {
  id: number; name: string; price: string; period: string
  description: string; highlighted: boolean; badge?: string
  features: string[]; cta: string
}
interface Testimonial {
  id: number; name: string; business: string; industry: string
  text: string; rating: number
}
interface Industry { icon: string; name: string }
interface SiteContent {
  global: { brandName: string; tagline: string; phone: string; email: string; whatsapp: string; instagram: string; location: string }
  hero: { headline: string; subheadline: string; cta1: string; cta2: string; cta3: string }
  stats: Stat[]
  services: Service[]
  pricing: PricingPlan[]
  testimonials: Testimonial[]
  industries: Industry[]
}

// ─── Defaults ─────────────────────────────────────────────────────────────────
const DEFAULT: SiteContent = {
  global: {
    brandName: "Gen Media Growth",
    tagline: "Digital Growth Partner for Local Businesses",
    phone: "+91 98765 43210",
    email: "hello@genmediagrowth.com",
    whatsapp: "+91 98765 43210",
    instagram: "https://www.instagram.com/genmediagrowth/",
    location: "India",
  },
  hero: {
    headline: "We Turn Local Businesses Into Online Brands.",
    subheadline: "Build your professional website, manage your social media presence, and reach more customers with targeted online advertising — all handled for you.",
    cta1: "Get Started",
    cta2: "Explore Services",
    cta3: "Book Free Consultation",
  },
  stats: [
    { value: "50+", label: "Businesses Helped" },
    { value: "3×", label: "Average Lead Growth" },
    { value: "₹10Cr+", label: "Ad Spend Managed" },
    { value: "100%", label: "Client Focused" },
  ],
  services: [
    {
      id: 1, number: "01",
      title: "Business Website Creation",
      tagline: "Your Business, Online.",
      description: "We build professional, fast-loading websites that showcase your products and services, generate enquiries, and convert visitors into real customers.",
      features: ["Product & Service Showcase", "Contact & Enquiry Forms", "WhatsApp Integration", "Google Maps & Location", "Mobile-First Design", "SEO-Ready Structure"],
      cta: "Get Your Website",
    },
    {
      id: 2, number: "02",
      title: "Social Media Management",
      tagline: "Stay Visible. Stay Relevant.",
      description: "We create, plan, and publish compelling content across Instagram, Facebook, and more — keeping your brand active and your audience engaged every day.",
      features: ["Content Planning & Creation", "Reels & Stories", "Profile Optimization", "Community Engagement", "Performance Tracking", "Monthly Reporting"],
      cta: "Grow Your Presence",
    },
    {
      id: 3, number: "03",
      title: "Online Advertising",
      tagline: "Reach the Right Customers.",
      description: "We run targeted Meta Ads, Google Ads, and Instagram campaigns designed to generate real enquiries, leads, and sales for your local business.",
      features: ["Meta & Instagram Ads", "Google Ads Management", "Lead Generation Campaigns", "Local Awareness Ads", "WhatsApp Enquiry Ads", "Campaign Reports"],
      cta: "Start Advertising",
    },
  ],
  pricing: [
    {
      id: 1, name: "Starter", price: "₹9,999", period: "/month",
      description: "For businesses starting their digital journey.",
      highlighted: false,
      features: ["5-Page Professional Website", "Instagram (12 posts/month)", "Profile Optimization", "Basic Monthly Report", "Email Support"],
      cta: "Get Started",
    },
    {
      id: 2, name: "Growth", price: "₹19,999", period: "/month",
      description: "For businesses ready to build consistent online visibility.",
      highlighted: true, badge: "Most Popular",
      features: ["Website + Ongoing Updates", "Instagram + Facebook (20 posts/month)", "Reels & Stories", "Meta Ads (₹5K budget managed)", "Weekly Reports", "Priority Support"],
      cta: "Start Growing",
    },
    {
      id: 3, name: "Scale", price: "₹34,999", period: "/month",
      description: "Complete digital growth for ambitious businesses.",
      highlighted: false,
      features: ["Full Website + Advanced Features", "All Platforms (30+ posts/month)", "Meta + Google Ads (₹15K budget)", "Dedicated Account Manager", "Daily Monitoring", "Custom Reports"],
      cta: "Scale My Business",
    },
  ],
  testimonials: [
    {
      id: 1, name: "Rahul Sharma", business: "Sharma Sweet House",
      industry: "Food & Beverage",
      text: "Gen Media Growth transformed our business. We went from zero online presence to receiving 50+ enquiries every month through our website and Instagram page.",
      rating: 5,
    },
    {
      id: 2, name: "Priya Patel", business: "Priya Boutique",
      industry: "Fashion & Retail",
      text: "Their social media management has been outstanding. Our Instagram engagement tripled in the first month and we are now getting customers from across the city.",
      rating: 5,
    },
    {
      id: 3, name: "Amit Verma", business: "V-Fit Gym",
      industry: "Health & Fitness",
      text: "The Meta Ads campaign they ran for our membership drive brought 40 new members in just 30 days. Best investment we have made for our business.",
      rating: 5,
    },
  ],
  industries: [
    { icon: "🍽️", name: "Restaurants & Cafes" },
    { icon: "💇", name: "Salons & Spas" },
    { icon: "🏋️", name: "Gyms & Fitness" },
    { icon: "🏥", name: "Clinics & Healthcare" },
    { icon: "👗", name: "Boutiques & Retail" },
    { icon: "🏠", name: "Real Estate" },
    { icon: "📚", name: "Education & Coaching" },
    { icon: "⚙️", name: "Home Services" },
    { icon: "🏨", name: "Hospitality" },
    { icon: "🚗", name: "Auto & Vehicles" },
    { icon: "⚖️", name: "Professional Services" },
    { icon: "🛒", name: "Local Retail" },
  ],
}

// ─── Admin credentials ─────────────────────────────────────────────────────
const ADMIN_ID = "admin"
const ADMIN_PASS = "genmedia2024"

// ─── Shared styles ─────────────────────────────────────────────────────────
const GRAD = "linear-gradient(135deg, #0BBFE0, #00D4A8)"
const GRAD_GLOW = "radial-gradient(circle, rgba(11,191,224,0.18) 0%, rgba(0,212,168,0.07) 50%, transparent 70%)"

const s = {
  maxW: { maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" } as React.CSSProperties,
  accentBtn: {
    background: GRAD, color: "#03080C", border: "none", borderRadius: 10,
    padding: "13px 30px", fontSize: 14, fontWeight: 700, fontFamily: "Outfit, sans-serif",
    cursor: "pointer", transition: "opacity 0.2s, transform 0.2s", display: "inline-block",
    textDecoration: "none", letterSpacing: "0.01em",
  } as React.CSSProperties,
  outlineBtn: {
    background: "transparent", color: "#F8F8FF", border: "1px solid rgba(11,191,224,0.25)",
    borderRadius: 10, padding: "13px 30px", fontSize: 14, fontWeight: 600,
    fontFamily: "Outfit, sans-serif", cursor: "pointer", transition: "all 0.2s",
    display: "inline-block", textDecoration: "none",
  } as React.CSSProperties,
}

// ─── Stars ─────────────────────────────────────────────────────────────────
function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= n ? "#0BBFE0" : "#0E2028", fontSize: 15 }}>★</span>
      ))}
    </div>
  )
}

// ─── Navbar ─────────────────────────────────────────────────────────────────
function Navbar({ c, onAdmin }: { c: SiteContent; onAdmin: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  const links = [
    ["Services", "#services"],
    ["How It Works", "#how-it-works"],
    ["Pricing", "#pricing"],
    ["Testimonials", "#testimonials"],
  ]

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(9,9,11,0.88)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(11,191,224,0.1)" : "none",
      transition: "all 0.3s ease",
    }}>
      <div style={{ ...s.maxW, display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <img src={LOGO_SRC} alt="Gen Media Growth" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover", flexShrink: 0, filter: "drop-shadow(0 0 8px rgba(11,191,224,0.5))" }} />
        </a>

        <div style={{ display: "flex", gap: 36, alignItems: "center" }} className="hidden md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} style={{ color: "#7AAAB8", textDecoration: "none", fontSize: 14, fontWeight: 500, fontFamily: "Outfit, sans-serif", transition: "color 0.2s" }}
              onMouseEnter={e => ((e.target as HTMLElement).style.color = "#FAFAFA")}
              onMouseLeave={e => ((e.target as HTMLElement).style.color = "#7AAAB8")}
            >{label}</a>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <a href="#contact" style={{ ...s.accentBtn, padding: "10px 20px" }}
            onMouseEnter={e => ((e.target as HTMLElement).style.background = "#09A8C5")}
            onMouseLeave={e => ((e.target as HTMLElement).style.background = "#0BBFE0")}
          >{c.hero.cta1}</a>

          <button
            onClick={() => setMenuOpen(v => !v)}
            style={{ background: "none", border: "none", color: "#FAFAFA", cursor: "pointer", padding: 8, display: "flex", flexDirection: "column", gap: 5 }}
            className="md:hidden"
            aria-label="Menu"
          >
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: "block", width: 22, height: 2, background: "#FAFAFA", borderRadius: 2, transition: "all 0.3s",
                transform: menuOpen ? (i === 0 ? "rotate(45deg) translate(5px,5px)" : i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none") : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div style={{ background: "#080E12", borderTop: "1px solid rgba(11,191,224,0.1)", padding: "0.75rem 1.5rem 1.25rem" }} className="md:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}
              style={{ display: "block", color: "#7AAAB8", textDecoration: "none", padding: "11px 0", fontSize: 15, fontFamily: "Outfit, sans-serif", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
            >{label}</a>
          ))}
        </div>
      )}
    </nav>
  )
}

// ─── Hero ───────────────────────────────────────────────────────────────────
function Hero({ c }: { c: SiteContent }) {
  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 72, position: "relative", overflow: "hidden" }}>
      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: "linear-gradient(rgba(11,191,224,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(11,191,224,0.06) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }} />
      {/* Purple glow */}
      <div style={{
        position: "absolute", top: "5%", right: "0%", width: 700, height: 700,
        background: "radial-gradient(circle, rgba(11,191,224,0.18) 0%, rgba(0,212,168,0.06) 50%, transparent 70%)",
        borderRadius: "50%", zIndex: 0,
      }} />
      <div style={{
        position: "absolute", bottom: "0%", left: "-5%", width: 500, height: 500,
        background: "radial-gradient(circle, rgba(0,212,168,0.08) 0%, transparent 70%)",
        borderRadius: "50%", zIndex: 0,
      }} />

      <div style={{ ...s.maxW, zIndex: 1, width: "100%", padding: "5rem 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="grid-cols-1 md:grid-cols-2">

          {/* Left: text */}
          <div>
            <div className="section-label" style={{ marginBottom: 20 }}>Digital Growth Agency</div>
            <h1 className="display-heading" style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", color: "#F8F8FF", marginBottom: 24, marginTop: 0, lineHeight: 1.1 }}>
              We Turn Local Businesses Into{" "}
              <span className="gradient-text">Online Brands.</span>
            </h1>
            <p style={{ color: "#7AAAB8", fontSize: 17, lineHeight: 1.7, marginBottom: 36, maxWidth: 520, fontWeight: 400 }}>
              {c.hero.subheadline}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
              <a href="#contact" style={{ ...s.accentBtn }}
                onMouseEnter={e => ((e.target as HTMLElement).style.background = "#09A8C5")}
                onMouseLeave={e => ((e.target as HTMLElement).style.background = "#0BBFE0")}
              >{c.hero.cta1}</a>
              <a href="#services" style={{ ...s.outlineBtn }}
                onMouseEnter={e => { const el = e.target as HTMLElement; el.style.background = "rgba(255,255,255,0.05)"; el.style.borderColor = "rgba(255,255,255,0.3)" }}
                onMouseLeave={e => { const el = e.target as HTMLElement; el.style.background = "transparent"; el.style.borderColor = "rgba(255,255,255,0.2)" }}
              >{c.hero.cta2}</a>
            </div>

            {/* Journey tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              {[["Build","#0BBFE0"], ["Manage","#00D4A8"], ["Grow","#00D4A8"]].map(([tag, color], i) => (
                <span key={tag} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ background: `${color}22`, border: `1px solid ${color}44`, color, padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{tag}</span>
                  {i < 2 && <span style={{ color: "#0E2028", fontSize: 14 }}>→</span>}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Dashboard mockup */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }} className="hidden md:flex">
            <HeroDashboard />
          </div>

        </div>
      </div>
    </section>
  )
}

// ─── Hero Dashboard Visual ──────────────────────────────────────────────────
function HeroDashboard() {
  const card = (style?: React.CSSProperties) => ({
    background: "#080E12",
    border: "1px solid rgba(11,191,224,0.14)",
    borderRadius: 14,
    ...style,
  } as React.CSSProperties)

  return (
    <div style={{ position: "relative", width: 380, height: 460 }}>
      {/* Main website card */}
      <div style={{ ...card({ padding: 20, position: "absolute", top: 0, left: 0, right: 0 }) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          {["#EF4444","#EAB308","#0BBFE0"].map(c => <div key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />)}
          <div style={{ flex: 1, height: 8, background: "#1C1C1E", borderRadius: 4, marginLeft: 8 }} />
        </div>
        <div style={{ background: "#0D1519", borderRadius: 10, padding: "16px 14px" }}>
          <div style={{ height: 10, width: "60%", background: "#0BBFE0", borderRadius: 4, marginBottom: 10, opacity: 0.9 }} />
          <div style={{ height: 7, width: "85%", background: "#27272A", borderRadius: 4, marginBottom: 6 }} />
          <div style={{ height: 7, width: "70%", background: "#27272A", borderRadius: 4, marginBottom: 16 }} />
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ height: 28, width: 80, background: "#0BBFE0", borderRadius: 6, opacity: 0.9 }} />
            <div style={{ height: 28, width: 80, background: "#27272A", borderRadius: 6 }} />
          </div>
        </div>
        <div style={{ color: "#7AAAB8", fontSize: 11, fontWeight: 600, marginTop: 12, letterSpacing: "0.05em" }}>YOUR WEBSITE — LIVE</div>
      </div>

      {/* Stats row */}
      <div style={{ position: "absolute", top: 195, left: 0, right: 0, display: "flex", gap: 10 }}>
        {[
          { label: "Leads", value: "42", up: true },
          { label: "Reach", value: "+127%", up: true },
          { label: "Ads Live", value: "3", up: true },
        ].map(stat => (
          <div key={stat.label} style={{ ...card({ flex: 1, padding: "14px 12px", textAlign: "center" as const }) }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#FAFAFA", fontFamily: "Outfit, sans-serif" }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: "#7AAAB8", marginTop: 2, fontWeight: 500 }}>{stat.label}</div>
            <div style={{ fontSize: 10, color: "#0BBFE0", marginTop: 3 }}>↑</div>
          </div>
        ))}
      </div>

      {/* Social media card */}
      <div style={{ ...card({ padding: 16, position: "absolute", bottom: 0, left: 0, right: 0 }) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#FAFAFA" }}>Social Media</div>
            <div style={{ fontSize: 11, color: "#7AAAB8" }}>Instagram · Facebook</div>
          </div>
          <div style={{ background: "rgba(11,191,224,0.14)", color: "#0BBFE0", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 20, letterSpacing: "0.05em" }}>ACTIVE</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {[1,2,3,4,5].map(i => (
            <div key={i} style={{ flex: 1, height: 44, borderRadius: 8, background: `hsl(${180 + i * 15},30%,11%)`, border: "1px solid rgba(11,191,224,0.1)" }} />
          ))}
        </div>
        <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 11, color: "#7AAAB8" }}>20 posts this month</span>
          <span style={{ fontSize: 11, color: "#0BBFE0", fontWeight: 600 }}>↑ 3× engagement</span>
        </div>
      </div>
    </div>
  )
}

// ─── Stats Bar ──────────────────────────────────────────────────────────────
function StatsBar({ c }: { c: SiteContent }) {
  return (
    <section style={{ borderTop: "1px solid rgba(11,191,224,0.1)", borderBottom: "1px solid rgba(11,191,224,0.1)", background: "#080E12" }}>
      <div style={{ ...s.maxW }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }} className="grid-cols-2 md:grid-cols-4">
          {c.stats.map((stat, i) => (
            <div key={i} style={{ padding: "2.5rem 1.5rem", borderRight: i < 3 ? "1px solid rgba(11,191,224,0.14)" : "none", textAlign: "center" }}>
              <div className="display-heading gradient-text" style={{ fontSize: "2.4rem", marginBottom: 4 }}>{stat.value}</div>
              <div style={{ fontSize: 13, color: "#3A7A8A", fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Services ───────────────────────────────────────────────────────────────
function Services({ c }: { c: SiteContent }) {
  const icons = ["🌐", "📱", "📣"]

  return (
    <section id="services" style={{ padding: "7rem 0" }}>
      <div style={s.maxW}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div className="section-label" style={{ marginBottom: 16 }}>What We Do</div>
          <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#FAFAFA", margin: 0, marginBottom: 16 }}>
            Three Services. One Growth System.
          </h2>
          <p style={{ color: "#3A7A8A", fontSize: 16, maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>
            Everything a local business needs to go from offline to online and start generating real customers.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }} className="grid-cols-1 md:grid-cols-3">
          {c.services.map((svc, i) => (
            <div key={svc.id} style={{
              background: "#080E12", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 20,
              padding: "2.5rem 2rem", transition: "border-color 0.3s, transform 0.3s",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(11,191,224,0.25)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)" }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(11,191,224,0.14)"; (e.currentTarget as HTMLElement).style.transform = "none" }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#0E2028", marginBottom: 20 }}>{svc.number}</div>
              <div style={{ fontSize: 32, marginBottom: 16 }}>{icons[i]}</div>
              <h3 style={{ fontFamily: "DM Serif Display, serif", fontSize: "1.4rem", color: "#FAFAFA", margin: 0, marginBottom: 6, letterSpacing: "-0.02em" }}>{svc.title}</h3>
              <div style={{ color: "#0BBFE0", fontSize: 12, fontWeight: 600, marginBottom: 16, letterSpacing: "0.03em" }}>{svc.tagline}</div>
              <p style={{ color: "#3A7A8A", fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>{svc.description}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 28 }}>
                {svc.features.map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#7AAAB8" }}>
                    <span style={{ color: "#0BBFE0", fontSize: 11 }}>✓</span>
                    {f}
                  </div>
                ))}
              </div>
              <a href="#contact" style={{ ...s.outlineBtn, fontSize: 13, padding: "10px 20px", display: "inline-block" }}
                onMouseEnter={e => { const el = e.target as HTMLElement; el.style.background = "rgba(255,255,255,0.05)" }}
                onMouseLeave={e => { const el = e.target as HTMLElement; el.style.background = "transparent" }}
              >{svc.cta} →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── How It Works ────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { n: "01", title: "Discover", desc: "We understand your business, goals, and current challenges." },
    { n: "02", title: "Build", desc: "We create your website and set up your online presence." },
    { n: "03", title: "Launch", desc: "We bring your business live across all digital platforms." },
    { n: "04", title: "Promote", desc: "We manage social media content and run advertising campaigns." },
    { n: "05", title: "Grow", desc: "We track results and continuously optimise for more customers." },
  ]

  return (
    <section id="how-it-works" style={{ padding: "7rem 0", background: "#080E12" }}>
      <div style={s.maxW}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div className="section-label" style={{ marginBottom: 16 }}>The Process</div>
          <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#FAFAFA", margin: 0, marginBottom: 16 }}>
            Simple Steps. Real Results.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "1.5rem", position: "relative" }} className="grid-cols-1 sm:grid-cols-5">
          {steps.map((step, i) => (
            <div key={step.n} style={{ textAlign: "center" }}>
              <div style={{
                width: 52, height: 52, borderRadius: "50%", margin: "0 auto 20px",
                background: GRAD, boxShadow: "0 4px 20px rgba(11,191,224,0.35)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "Outfit, sans-serif",
              }}>{step.n}</div>
              <h3 style={{ fontFamily: "DM Serif Display, serif", fontSize: "1.2rem", color: "#FAFAFA", marginBottom: 10, marginTop: 0 }}>{step.title}</h3>
              <p style={{ color: "#3A7A8A", fontSize: 13, lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
              {i < 4 && (
                <div style={{ color: "#0E2028", fontSize: 20, marginTop: 16 }} className="hidden sm:block">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Who We Help ─────────────────────────────────────────────────────────────
function WhoWeHelp({ c }: { c: SiteContent }) {
  return (
    <section style={{ padding: "7rem 0" }}>
      <div style={s.maxW}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div className="section-label" style={{ marginBottom: 16 }}>Who We Help</div>
          <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#FAFAFA", margin: 0 }}>
            Built for Businesses Ready to Grow Online.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "1rem" }} className="grid-cols-3 sm:grid-cols-4 md:grid-cols-6">
          {c.industries.map(ind => (
            <div key={ind.name} style={{
              background: "#080E12", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 14,
              padding: "1.5rem 1rem", textAlign: "center", transition: "all 0.25s",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(11,191,224,0.25)"; (e.currentTarget as HTMLElement).style.background = "rgba(11,191,224,0.05)" }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(11,191,224,0.14)"; (e.currentTarget as HTMLElement).style.background = "#080E12" }}
            >
              <div style={{ fontSize: 28, marginBottom: 10 }}>{ind.icon}</div>
              <div style={{ fontSize: 12, color: "#7AAAB8", fontWeight: 500, lineHeight: 1.4 }}>{ind.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Before / After ──────────────────────────────────────────────────────────
function BeforeAfter() {
  const before = [
    "No professional website", "Limited online visibility",
    "Inconsistent social media", "Hard for customers to find you",
    "Missing out on online leads",
  ]
  const after = [
    "Professional online presence", "Organized product & service showcase",
    "Active, engaging social media", "Targeted advertising reaching the right people",
    "Regular enquiries and new customers",
  ]

  return (
    <section style={{ padding: "7rem 0", background: "#080E12" }}>
      <div style={s.maxW}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div className="section-label" style={{ marginBottom: 16 }}>The Transformation</div>
          <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#FAFAFA", margin: 0 }}>
            Before and After Gen Media Growth
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }} className="grid-cols-1 md:grid-cols-2">
          {/* Before */}
          <div style={{ background: "#04080C", border: "1px solid rgba(11,191,224,0.1)", borderRadius: 20, padding: "2.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#EF4444" }} />
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", color: "#EF4444" }}>BEFORE</span>
            </div>
            {before.map(item => (
              <div key={item} style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "flex-start" }}>
                <span style={{ color: "#EF4444", fontSize: 14, marginTop: 2, flexShrink: 0 }}>✕</span>
                <span style={{ color: "#3A7A8A", fontSize: 14, lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>

          {/* After */}
          <div style={{ background: "linear-gradient(135deg, #04100E, #051510)", border: "1px solid rgba(11,191,224,0.25)", borderRadius: 20, padding: "2.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#0BBFE0" }} />
              <span className="gradient-text" style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em" }}>WITH GEN MEDIA GROWTH</span>
            </div>
            {after.map(item => (
              <div key={item} style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "flex-start" }}>
                <span style={{ color: "#0BBFE0", fontSize: 14, marginTop: 2, flexShrink: 0 }}>✓</span>
                <span style={{ color: "#FAFAFA", fontSize: 14, lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Pricing ─────────────────────────────────────────────────────────────────
function Pricing({ c }: { c: SiteContent }) {
  return (
    <section id="pricing" style={{ padding: "7rem 0" }}>
      <div style={s.maxW}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div className="section-label" style={{ marginBottom: 16 }}>Monthly Plans</div>
          <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#FAFAFA", margin: 0, marginBottom: 16 }}>
            Simple, Transparent Pricing.
          </h2>
          <p style={{ color: "#3A7A8A", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
            No hidden fees. No long-term lock-in. Cancel anytime.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem", alignItems: "start" }} className="grid-cols-1 md:grid-cols-3">
          {c.pricing.map(plan => (
            <div key={plan.id} style={{
              background: plan.highlighted ? "linear-gradient(145deg, #041412 0%, #071E1A 100%)" : "#080E12",
              border: plan.highlighted ? "1px solid rgba(11,191,224,0.55)" : "1px solid rgba(11,191,224,0.14)",
              boxShadow: plan.highlighted ? "0 0 40px rgba(11,191,224,0.15), inset 0 1px 0 rgba(167,139,250,0.1)" : "none",
              borderRadius: 20, padding: "2.5rem 2rem", position: "relative",
            }}>
              {plan.badge && (
                <div style={{
                  position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)",
                  background: GRAD, color: "#fff", fontSize: 11, fontWeight: 700,
                  padding: "4px 18px", borderRadius: 20, whiteSpace: "nowrap", letterSpacing: "0.07em",
                }}>{plan.badge}</div>
              )}
              <div style={{ marginBottom: 8, fontSize: 13, fontWeight: 600, color: "#7AAAB8" }}>{plan.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 8 }}>
                <span className="display-heading" style={{ fontSize: "2.2rem", color: "#FAFAFA" }}>{plan.price}</span>
                <span style={{ color: "#1A2A30", fontSize: 13 }}>{plan.period}</span>
              </div>
              <div style={{ color: "#3A7A8A", fontSize: 13, marginBottom: 28, lineHeight: 1.5 }}>{plan.description}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 13, color: "#7AAAB8" }}>
                    <span style={{ color: "#0BBFE0", fontSize: 11, marginTop: 3, flexShrink: 0 }}>✓</span>
                    {f}
                  </div>
                ))}
              </div>
              <a href="#contact" style={{
                ...s.accentBtn, display: "block", textAlign: "center",
                background: plan.highlighted ? GRAD : "transparent",
                border: plan.highlighted ? "none" : "1px solid rgba(11,191,224,0.25)",
                color: plan.highlighted ? "#fff" : "#FAFAFA",
              }}
                onMouseEnter={e => { const el = e.target as HTMLElement; el.style.background = plan.highlighted ? "#09A8C5" : "rgba(11,191,224,0.14)" }}
                onMouseLeave={e => { const el = e.target as HTMLElement; el.style.background = plan.highlighted ? "#0BBFE0" : "transparent" }}
              >{plan.cta}</a>
            </div>
          ))}
        </div>

        {/* Custom plan CTA */}
        <div style={{ textAlign: "center", marginTop: "3rem", padding: "2.5rem", background: "#080E12", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 20 }}>
          <div className="display-heading" style={{ fontSize: "1.6rem", color: "#FAFAFA", marginBottom: 12 }}>Need Something Different?</div>
          <p style={{ color: "#3A7A8A", fontSize: 15, marginBottom: 24 }}>Tell us about your business and we will build a plan that fits your exact needs and budget.</p>
          <a href="#contact" style={{ ...s.accentBtn }}
            onMouseEnter={e => ((e.target as HTMLElement).style.background = "#09A8C5")}
            onMouseLeave={e => ((e.target as HTMLElement).style.background = "#0BBFE0")}
          >Build My Custom Plan</a>
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials({ c }: { c: SiteContent }) {
  return (
    <section id="testimonials" style={{ padding: "7rem 0", background: "#080E12" }}>
      <div style={s.maxW}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div className="section-label" style={{ marginBottom: 16 }}>Client Stories</div>
          <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#FAFAFA", margin: 0 }}>
            Real Businesses. Real Results.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }} className="grid-cols-1 md:grid-cols-3">
          {c.testimonials.map(t => (
            <div key={t.id} style={{ background: "#0D1519", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 20, padding: "2rem" }}>
              <Stars n={t.rating} />
              <p style={{ color: "#D4D4D8", fontSize: 14, lineHeight: 1.8, margin: "18px 0 24px", fontStyle: "italic" }}>"{t.text}"</p>
              <div>
                <div style={{ fontWeight: 600, color: "#FAFAFA", fontSize: 14 }}>{t.name}</div>
                <div style={{ color: "#3A7A8A", fontSize: 12, marginTop: 3 }}>{t.business} · {t.industry}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Contact / CTA ───────────────────────────────────────────────────────────
function Contact({ c }: { c: SiteContent }) {
  const [form, setForm] = useState({ name: "", business: "", phone: "", email: "", type: "", services: "", budget: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const sendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const phoneDigits = c.global.whatsapp.replace(/\D/g, "")
    const text = `*New Growth Inquiry via Website*%0A` +
      `*Name:* ${encodeURIComponent(form.name)}%0A` +
      `*Business:* ${encodeURIComponent(form.business)}%0A` +
      `*Phone:* ${encodeURIComponent(form.phone)}%0A` +
      (form.email ? `*Email:* ${encodeURIComponent(form.email)}%0A` : "") +
      (form.type ? `*Industry:* ${encodeURIComponent(form.type)}%0A` : "") +
      (form.services ? `*Service Needed:* ${encodeURIComponent(form.services)}%0A` : "") +
      (form.budget ? `*Budget:* ${encodeURIComponent(form.budget)}%0A` : "") +
      (form.message ? `*Goals:* ${encodeURIComponent(form.message)}` : "")

    window.open(`https://wa.me/${phoneDigits}?text=${text}`, "_blank")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" style={{ padding: "7rem 0" }}>
      <div style={s.maxW}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "5rem", alignItems: "start" }} className="grid-cols-1 md:grid-cols-2">

          {/* Left info */}
          <div>
            <div className="section-label" style={{ marginBottom: 16 }}>Get In Touch</div>
            <h2 className="display-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#FAFAFA", margin: 0, marginBottom: 20 }}>
              Let's Grow Your Business.
            </h2>
            <p style={{ color: "#7AAAB8", fontSize: 16, lineHeight: 1.7, marginBottom: 40 }}>
              Tell us about your business and we will put together a customised growth plan for you — completely free.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { icon: "💬", label: "WhatsApp Chat", value: c.global.whatsapp, href: `https://wa.me/${c.global.whatsapp.replace(/\D/g,"")}?text=Hi%20Gen%20Media%20Growth%2C%20I'm%20interested%20in%20growing%20my%20business%20online!` },
                { icon: "📧", label: "Email", value: c.global.email, href: `mailto:${c.global.email}` },
                { icon: "📷", label: "Instagram", value: "@genmediagrowth", href: c.global.instagram },
                { icon: "📍", label: "Location", value: c.global.location, href: "#" },
              ].map(item => (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", gap: 14, alignItems: "center", textDecoration: "none", color: "inherit" }}
                >
                  <div style={{ width: 44, height: 44, background: "#080E12", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, color: "#3A7A8A", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>{item.label}</div>
                    <div style={{ fontSize: 14, color: "#7AAAB8", marginTop: 2 }}>{item.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div style={{ background: "#080E12", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 24, padding: "2.5rem" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "3rem 0" }}>
                <div style={{ fontSize: 48, marginBottom: 20 }}>🎉</div>
                <h3 className="display-heading" style={{ fontSize: "1.6rem", color: "#FAFAFA", marginBottom: 12 }}>Inquiry Received!</h3>
                <p style={{ color: "#7AAAB8", fontSize: 15, lineHeight: 1.6 }}>We will get back to you within 24 hours to discuss your business growth plan.</p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
                  <a
                    href={`https://wa.me/${c.global.whatsapp.replace(/\D/g,"")}?text=Hi%20Gen%20Media%20Growth%2C%20I%20just%20submitted%20an%20inquiry%20from%20${encodeURIComponent(form.name || "your website")}!`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ...s.accentBtn, padding: "10px 22px" }}
                  >Chat on WhatsApp Now</a>
                  <button onClick={() => { setSubmitted(false); setForm({ name: "", business: "", phone: "", email: "", type: "", services: "", budget: "", message: "" }) }} style={{ ...s.outlineBtn, padding: "10px 22px" }}>Send Another</button>
                </div>
              </div>
            ) : (
              <form onSubmit={sendToWhatsApp} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label>Your Name</label>
                    <input required placeholder="Raj Kumar" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  </div>
                  <div>
                    <label>Business Name</label>
                    <input required placeholder="My Business" value={form.business} onChange={e => setForm({...form, business: e.target.value})} />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label>Phone Number</label>
                    <input required placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                  </div>
                  <div>
                    <label>Email</label>
                    <input type="email" placeholder="you@business.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label>Business Type</label>
                  <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                    <option value="">Select your industry</option>
                    <option>Restaurant / Cafe</option>
                    <option>Salon / Spa</option>
                    <option>Gym / Fitness</option>
                    <option>Clinic / Healthcare</option>
                    <option>Retail / Boutique</option>
                    <option>Real Estate</option>
                    <option>Education / Coaching</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label>Services Needed</label>
                  <select value={form.services} onChange={e => setForm({...form, services: e.target.value})}>
                    <option value="">Select services</option>
                    <option>Website Creation</option>
                    <option>Social Media Management</option>
                    <option>Online Advertising</option>
                    <option>Complete Digital Growth Package</option>
                    <option>Not Sure — Need Guidance</option>
                  </select>
                </div>
                <div>
                  <label>Monthly Budget</label>
                  <select value={form.budget} onChange={e => setForm({...form, budget: e.target.value})}>
                    <option value="">Select your budget</option>
                    <option>Under ₹10,000/month</option>
                    <option>₹10,000 – ₹25,000/month</option>
                    <option>₹25,000 – ₹50,000/month</option>
                    <option>₹50,000+/month</option>
                  </select>
                </div>
                <div>
                  <label>Tell Us About Your Goals</label>
                  <textarea rows={3} placeholder="What do you want to achieve online?" value={form.message} onChange={e => setForm({...form, message: e.target.value})} style={{ resize: "vertical" }} />
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                  <button type="submit" style={{ ...s.accentBtn, flex: 1, textAlign: "center" }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.background = "#09A8C5")}
                    onMouseLeave={e => ((e.target as HTMLElement).style.background = "#0BBFE0")}
                  >Submit & Send on WhatsApp →</button>
                  <button type="button" onClick={handleSubmit} style={{ ...s.outlineBtn, padding: "13px 20px" }}
                    title="Submit without opening WhatsApp"
                  >Save</button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}


// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer({ c, onAdmin }: { c: SiteContent; onAdmin: () => void }) {
  return (
    <footer style={{ borderTop: "1px solid rgba(11,191,224,0.1)", padding: "4rem 0 2rem", background: "#030608" }}>
      <div style={s.maxW}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }} className="grid-cols-2 md:grid-cols-4">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <img src={LOGO_SRC} alt="Gen Media Growth" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} />
              <span style={{ fontFamily: "Outfit,sans-serif", fontWeight: 600, fontSize: 15, color: "#F0FAFA" }}>{c.global.brandName}</span>
            </div>
            <p style={{ color: "#1A2A30", fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>
              We help local businesses build their online presence, manage social media, and generate more customers through digital channels.
            </p>
            <a href={c.global.instagram} target="_blank" rel="noopener noreferrer"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 8, padding: "8px 14px", color: "#7AAAB8", textDecoration: "none", fontSize: 12, fontWeight: 600, display: "inline-flex", gap: 6, alignItems: "center" }}
            >📷 @genmediagrowth</a>
          </div>

          {[
            { heading: "Services", links: [["Website Creation","#services"],["Social Media","#services"],["Online Advertising","#services"],["Growth Package","#pricing"]] },
            { heading: "Company", links: [["How It Works","#how-it-works"],["Pricing","#pricing"],["Testimonials","#testimonials"],["Contact","#contact"]] },
            { heading: "Contact", links: [[c.global.email,`mailto:${c.global.email}`],[c.global.phone,`tel:${c.global.phone}`],[c.global.location,"#"]] },
          ].map(col => (
            <div key={col.heading}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#1A2A30", textTransform: "uppercase", marginBottom: 16 }}>{col.heading}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map(([label, href]) => (
                  <a key={label} href={href} style={{ color: "#3A7A8A", textDecoration: "none", fontSize: 13, transition: "color 0.2s" }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.color = "#FAFAFA")}
                    onMouseLeave={e => ((e.target as HTMLElement).style.color = "#3A7A8A")}
                  >{label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(11,191,224,0.1)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ color: "#0E2028", fontSize: 12 }}>© 2024 {c.global.brandName}. All rights reserved.</div>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <a href="#" style={{ color: "#0E2028", fontSize: 12, textDecoration: "none" }}>Privacy Policy</a>
            <a href="#" style={{ color: "#0E2028", fontSize: 12, textDecoration: "none" }}>Terms</a>
            <button onClick={onAdmin} style={{ background: "none", border: "none", cursor: "pointer", color: "#27272A", fontSize: 12, padding: 0 }}>Admin</button>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── Admin Login ──────────────────────────────────────────────────────────────
function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [id, setId] = useState("")
  const [pass, setPass] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (id === ADMIN_ID && pass === ADMIN_PASS) {
      onLogin()
    } else {
      setError("Incorrect Admin ID or Password.")
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#09090B", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <img src={LOGO_SRC} alt="Gen Media Growth" style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover", margin: "0 auto 16px", display: "block", filter: "drop-shadow(0 0 12px rgba(11,191,224,0.5))" }} />
          <h1 style={{ fontFamily: "DM Serif Display,serif", fontSize: "1.8rem", color: "#FAFAFA", margin: 0, marginBottom: 8 }}>Admin Login</h1>
          <p style={{ color: "#1A2A30", fontSize: 14 }}>Gen Media Growth — Content Editor</p>
        </div>

        <form onSubmit={handleSubmit} style={{ background: "#080E12", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 20, padding: "2.5rem", display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <label>Admin ID</label>
            <input required placeholder="admin" value={id} onChange={e => { setId(e.target.value); setError("") }} />
          </div>
          <div>
            <label>Password</label>
            <input type="password" required placeholder="••••••••••••" value={pass} onChange={e => { setPass(e.target.value); setError("") }} />
          </div>
          {error && <div style={{ color: "#EF4444", fontSize: 13, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, padding: "10px 14px" }}>{error}</div>}
          <button type="submit" style={{ ...s.accentBtn, textAlign: "center" }}>Login to Admin Panel</button>
          <a href="#" onClick={e => { e.preventDefault(); window.location.hash = "" }} style={{ textAlign: "center", color: "#1A2A30", fontSize: 13, textDecoration: "none" }}>← Back to Website</a>
        </form>
      </div>
    </div>
  )
}

// ─── Floating WhatsApp Button ───────────────────────────────────────────────
function FloatingWhatsApp({ phone }: { phone: string }) {
  const digits = phone.replace(/\D/g, "")
  return (
    <a
      href={`https://wa.me/${digits}?text=Hi%20Gen%20Media%20Growth%2C%20I'd%20like%20to%20know%20more%20about%20your%20digital%20growth%20services!`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 99,
        background: "#25D366",
        color: "#FFFFFF",
        borderRadius: "50%",
        width: 54,
        height: 54,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 6px 20px rgba(37, 211, 102, 0.45)",
        textDecoration: "none",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.transform = "scale(1.1)"
        ;(e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px rgba(37, 211, 102, 0.65)"
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.transform = "scale(1)"
        ;(e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(37, 211, 102, 0.45)"
      }}
      aria-label="Chat on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="#25D366" stroke="#FFFFFF" strokeWidth="1.5"/>
      </svg>
    </a>
  )
}

// ─── Admin Panel ─────────────────────────────────────────────────────────────
function AdminPanel({ content, setContent, onLogout, onReset }: {
  content: SiteContent
  setContent: (c: SiteContent) => void
  onLogout: () => void
  onReset: () => void
}) {
  const [tab, setTab] = useState("global")
  const [saved, setSaved] = useState(false)

  const save = (updated: SiteContent) => {
    setContent(updated)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const tabs = [
    { id: "global", label: "Global Settings" },
    { id: "hero", label: "Hero Section" },
    { id: "services", label: "Services" },
    { id: "pricing", label: "Pricing Plans" },
    { id: "testimonials", label: "Testimonials" },
    { id: "industries", label: "Industries" },
    { id: "stats", label: "Stats" },
  ]

  return (
    <div style={{ minHeight: "100vh", background: "#09090B", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ background: "#080E12", borderBottom: "1px solid rgba(11,191,224,0.14)", padding: "0 2rem" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src={LOGO_SRC} alt="Gen Media Growth" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} />
            <span style={{ fontFamily: "Outfit,sans-serif", fontWeight: 600, fontSize: 15, color: "#FAFAFA" }}>Admin Panel</span>
            {saved && <span style={{ background: "rgba(11,191,224,0.1)", border: "1px solid rgba(11,191,224,0.25)", color: "#0BBFE0", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20 }}>Saved ✓</span>}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button onClick={onReset} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", color: "#7AAAB8", borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "Outfit,sans-serif" }}>Reset Defaults</button>
            <a href="#" onClick={e => { e.preventDefault(); onLogout() }} style={{ ...s.outlineBtn, fontSize: 13, padding: "8px 18px" }}>View Website</a>
            <button onClick={onLogout} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#EF4444", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "Outfit,sans-serif" }}>Logout</button>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, maxWidth: 1300, margin: "0 auto", width: "100%", padding: "2rem" }}>
        {/* Sidebar */}
        <div style={{ width: 220, flexShrink: 0, marginRight: "2rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                background: tab === t.id ? "rgba(11,191,224,0.1)" : "transparent",
                border: tab === t.id ? "1px solid rgba(11,191,224,0.25)" : "1px solid transparent",
                color: tab === t.id ? "#0BBFE0" : "#3A7A8A",
                borderRadius: 10, padding: "10px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer",
                textAlign: "left", fontFamily: "Outfit,sans-serif", transition: "all 0.15s",
              }}>{t.label}</button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, background: "#080E12", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 16, padding: "2rem", minHeight: 600 }}>

          {tab === "global" && (
            <AdminGlobal content={content} save={save} />
          )}
          {tab === "hero" && (
            <AdminHero content={content} save={save} />
          )}
          {tab === "services" && (
            <AdminServices content={content} save={save} />
          )}
          {tab === "pricing" && (
            <AdminPricing content={content} save={save} />
          )}
          {tab === "testimonials" && (
            <AdminTestimonials content={content} save={save} />
          )}
          {tab === "industries" && (
            <AdminIndustries content={content} save={save} />
          )}
          {tab === "stats" && (
            <AdminStats content={content} save={save} />
          )}
        </div>
      </div>
    </div>
  )
}


// ─── Admin Sub-panels ────────────────────────────────────────────────────────
function AdminGlobal({ content, save }: { content: SiteContent; save: (c: SiteContent) => void }) {
  const [g, setG] = useState(content.global)
  const fields: [keyof typeof g, string][] = [
    ["brandName","Brand Name"],["tagline","Tagline"],["phone","Phone"],
    ["email","Email"],["whatsapp","WhatsApp Number"],["instagram","Instagram URL"],["location","Location"],
  ]
  return (
    <div>
      <h2 style={{ fontFamily: "DM Serif Display,serif", fontSize: "1.5rem", color: "#FAFAFA", marginBottom: 24, marginTop: 0 }}>Global Settings</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {fields.map(([key, lbl]) => (
          <div key={key}>
            <label>{lbl}</label>
            <input value={g[key]} onChange={e => setG({...g, [key]: e.target.value})} />
          </div>
        ))}
        <button style={{ ...s.accentBtn, marginTop: 8, alignSelf: "flex-start" }} onClick={() => save({...content, global: g})}>Save Changes</button>
      </div>
    </div>
  )
}

function AdminHero({ content, save }: { content: SiteContent; save: (c: SiteContent) => void }) {
  const [h, setH] = useState(content.hero)
  return (
    <div>
      <h2 style={{ fontFamily: "DM Serif Display,serif", fontSize: "1.5rem", color: "#FAFAFA", marginBottom: 24, marginTop: 0 }}>Hero Section</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div><label>Main Headline</label><input value={h.headline} onChange={e => setH({...h, headline: e.target.value})} /></div>
        <div><label>Supporting Text</label><textarea rows={3} value={h.subheadline} onChange={e => setH({...h, subheadline: e.target.value})} /></div>
        <div><label>Primary CTA Button</label><input value={h.cta1} onChange={e => setH({...h, cta1: e.target.value})} /></div>
        <div><label>Secondary CTA Button</label><input value={h.cta2} onChange={e => setH({...h, cta2: e.target.value})} /></div>
        <div><label>Third CTA Button</label><input value={h.cta3} onChange={e => setH({...h, cta3: e.target.value})} /></div>
        <button style={{ ...s.accentBtn, alignSelf: "flex-start" }} onClick={() => save({...content, hero: h})}>Save Changes</button>
      </div>
    </div>
  )
}

function AdminServices({ content, save }: { content: SiteContent; save: (c: SiteContent) => void }) {
  const [svcs, setSvcs] = useState(content.services)
  const [active, setActive] = useState(0)

  const updateSvc = (field: keyof Service, val: string) => {
    setSvcs(svcs.map((s, i) => i === active ? {...s, [field]: val} : s))
  }
  const updateFeature = (fi: number, val: string) => {
    const feats = [...svcs[active].features]
    feats[fi] = val
    setSvcs(svcs.map((s, i) => i === active ? {...s, features: feats} : s))
  }
  const addFeature = () => setSvcs(svcs.map((s, i) => i === active ? {...s, features: [...s.features, "New feature"]} : s))
  const removeFeature = (fi: number) => setSvcs(svcs.map((s, i) => i === active ? {...s, features: s.features.filter((_,j) => j !== fi)} : s))

  const svc = svcs[active]
  return (
    <div>
      <h2 style={{ fontFamily: "DM Serif Display,serif", fontSize: "1.5rem", color: "#FAFAFA", marginBottom: 20, marginTop: 0 }}>Services</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {svcs.map((s, i) => (
          <button key={s.id} onClick={() => setActive(i)} style={{ background: active===i ? "rgba(11,191,224,0.1)" : "transparent", border: active===i ? "1px solid rgba(11,191,224,0.25)" : "1px solid rgba(255,255,255,0.1)", color: active===i ? "#0BBFE0" : "#3A7A8A", borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "Outfit,sans-serif" }}>{s.number} {s.title.split(" ")[0]}</button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {([["number","Number"],["title","Service Title"],["tagline","Tagline"],["description","Description"],["cta","CTA Button Text"]] as [keyof Service, string][]).map(([k,l]) => (
          <div key={k}>
            <label>{l}</label>
            {k === "description" ? <textarea rows={3} value={svc[k] as string} onChange={e => updateSvc(k, e.target.value)} /> : <input value={svc[k] as string} onChange={e => updateSvc(k, e.target.value)} />}
          </div>
        ))}

        <div>
          <label>Features</label>
          {svc.features.map((f, fi) => (
            <div key={fi} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <input value={f} onChange={e => updateFeature(fi, e.target.value)} />
              <button onClick={() => removeFeature(fi)} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#EF4444", borderRadius: 6, padding: "0 12px", cursor: "pointer", fontSize: 16, flexShrink: 0 }}>×</button>
            </div>
          ))}
          <button onClick={addFeature} style={{ ...s.outlineBtn, fontSize: 12, padding: "6px 14px", marginTop: 4 }}>+ Add Feature</button>
        </div>

        <button style={{ ...s.accentBtn, alignSelf: "flex-start" }} onClick={() => save({...content, services: svcs})}>Save Services</button>
      </div>
    </div>
  )
}

function AdminPricing({ content, save }: { content: SiteContent; save: (c: SiteContent) => void }) {
  const [plans, setPlans] = useState(content.pricing)
  const [active, setActive] = useState(0)

  const upd = (field: keyof PricingPlan, val: string | boolean) => {
    setPlans(plans.map((p,i) => i===active ? {...p, [field]: val} : p))
  }
  const updFeature = (fi: number, val: string) => {
    const feats = [...plans[active].features]; feats[fi] = val
    setPlans(plans.map((p,i) => i===active ? {...p, features: feats} : p))
  }
  const addPlan = () => setPlans([...plans, { id: Date.now(), name: "New Plan", price: "₹0", period: "/month", description: "Plan description", highlighted: false, features: ["Feature 1"], cta: "Get Started" }])
  const removePlan = () => setPlans(plans.filter((_,i) => i !== active))

  const plan = plans[active]
  return (
    <div>
      <h2 style={{ fontFamily: "DM Serif Display,serif", fontSize: "1.5rem", color: "#FAFAFA", marginBottom: 20, marginTop: 0 }}>Pricing Plans</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {plans.map((p,i) => (
          <button key={p.id} onClick={() => setActive(i)} style={{ background: active===i ? "rgba(11,191,224,0.1)" : "transparent", border: active===i ? "1px solid rgba(11,191,224,0.25)" : "1px solid rgba(255,255,255,0.1)", color: active===i ? "#0BBFE0" : "#3A7A8A", borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "Outfit,sans-serif" }}>{p.name}</button>
        ))}
        <button onClick={addPlan} style={{ ...s.outlineBtn, fontSize: 12, padding: "8px 14px" }}>+ Add Plan</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {([["name","Plan Name"],["price","Price"],["period","Period (e.g. /month)"],["description","Description"],["badge","Badge Text (optional)"],["cta","CTA Button Text"]] as [keyof PricingPlan, string][]).map(([k,l]) => (
          <div key={k}>
            <label>{l}</label>
            <input value={plan[k] as string ?? ""} onChange={e => upd(k, e.target.value)} />
          </div>
        ))}

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <input type="checkbox" id="hl" checked={plan.highlighted} onChange={e => upd("highlighted", e.target.checked)} style={{ width: "auto" }} />
          <label htmlFor="hl" style={{ textTransform: "none", letterSpacing: 0, fontSize: 14, color: "#7AAAB8" }}>Highlight this plan (Most Popular)</label>
        </div>

        <div>
          <label>Features</label>
          {plan.features.map((f,fi) => (
            <div key={fi} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <input value={f} onChange={e => updFeature(fi, e.target.value)} />
              <button onClick={() => setPlans(plans.map((p,i) => i===active ? {...p, features: p.features.filter((_,j)=>j!==fi)} : p))} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#EF4444", borderRadius: 6, padding: "0 12px", cursor: "pointer", fontSize: 16, flexShrink: 0 }}>×</button>
            </div>
          ))}
          <button onClick={() => setPlans(plans.map((p,i) => i===active ? {...p, features: [...p.features,"New feature"]} : p))} style={{ ...s.outlineBtn, fontSize: 12, padding: "6px 14px", marginTop: 4 }}>+ Add Feature</button>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button style={{ ...s.accentBtn }} onClick={() => save({...content, pricing: plans})}>Save Plans</button>
          {plans.length > 1 && <button style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#EF4444", borderRadius: 8, padding: "10px 18px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "Outfit,sans-serif" }} onClick={() => { removePlan(); setActive(0) }}>Delete This Plan</button>}
        </div>
      </div>
    </div>
  )
}

function AdminTestimonials({ content, save }: { content: SiteContent; save: (c: SiteContent) => void }) {
  const [items, setItems] = useState(content.testimonials)
  const upd = (i: number, field: keyof Testimonial, val: string | number) => setItems(items.map((t,j) => j===i ? {...t, [field]: val} : t))
  const add = () => setItems([...items, { id: Date.now(), name: "Client Name", business: "Business Name", industry: "Industry", text: "Testimonial text here.", rating: 5 }])
  const remove = (i: number) => setItems(items.filter((_,j) => j!==i))

  return (
    <div>
      <h2 style={{ fontFamily: "DM Serif Display,serif", fontSize: "1.5rem", color: "#FAFAFA", marginBottom: 20, marginTop: 0 }}>Testimonials</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {items.map((t,i) => (
          <div key={t.id} style={{ background: "#0D1519", border: "1px solid rgba(11,191,224,0.14)", borderRadius: 14, padding: "1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div><label>Name</label><input value={t.name} onChange={e => upd(i,"name",e.target.value)} /></div>
              <div><label>Business</label><input value={t.business} onChange={e => upd(i,"business",e.target.value)} /></div>
              <div><label>Industry</label><input value={t.industry} onChange={e => upd(i,"industry",e.target.value)} /></div>
              <div><label>Rating (1–5)</label><input type="number" min={1} max={5} value={t.rating} onChange={e => upd(i,"rating",parseInt(e.target.value))} /></div>
            </div>
            <div><label>Testimonial Text</label><textarea rows={3} value={t.text} onChange={e => upd(i,"text",e.target.value)} /></div>
            <button onClick={() => remove(i)} style={{ marginTop: 10, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#EF4444", borderRadius: 8, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "Outfit,sans-serif" }}>Remove</button>
          </div>
        ))}
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ ...s.outlineBtn, fontSize: 13, padding: "10px 18px" }} onClick={add}>+ Add Testimonial</button>
          <button style={{ ...s.accentBtn }} onClick={() => save({...content, testimonials: items})}>Save Testimonials</button>
        </div>
      </div>
    </div>
  )
}

function AdminIndustries({ content, save }: { content: SiteContent; save: (c: SiteContent) => void }) {
  const [items, setItems] = useState(content.industries)
  const upd = (i: number, field: keyof Industry, val: string) => setItems(items.map((x,j) => j===i ? {...x, [field]: val} : x))
  const add = () => setItems([...items, { icon: "🏢", name: "New Industry" }])
  const remove = (i: number) => setItems(items.filter((_,j) => j!==i))

  return (
    <div>
      <h2 style={{ fontFamily: "DM Serif Display,serif", fontSize: "1.5rem", color: "#FAFAFA", marginBottom: 20, marginTop: 0 }}>Industries / Who We Help</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((ind,i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <input value={ind.icon} onChange={e => upd(i,"icon",e.target.value)} style={{ width: 60 }} />
            <input value={ind.name} onChange={e => upd(i,"name",e.target.value)} />
            <button onClick={() => remove(i)} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#EF4444", borderRadius: 6, padding: "0 12px", cursor: "pointer", fontSize: 16, height: 40, flexShrink: 0 }}>×</button>
          </div>
        ))}
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button style={{ ...s.outlineBtn, fontSize: 13, padding: "10px 18px" }} onClick={add}>+ Add Industry</button>
          <button style={{ ...s.accentBtn }} onClick={() => save({...content, industries: items})}>Save Industries</button>
        </div>
      </div>
    </div>
  )
}

function AdminStats({ content, save }: { content: SiteContent; save: (c: SiteContent) => void }) {
  const [items, setItems] = useState(content.stats)
  const upd = (i: number, field: keyof Stat, val: string) => setItems(items.map((x,j) => j===i ? {...x, [field]: val} : x))

  return (
    <div>
      <h2 style={{ fontFamily: "DM Serif Display,serif", fontSize: "1.5rem", color: "#FAFAFA", marginBottom: 20, marginTop: 0 }}>Stats Bar</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {items.map((stat,i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div><label>Value</label><input value={stat.value} onChange={e => upd(i,"value",e.target.value)} /></div>
            <div><label>Label</label><input value={stat.label} onChange={e => upd(i,"label",e.target.value)} /></div>
          </div>
        ))}
        <button style={{ ...s.accentBtn, alignSelf: "flex-start", marginTop: 8 }} onClick={() => save({...content, stats: items})}>Save Stats</button>
      </div>
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        return {
          ...DEFAULT,
          ...parsed,
          global: { ...DEFAULT.global, ...(parsed.global || {}) },
          hero: { ...DEFAULT.hero, ...(parsed.hero || {}) },
        }
      }
    } catch (err) {
      console.warn("Could not read stored content:", err)
    }
    return DEFAULT
  })

  const [view, setView] = useState<"site" | "login" | "admin">("site")

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === "#admin") {
        setView(v => (v === "admin" ? "admin" : "login"))
      } else if (view !== "site") {
        setView("site")
      }
    }
    handleHash()
    window.addEventListener("hashchange", handleHash)
    return () => window.removeEventListener("hashchange", handleHash)
  }, [view])

  const handleUpdateContent = (updated: SiteContent) => {
    setContent(updated)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch (err) {
      console.error("Could not persist content to localStorage:", err)
    }
  }

  const handleResetDefaults = () => {
    if (window.confirm("Are you sure you want to reset all content back to defaults?")) {
      setContent(DEFAULT)
      try {
        localStorage.removeItem(STORAGE_KEY)
      } catch (err) {
        console.error("Could not remove stored content:", err)
      }
    }
  }

  if (view === "login") {
    return <AdminLogin onLogin={() => setView("admin")} />
  }

  if (view === "admin") {
    return (
      <AdminPanel
        content={content}
        setContent={handleUpdateContent}
        onReset={handleResetDefaults}
        onLogout={() => {
          window.location.hash = ""
          setView("site")
          window.scrollTo(0, 0)
        }}
      />
    )
  }

  return (
    <div style={{ background: "#09090B", minHeight: "100vh", position: "relative" }}>
      <Navbar c={content} onAdmin={() => { window.location.hash = "#admin"; setView("login") }} />
      <Hero c={content} />
      <StatsBar c={content} />
      <Services c={content} />
      <HowItWorks />
      <WhoWeHelp c={content} />
      <BeforeAfter />
      <Pricing c={content} />
      <Testimonials c={content} />
      <Contact c={content} />
      <Footer c={content} onAdmin={() => { window.location.hash = "#admin"; setView("login") }} />
      <FloatingWhatsApp phone={content.global.whatsapp} />
    </div>
  )
}

