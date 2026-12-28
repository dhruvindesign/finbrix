"use client";
import { Fragment, useState } from "react";
import { Check, Minus } from "lucide-react";
import { Head } from "./shared";
const plans = [
  { n: "Starter", m: 12, y: 10, f: ["Basic expense organization", "Financial overview", "Monthly reports", "Essential dashboard access", "Standard support"] },
  { n: "Growth", m: 29, y: 24, f: ["Everything in Starter", "Advanced expense tracking", "Cash flow monitoring", "Financial insights", "Detailed reports"] },
  { n: "Business", m: 59, y: 49, f: ["Everything in Growth", "Multiple account management", "Team collaboration", "Advanced financial reporting", "Priority support"] },
];
// number = index of the first plan that includes the feature
const groups: [string, [string, number][]][] = [
  ["Financial Overview", [["Financial overview", 0], ["Essential dashboard access", 0]]],
  ["Expense Management", [["Basic expense organization", 0], ["Advanced expense tracking", 1]]],
  ["Cash Flow", [["Cash flow monitoring", 1]]],
  ["Reporting", [["Monthly reports", 0], ["Detailed reports", 1], ["Advanced financial reporting", 2]]],
  ["Insights", [["Financial insights", 1]]],
  ["Team and Account Management", [["Multiple account management", 2], ["Team collaboration", 2]]],
  ["Support", [["Standard support", 0], ["Priority support", 2]]],
];
export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const pick = (n: string, main: boolean) => <a href="#start" className={"btn w-full " + (main ? "" : "alt")}>Choose {n}</a>;
  return (<section id="pricing" className="bg-white"><div className="wrap sec">
    <div className="flex flex-col items-center text-center"><Head eyebrow="STRAIGHTFORWARD PRICING" title="Choose the right plan for your business." text="Start with the essentials and add more advanced tools as your business grows." />
      <div className="mb-10 flex flex-wrap items-center justify-center gap-3 text-sm text-ink">
        <span>Billed Monthly</span>
        <button role="switch" aria-checked={yearly} aria-label="Billed annually" onClick={() => setYearly(!yearly)} className="grid h-11 w-12 cursor-pointer place-items-center">
          <span className={"flex h-6 w-11 rounded-full p-0.5 transition-colors " + (yearly ? "bg-teal" : "bg-muted")}><span className={"size-5 rounded-full bg-white transition-transform " + (yearly ? "translate-x-5" : "")} /></span>
        </button>
        <span>Billed Annually</span>
        <span className="rounded-full bg-mint px-3 py-1 text-deep">Save about 17%</span>
      </div></div>
    <div className="grid gap-5 lg:grid-cols-3">{plans.map((p, i) =>
      <article key={p.n} className={"card lift flex flex-col md:p-8 " + (i === 1 ? "!border-teal border-2 shadow-xl shadow-ink/10" : "")}>
        <div className="flex items-center justify-between"><h3 className="text-2xl">{p.n}</h3>{i === 1 && <span className="rounded-full bg-mint px-3 py-1 text-sm text-deep">Recommended</span>}</div>
        <p className="my-5"><span className="font-serif text-5xl text-ink">${yearly ? p.y : p.m}</span> / month{yearly && ", billed yearly"}</p>
        {pick(p.n, i === 1)}
        <ul className="mt-6 space-y-3">{p.f.map(f => <li key={f} className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-teal" />{f}</li>)}</ul>
      </article>)}</div>
    <h3 className="mt-16 mb-4 text-3xl">Compare plans</h3>
    <p className="mb-2 text-sm text-muted md:hidden">Scroll sideways to see all plans.</p>
    <div className="relative overflow-x-auto"><table className="w-full min-w-[34rem] text-center text-sm">
      <thead><tr><th className="sticky left-0 w-2/5 bg-white py-3 text-left font-normal">Feature</th>{plans.map(p => <th key={p.n} className="font-serif text-lg font-normal text-ink">{p.n}</th>)}</tr></thead>
      <tbody>{groups.map(([g, rows]) => <Fragment key={g}>
        <tr><th colSpan={4} className="border-b border-line pt-8 pb-2 text-left font-serif text-lg font-normal text-ink">{g}</th></tr>
        {rows.map(([f, from]) => <tr key={f} className="border-b border-line"><th scope="row" className="sticky left-0 bg-white py-3 pr-2 text-left font-normal">{f}</th>{plans.map((p, i) => <td key={p.n} className={i === 1 ? "bg-soft" : ""}>{i >= from ? <Check size={18} aria-label="Included" className="mx-auto text-teal" /> : <Minus size={16} aria-label="Not included" className="mx-auto text-muted" />}</td>)}</tr>)}
      </Fragment>)}</tbody></table></div>
  </div></section>);
}
