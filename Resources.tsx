import { Activity, Receipt, Compass } from "lucide-react";
import { Head } from "./shared";
const posts = [
  { I: Activity, c: "CASH FLOW", t: "A practical guide to understanding business cash flow", d: "Learn how to understand the money moving in and out of your business.", body: "List the money you expect in and out for the next eight weeks, by date. Any week that ends below zero tells you to chase an invoice or move a payment early.", bg: "bg-mint text-deep" },
  { I: Receipt, c: "EXPENSE MANAGEMENT", t: "Simple ways to organize your business expenses", d: "Explore practical ways to keep business spending clear and organized.", body: "Keep business and personal spending in separate accounts, use a short list of categories, and attach each receipt the week you get it.", bg: "bg-mint text-deep" },
  { I: Compass, c: "FINANCIAL PLANNING", t: "What every small business should know about financial planning", d: "Understand the basics of planning ahead and managing financial priorities.", body: "Start with fixed costs, set aside money for tax, then plan growth spending. Compare the plan with actual figures each month.", bg: "bg-mint text-deep" },
];
export default function Resources() {
  return (<section id="resources" className="bg-soft"><div className="wrap sec">
    <Head eyebrow="INSIGHTS AND RESOURCES" title="Practical knowledge for better financial decisions." text="Explore useful ideas and guidance to help you understand business finances and manage your money more effectively." />
    <div className="grid gap-5 md:grid-cols-3">{posts.map(({ I, c, t, d, body, bg }) =>
      <article key={t} className="lift overflow-hidden rounded-xl border border-line bg-white">
        <div className="flex h-44 items-center justify-center bg-mint text-deep"><I size={32} strokeWidth={1.25} /></div>
        <div className="p-6"><h3 className="mb-3 text-2xl">{t}</h3><p>{d}</p></div>
      </article>)}</div>
  </div></section>);
}
