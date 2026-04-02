import { categoryColors } from "../data/mockData";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

const PieChartComp = ({ data }) => {
  return (
    <article className="rounded-[28px] border p-5" style={{ background: "var(--panel)", borderColor: "var(--border)", boxShadow: "var(--shadow)", backdropFilter: "blur(18px)" }}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="m-0 mb-1 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>Spending mix</p>
          <h3 className="m-0 text-[1.35rem]" style={{ color: "var(--text)" }}>Where the money goes</h3>
        </div>
        <span className="rounded-full border px-3 py-1.5 text-sm" style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--muted)" }}>Category</span>
      </div>

      {data.length === 0 ? (
        <div className="grid min-h-[300px] place-items-center text-center">
          <div>
            <h4 className="m-0 mb-2 text-xl" style={{ color: "var(--text)" }}>No expense data</h4>
            <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>Add expense transactions to see the category mix.</p>
          </div>
        </div>
      ) : (
        <div className="grid min-h-[300px] items-center gap-4 md:grid-cols-[170px_1fr]">
          <svg viewBox="0 0 120 120" className="h-[170px] w-[170px] justify-self-center">
            <circle cx="60" cy="60" r="50" fill="none" stroke="var(--surface)" strokeWidth="18" />
            {(() => {
              const total = data.reduce((sum, item) => sum + item.value, 0);
              const circumference = 2 * Math.PI * 50;
              let offset = 0;
              return data.map((item) => {
                const length = (item.value / total) * circumference;
                const node = (
                  <circle
                    key={item.name}
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke={categoryColors[item.name] || "#0f766e"}
                    strokeWidth="18"
                    strokeLinecap="round"
                    strokeDasharray={`${length} ${circumference - length}`}
                    strokeDashoffset={-offset}
                    transform="rotate(-90 60 60)"
                  />
                );
                offset += length;
                return node;
              });
            })()}
            <text x="60" y="55" textAnchor="middle" fill="var(--muted)" fontSize="12">Spent</text>
            <text x="60" y="72" textAnchor="middle" fill="var(--muted)" fontSize="12">{new Intl.NumberFormat("en-US", { style: "currency", currency: "INR", notation: "compact", maximumFractionDigits: 1 }).format(data.reduce((sum, item) => sum + item.value, 0))}</text>
          </svg>

          <div className="grid gap-3">
            {data.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: categoryColors[entry.name] || "#0f766e" }} />
                  <strong style={{ color: "var(--text)" }}>{entry.name}</strong>
                </div>
                <span style={{ color: "var(--muted)" }}>{formatCurrency(entry.value)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

export default PieChartComp;
