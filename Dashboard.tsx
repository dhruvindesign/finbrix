import { motion } from "framer-motion";
import { BRAND, Rows } from "./shared";
const tx = [["Northwind invoice 041", "Income", "Dec 22", "+$4,200", "Paid"], ["Studio rent", "Rent", "Dec 20", "−$3,200", "Paid"], ["Design software", "Software", "Dec 18", "−$120", "Paid"], ["Acme invoice 040", "Income", "Dec 15", "+$1,850", "Pending"]];
export default function Dashboard() {
  return (<figure className="overflow-hidden rounded-2xl border border-line bg-white text-left text-sm shadow-2xl shadow-ink/10">
    <div className="flex items-center justify-between border-b border-line px-4 py-3" aria-hidden>
      <span className="font-serif text-lg text-ink">{BRAND}</span>
      <span className="hidden gap-6 md:flex"><b className="font-normal text-teal">Dashboard</b><span>Transactions</span><span>Reports</span><span>Settings</span></span>
      <span className="grid size-8 place-items-center rounded-full bg-mint text-deep">SC</span>
    </div>
    <div className="grid grid-cols-2 border-b border-line lg:grid-cols-4">{[["Total Revenue", "$24,800"], ["Total Expenses", "$15,350"], ["Net Cash Flow", "+$9,450"], ["Available Balance", "$38,120"]].map(([l, v]) =>
      <div key={l} className="border-r border-line p-4"><p className="text-muted">{l}</p><p className="text-xl text-ink tabular-nums md:text-2xl">{v}</p></div>)}</div>
    <div className="grid lg:grid-cols-3">
      <div className="p-4 lg:col-span-2">
        <p className="flex justify-between text-ink"><span>Revenue and expenses</span><span className="text-muted">Teal: revenue. Grey: expenses</span></p>
        <div className="mt-4 flex h-40 items-end gap-3 border-b border-line" aria-hidden>{[[52, 40], [61, 45], [55, 48], [74, 50], [70, 56], [92, 57]].map(([r, e], i) =>
          <div key={i} className="flex h-full flex-1 items-end justify-center gap-1">{[r, e].map((h, j) => <motion.i key={j} initial={{ height: 0 }} animate={{ height: h + "%" }} transition={{ delay: 0.4 + i * 0.06 }} className={"w-full max-w-4 rounded-t " + (j ? "bg-line" : "bg-teal")} />)}</div>)}</div>
        <div className="mt-1 flex text-center text-muted" aria-hidden>{["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => <span key={m} className="flex-1">{m}</span>)}</div>
      </div>
      <div className="border-t border-line p-4 lg:border-t-0 lg:border-l">
        <p className="text-ink">Cash flow trend</p>
        <svg viewBox="0 0 200 60" className="my-3 w-full" aria-hidden><motion.path d="M2 50L40 40L80 46L120 26L160 30L198 8" fill="none" stroke="#008080" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.5 }} /></svg>
        <p className="text-ink">Expenses by category</p>
        <Rows items={[["Payroll", "$7,600"], ["Rent", "$3,200"], ["Software", "$1,450"], ["Other", "$3,100"]]} />
      </div>
    </div>
    <div className="border-t border-line p-4"><p className="mb-2 text-ink">Recent transactions</p>
      <table className="w-full"><thead className="text-muted"><tr>{["Name", "Category", "Date", "Amount", "Status"].map((h, i) => <th key={h} className={"py-2 font-normal " + (i === 1 || i === 2 ? "hidden sm:table-cell" : "")}>{h}</th>)}</tr></thead>
        <tbody>{tx.map(r => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className={"py-3 pr-2 " + (i === 1 || i === 2 ? "hidden sm:table-cell" : i === 0 ? "text-ink" : "tabular-nums")}>{c}</td>)}</tr>)}</tbody></table></div>
    <figcaption className="border-t border-line bg-soft px-4 py-2 text-muted">Demo data for illustration only.</figcaption>
  </figure>);
}
