"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BRAND } from "./shared";
import Dashboard from "./Dashboard";
const nav = [["Features", "#features"], ["How It Works", "#how"], ["Integrations", "#integrations"], ["Pricing", "#pricing"], ["Resources", "#resources"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);
  const links = nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-3 hover:text-teal lg:py-0">{l}</a>);
  return (<>
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="wrap flex h-18 items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          <button className="grid size-12 -ml-3 place-items-center lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <a href="#home" className="font-serif text-2xl text-ink">{BRAND}</a>
        </div>
        <nav aria-label="Main" className="hidden gap-8 text-sm lg:flex">{links}</nav>
        <div className="flex items-center gap-2">
          <a href="#pricing" className="btn whitespace-nowrap">Get Started</a>
        </div>
      </div>
      <AnimatePresence>{open && <motion.nav aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line lg:hidden"><div className="wrap flex flex-col py-3">{links}</div></motion.nav>}</AnimatePresence>
    </header>
    <section id="home" className="bg-soft pt-16 pb-20 md:pt-24">
      <div className="wrap pb-8 text-center">
        <p className="eyebrow">FINANCIAL CLARITY, SIMPLIFIED</p>
        <h1 className="mx-auto max-w-4xl text-4xl md:text-6xl">Make better financial decisions with a clearer view of your business.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg">Bring your income, expenses and cash flow together. {BRAND} helps you stay organized, understand your numbers and manage your business finances with confidence.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><a href="#pricing" className="btn">Get Started</a><a href="#features" className="btn alt">Explore Features</a></div>
      </div>
      <motion.div className="wrap" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}><Dashboard /></motion.div>
    </section>
  </>);
}
