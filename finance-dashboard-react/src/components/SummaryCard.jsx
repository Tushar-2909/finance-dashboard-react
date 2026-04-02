const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

const SummaryCard = ({ accent, title, value, meta }) => {
  return (
    <article
      className="grid gap-2 rounded-[24px] border p-[18px] transition duration-200 hover:-translate-y-0.5"
      style={{
        background: "var(--panel)",
        borderColor: "var(--border)"
      }}
    >
      <p className="m-0 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
        {accent}
      </p>
      <strong className="font-['Space_Grotesk'] text-[2rem]" style={{ color: "var(--text)" }}>
        {typeof value === "number" ? formatCurrency(value) : value}
      </strong>
      <div className="flex justify-between gap-3 text-sm" style={{ color: "var(--muted)" }}>
        <span>{title}</span>
        <span>{meta}</span>
      </div>
    </article>
  );
};

export default SummaryCard;
