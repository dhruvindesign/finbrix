export const BRAND = "Finbrix";
export function Head({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (<div className="mb-12 max-w-2xl">
    <p className="eyebrow">{eyebrow}</p>
    <h2 className="text-3xl md:text-5xl">{title}</h2>
    {text && <p className="mt-4 text-lg">{text}</p>}
  </div>);
}
export function Bars({ values }: { values: number[] }) {
  return (<div className="flex h-24 items-end gap-2" aria-hidden>{values.map((v, i) =>
    <div key={i} className="flex-1 rounded-t bg-teal" style={{ height: v + "%", opacity: i === values.length - 1 ? 1 : 0.25 }} />)}</div>);
}
export function Rows({ items }: { items: [string, string][] }) {
  return (<ul className="divide-y divide-line text-sm">{items.map(([a, b]) =>
    <li key={a} className="flex justify-between gap-3 py-2"><span>{a}</span><span className="text-ink tabular-nums">{b}</span></li>)}</ul>);
}
