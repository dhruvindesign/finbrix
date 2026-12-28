import { Eye, Clock, Lightbulb } from "lucide-react";
import { Head } from "./shared";
const items = [
  [Eye, "Complete Financial Visibility", "See your income, expenses and cash flow together without switching between multiple tools."],
  [Clock, "Less Manual Work", "Spend less time organizing financial records and more time focusing on your business."],
  [Lightbulb, "Smarter Business Insights", "Understand financial trends and identify opportunities with clear, actionable reports."],
] as const;
export default function Benefits() {
  return (<section className="bg-white"><div className="wrap sec">
    <Head eyebrow="BUILT FOR BETTER FINANCIAL CONTROL" title="Everything your business needs to stay financially organized." text="Get a clearer picture of your business finances with tools that bring everyday financial activities into one organized workspace." />
    <div className="grid gap-8 md:grid-cols-3">{items.map(([I, t, d]) =>
      <div key={t} className="border-t-2 border-teal pt-6"><I className="mb-4 text-teal" /><h3 className="mb-2 text-2xl">{t}</h3><p>{d}</p></div>)}</div>
  </div></section>);
}
