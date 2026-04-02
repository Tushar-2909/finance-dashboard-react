import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

const LineChartComp = ({ data }) => {
  return (
    <article
      className="rounded-[28px] border p-5"
      style={{ background: "var(--panel)", borderColor: "var(--border)", boxShadow: "var(--shadow)", backdropFilter: "blur(18px)" }}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="m-0 mb-1 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
            Balance trend
          </p>
          <h3 className="m-0 text-[1.35rem]" style={{ color: "var(--text)" }}>
            Six month cash movement
          </h3>
        </div>
        <span className="rounded-full border px-3 py-1.5 text-sm" style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--muted)" }}>
          Time based
        </span>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="pulseArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.28} />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity={0.04} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(110,98,89,0.12)" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#6e6259", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `?${Math.round(value / 1000)}k`} tick={{ fill: "#6e6259", fontSize: 12 }} />
            <Tooltip
              formatter={(value) => [formatCurrency(value), "Balance"]}
              contentStyle={{ borderRadius: 18, border: "1px solid rgba(51,36,28,0.12)", background: "rgba(255,250,242,0.96)", color: "#1d1b1a" }}
            />
            <Area type="monotone" dataKey="balance" stroke="var(--accent)" fill="url(#pulseArea)" strokeWidth={4} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
};

export default LineChartComp;
