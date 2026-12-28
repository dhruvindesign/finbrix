import { Receipt, Activity, FileText, Sparkles } from "lucide-react";
import { Head, Bars, Rows } from "./shared";
const items = [
  { I: Receipt, t: "Smart Expense Tracking", d: "Organize business expenses into clear categories and understand where your money goes.", ui: <Rows items={[["Travel", "$640"], ["Supplies", "$410"], ["Marketing", "$980"]]} />, span: "lg:col-span-3" },
  { I: Activity, t: "Cash Flow Monitoring", d: "Monitor incoming and outgoing money to get a clearer view of your business cash flow.", ui: <Bars values={[60, 40, 75, 55, 85, 70]} />, span: "lg:col-span-2" },
  { I: FileText, t: "Financial Reports", d: "Turn financial activity into organized reports that help you understand business performance.", ui: <Rows items={[["Profit and loss", "December"], ["Cash summary", "Q4"]]} />, span: "lg:col-span-2" },
  { I: Sparkles, t: "AI-Powered Insights", d: "Explore financial patterns and receive helpful insights to support better business decisions.", ui: <p className="rounded-lg bg-mint p-4 text-ink">Sample insight: software costs rose 12% this month. Review unused subscriptions.</p>, span: "lg:col-span-3" },
];
export default function Features() {
  return (<section id="features" className="wrap sec">
    <Head eyebrow="POWERFUL FEATURES" title="Simple tools for more confident financial management." text="Everything you need to understand, organize and manage your business finances in one place." />
    <div className="grid gap-5 lg:grid-cols-5">{items.map(({ I, t, d, ui, span }) =>
      <article key={t} className={"card lift flex flex-col gap-4 " + span}><I className="text-teal" /><h3 className="text-2xl">{t}</h3><p>{d}</p><div className="mt-auto rounded-lg border border-line bg-soft p-4">{ui}</div></article>)}</div>
  </section>);
}
