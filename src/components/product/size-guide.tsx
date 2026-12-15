/**
 * Indicative size charts (cm). Replace with the measurements of your own
 * suppliers/brands — these are generic EU references.
 */
type Table = { title: string; head: string[]; rows: string[][] };

const WOMEN: Table = {
  title: "Γυναικεία ρούχα",
  head: ["Μέγεθος", "EU", "Στήθος", "Μέση", "Γοφοί"],
  rows: [
    ["XS", "34", "80–84", "62–66", "88–92"],
    ["S", "36", "84–88", "66–70", "92–96"],
    ["M", "38", "88–92", "70–74", "96–100"],
    ["L", "40", "92–98", "74–80", "100–106"],
    ["XL", "42", "98–104", "80–86", "106–112"],
  ],
};
const WOMEN_JEANS: Table = {
  title: "Γυναικεία τζιν (μέση σε ίντσες)",
  head: ["Μέγεθος", "EU", "Μέση", "Γοφοί"],
  rows: [
    ["24", "32", "61", "86"],
    ["26", "34", "66", "91"],
    ["28", "36–38", "71", "96"],
    ["30", "40", "76", "101"],
    ["32", "42", "81", "106"],
  ],
};
const MEN: Table = {
  title: "Ανδρικά ρούχα",
  head: ["Μέγεθος", "EU", "Στήθος", "Μέση"],
  rows: [
    ["S", "46", "88–94", "76–82"],
    ["M", "48–50", "94–100", "82–88"],
    ["L", "52", "100–106", "88–94"],
    ["XL", "54", "106–112", "94–100"],
    ["XXL", "56", "112–118", "100–106"],
  ],
};
const MEN_SUITS: Table = {
  title: "Ανδρικά κοστούμια & σακάκια",
  head: ["EU", "Στήθος", "Μέση παντελονιού"],
  rows: [
    ["46", "92", "80"],
    ["48", "96", "84"],
    ["50", "100", "88"],
    ["52", "104", "92"],
    ["54", "108", "96"],
    ["56", "112", "100"],
  ],
};
const MEN_JEANS: Table = {
  title: "Ανδρικά τζιν (μέση σε ίντσες)",
  head: ["Μέγεθος", "Μέση (cm)"],
  rows: [["30", "76"], ["31", "79"], ["32", "81"], ["33", "84"], ["34", "86"], ["36", "91"]],
};
const SHOES: Table = {
  title: "Υποδήματα",
  head: ["EU", "UK", "Μήκος πέλματος (cm)"],
  rows: [["40", "6.5", "25,5"], ["41", "7.5", "26,0"], ["42", "8", "26,7"], ["43", "9", "27,5"], ["44", "9.5", "28,0"], ["45", "10.5", "28,7"]],
};

function pickTable(categoryId: string, sizes: string[]): Table | null {
  const first = sizes[0];
  if (categoryId === "accessories") return Number(first) >= 35 ? SHOES : null;
  if (categoryId === "women") return Number.isFinite(Number(first)) ? WOMEN_JEANS : WOMEN;
  if (categoryId === "men") {
    if (Number(first) >= 44) return MEN_SUITS;
    if (Number.isFinite(Number(first))) return MEN_JEANS;
    return MEN;
  }
  return null;
}

export function SizeGuide({ categoryId, sizes }: { categoryId: string; sizes: string[] }) {
  const table = pickTable(categoryId, sizes);
  return (
    <div className="space-y-6 p-5 text-[14px]">
      {table ? (
        <div>
          <h3 className="font-semibold">{table.title}</h3>
          <p className="mt-1 text-[13px] text-muted">Μετρήσεις σώματος σε εκατοστά (ενδεικτικές).</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-ink">
                  {table.head.map((h) => <th key={h} scope="col" className="py-2 pr-3 font-semibold">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((r) => (
                  <tr key={r[0]} className={sizes.includes(r[0]) ? "border-b border-sand" : "border-b border-sand text-muted"}>
                    {r.map((c, i) => (i === 0 ? <th key={i} scope="row" className="py-2.5 pr-3 font-medium">{c}</th> : <td key={i} className="py-2.5 pr-3 tabular-nums">{c}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <p>Το προϊόν διατίθεται σε ένα μέγεθος.</p>
      )}
      <div className="bg-ivory p-4 text-[13px] leading-relaxed text-charcoal">
        <p className="font-semibold text-ink">Πώς να μετρηθείτε</p>
        <ul className="mt-2 list-disc space-y-1 pl-4">
          <li><strong>Στήθος:</strong> στο πιο φαρδύ σημείο, με τη μεζούρα οριζόντια.</li>
          <li><strong>Μέση:</strong> στο πιο στενό σημείο, πάνω από τον αφαλό.</li>
          <li><strong>Γοφοί:</strong> στο πιο φαρδύ σημείο των γοφών.</li>
        </ul>
        <p className="mt-3">Αν βρίσκεστε ανάμεσα σε δύο μεγέθη, επιλέξτε το μεγαλύτερο για πιο άνετη εφαρμογή. Μπορείτε πάντα να το αλλάξετε δωρεάν στο κατάστημα.</p>
      </div>
    </div>
  );
}
