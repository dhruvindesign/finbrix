"use client";
import { useState } from "react";
import Art from "./Art";
import { BRAND } from "./shared";
const cols: [string, [string, string?][]][] = [
  ["Product", [["Features", "#features"], ["How It Works", "#how"], ["Pricing", "#pricing"], ["Integrations", "#integrations"]]],
  ["Company", [["About", "#why"], ["Contact"], ["Resources", "#resources"], ["Blog", "#resources"]]],
  ["Resources", [["Financial Guides", "#resources"], ["Help Centre"], ["FAQs"]]],
  ["Legal", [["Privacy Policy"], ["Terms & Conditions"]]],
  ["Social", [["LinkedIn"], ["X"], ["Instagram"]]],
];
export default function Footer() {
  const [note, setNote] = useState("");
  return (<footer id="start" className="bg-night text-fog">
    <div className="wrap sec grid items-center gap-10 lg:grid-cols-2">
      <div><p className="eyebrow !text-[#2bb3a8]">READY TO GET A CLEARER VIEW?</p>
        <h2 className="text-4xl !text-white md:text-6xl">Bring clarity to your business finances.</h2>
        <p className="my-6 max-w-xl text-lg">Keep your financial activity organized, understand your cash flow and make more informed decisions with {BRAND}.</p>
        <div className="flex flex-wrap gap-3"><a className="btn" href="#pricing">Get Started</a><a className="btn alt /30 !text-white hover:!bg-white/10" href="#features">Explore Features</a></div></div>
      <Art />
    </div>
    <div className="pb-10"><div className="wrap pt-14">
      <div className="mb-12 grid gap-8 md:grid-cols-2">
        <div><p className="font-serif text-3xl text-white">{BRAND}</p><p className="mt-2 max-w-sm">Helping businesses bring clarity, structure and confidence to everyday financial management.</p></div>
        <form onSubmit={e => { e.preventDefault(); e.currentTarget.reset(); setNote("Thanks. This is a demo, so your email was not stored."); }}>
          <label htmlFor="email">Get the newsletter</label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row"><input id="email" type="email" required placeholder="you@example.com" className="min-w-0 flex-1 rounded-lg bg-white p-3 text-ink" /><button className="btn ">Subscribe</button></div>
        </form>
      </div>
      <div className="grid grid-cols-2 gap-8 md:grid-cols-5">{cols.map(([h, links]) => <nav key={h} aria-label={h}><p className="mb-3 font-serif text-xl text-white">{h}</p><ul className="space-y-2">{links.map(([l, href]) => <li key={l}>{href ? <a href={href} className="hover:text-[#2bb3a8]">{l}</a> : <button className="cursor-pointer text-left hover:text-[#2bb3a8]" onClick={() => setNote(`${l} is not available in this prototype.`)}>{l}</button>}</li>)}</ul></nav>)}</div>
      <p role="status" className="mt-8 min-h-6">{note}</p>
      <p className="mt-4 border-t border-white/25 pt-6 text-sm">© 2026 {BRAND}. All rights reserved.</p>
    </div></div>
  </footer>);
}
