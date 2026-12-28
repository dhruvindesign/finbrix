import { Check } from "lucide-react";
import { Head, BRAND } from "./shared";
const items = [["Unified financial overview", "Key figures sit together on one screen."], ["Organized expense management", "Categories keep spending easy to review."], ["Clear cash flow visibility", "See what came in and what went out."], ["Helpful financial insights", "Spot changes worth a closer look."], ["Simplified reporting", "Prepare summaries without rebuilding spreadsheets."], ["Intuitive user experience", "Plain labels and a calm layout."], ["Flexible financial organization", "Group records to match how you work."], ["Secure account-management practices", "Designed around careful handling of account access."]];
export default function Why() {
  return (<section id="why" className="bg-white"><div className="wrap sec grid gap-8 lg:grid-cols-2">
    <div className="self-start lg:sticky lg:top-24"><Head eyebrow={"WHY " + BRAND.toUpperCase()} title="More clarity for your finances. More confidence for your business." text={`Managing business finances should feel straightforward. ${BRAND} brings essential financial information and useful tools together in one accessible experience.`} /></div>
    <ul>{items.map(([t, d]) => <li key={t} className="flex gap-4 border-b border-line py-5"><Check className="mt-1 shrink-0 text-teal" /><div><h3 className="text-xl">{t}</h3><p>{d}</p></div></li>)}</ul>
  </div></section>);
}
