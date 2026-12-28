"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Head, Bars, Rows } from "./shared";
const steps = [
  { t: "Connect Your Accounts", d: "Bring your supported financial accounts together in one organized workspace.", ui: <Rows items={[["Business checking", "Demo"], ["Savings", "Demo"], ["Business card", "Demo"]]} /> },
  { t: "Organize Your Transactions", d: "Categorize and review your financial activity with less manual effort.", ui: <Rows items={[["Cloud hosting", "Software"], ["Train fare", "Travel"], ["Printer paper", "Supplies"]]} /> },
  { t: "Monitor Your Cash Flow", d: "Understand your income, expenses and available cash through visual reports.", ui: <><p className="mb-1">Available cash</p><p className="mb-6 text-3xl text-ink">$38,120</p><Bars values={[50, 65, 48, 72, 80, 92]} /><Rows items={[["Money in", "$24,800"], ["Money out", "$15,350"]]} /></> },
  { t: "Make Informed Decisions", d: "Use financial insights to understand business performance and plan ahead.", ui: <Rows items={[["Projected income", "$26,000"], ["Planned costs", "$16,200"], ["Room to invest", "$9,800"]]} /> },
];
export default function HowItWorks() {
  const [a, setA] = useState(0);
  return (<section id="how" className="bg-white"><div className="wrap sec">
    <Head eyebrow="HOW IT WORKS" title="From financial activity to a clearer picture of your business." text="Follow your money from connected accounts to decisions you can act on." />
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-2">{steps.map((s, i) =>
        <button key={s.t} aria-pressed={a === i} onClick={() => setA(i)} className={"cursor-pointer border-l-4 p-4 text-left " + (a === i ? "border-teal bg-white" : "border-line")}>
          <span className="font-serif text-xl text-ink">0{i + 1} — {s.t}</span>{a === i && <span className="mt-1 block">{s.d}</span>}
        </button>)}</div>
      <motion.div key={a} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="card min-h-96 self-center shadow-xl shadow-ink/5 md:p-10" aria-live="polite">
        <h3 className="mb-4 text-2xl">{steps[a].t}</h3>{steps[a].ui}<p className="mt-4 text-sm">Illustrative preview</p>
      </motion.div>
    </div>
  </div></section>);
}
