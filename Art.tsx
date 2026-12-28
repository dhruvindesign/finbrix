export default function Art() {
  const card = (x: number, y: number, a: string, b: string, d: string) => <g className="float" style={{ animationDelay: d }}><rect x={x} y={y} width="140" height="54" rx="12" fill="#14302e" stroke="#2b4a47" /><text x={x + 14} y={y + 22} fill="#b5c4c1" fontSize="12">{a}</text><text x={x + 14} y={y + 42} fill="#fff" fontSize="15">{b}</text></g>;
  return (<svg viewBox="0 0 480 320" className="w-full" role="img" aria-label="Illustration of a finance dashboard with connected transactions and a rising cash flow line">
    <rect x="70" y="60" width="340" height="200" rx="16" fill="#102422" stroke="#2b4a47" />
    <text x="94" y="95" fill="#b5c4c1" fontSize="13">Cash flow (demo)</text>
    {[120, 160, 200].map(y => <path key={y} d={`M94 ${y}H386`} stroke="#213c39" />)}
    <path className="draw" pathLength="1" d="M94 225L150 195L200 208L255 160L310 170L386 110" fill="none" stroke="#2bb3a8" strokeWidth="3" />
    <path className="flow" d="M80 40L140 100M400 280L340 220" stroke="#008080" fill="none" />
    {card(8, 16, "Invoice paid", "+$4,200", "0s")}{card(332, 252, "Studio rent", "−$3,200", "-3s")}{card(330, 30, "Net cash flow", "+$9,450", "-1.5s")}
  </svg>);
}
