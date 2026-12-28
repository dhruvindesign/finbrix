import { Landmark, Calculator, CreditCard, FileText, Briefcase } from "lucide-react";
import { Head, BRAND, Rows } from "./shared";
const items = [[Landmark, "Banking", "Balances and transactions"], [Calculator, "Accounting", "Categories and records"], [CreditCard, "Payments", "Money received"], [FileText, "Invoicing", "Amounts due"], [Briefcase, "Business tools", "Project costs"]] as const;
export default function Integrations() {
  return (<section id="integrations" className="bg-soft"><div className="wrap sec">
    <Head eyebrow="INTEGRATIONS" title="Your financial tools, working together." text="Bring compatible banking, accounting, payment and invoicing tools into a more organized financial workflow." />
    <div className="grid items-center lg:grid-cols-[1fr_8rem_1.2fr]">
      <ul className="grid gap-3">{items.map(([I, t, d]) => <li key={t} className="card flex h-20 items-center gap-4 !py-3"><I className="shrink-0 text-teal" /><span><span className="block text-ink">{t}</span><span className="text-sm">{d}</span></span></li>)}</ul>
      <svg viewBox="0 0 100 448" preserveAspectRatio="none" className="hidden h-[448px] w-full lg:block" aria-hidden>{[40, 132, 224, 316, 408].map(y => <path key={y} className="flow" d={`M0 ${y}C60 ${y} 40 224 100 224`} fill="none" stroke="#008080" strokeOpacity=".5" />)}</svg>
      <p className="py-3 text-center text-2xl text-teal lg:hidden" aria-hidden>↓</p>
      <div className="card shadow-xl shadow-ink/5 md:p-8"><h3 className="mb-1 text-2xl">{BRAND} workspace</h3><p className="mb-4 text-sm">Information from each source, organized in one view.</p><Rows items={[["Cash available", "$38,120"], ["Awaiting payment", "$1,850"], ["Expenses to review", "3"], ["Monthly report", "Ready"]]} /></div>
    </div>
  </div></section>);
}
