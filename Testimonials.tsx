"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Head } from "./shared";
const quotes = [["Having income and costs side by side would make my Friday review much shorter.", "Priya Sharma", "Freelance designer"], ["Clear categories are what I need before I hand records to my accountant.", "Daniel Reyes", "Studio owner"], ["A simple cash view would help me decide when to buy new equipment.", "Maya Chen", "Independent consultant"]];
export default function Testimonials() {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((i + n + quotes.length) % quotes.length);
  return (<section className="bg-soft"><div className="wrap sec">
    <div className="flex flex-wrap items-end justify-between gap-x-6">
      <Head eyebrow="TRUSTED FINANCIAL CLARITY" title="Designed to make everyday financial management easier." />
      <div className="mb-12 flex gap-2"><button className="btn alt" aria-label="Previous testimonial" onClick={() => go(-1)}><ArrowLeft size={18} /></button><button className="btn alt" aria-label="Next testimonial" onClick={() => go(1)}><ArrowRight size={18} /></button></div>
    </div>
    <div className="grid gap-5 md:grid-cols-2" aria-live="polite">{[0, 1].map(k => { const [q, name, role] = quotes[(i + k) % quotes.length]; return (
      <motion.figure key={name} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className={"card flex-col md:min-h-96 md:p-8 " + (k ? "hidden md:flex" : "flex")}>
        <blockquote className="font-serif text-2xl text-ink md:text-3xl">“{q}”</blockquote>
        <figcaption className="mt-auto flex items-end gap-4 pt-10"><span className="grid size-20 place-items-center rounded-full bg-mint font-serif text-2xl text-deep">{name.split(" ").map(w => w[0]).join("")}</span><span><span className="block text-ink">{name}</span>{role}<span className="block text-xs text-muted">Sample testimonial</span></span></figcaption>
      </motion.figure>); })}</div>
  </div></section>);
}
