const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

const Insights = ({ cards }) => {
  return (
    <div className="grid gap-[18px] md:grid-cols-3">
      {cards.map((card) => (
        <article
          key={card.title}
          className="grid gap-2 rounded-[22px] border p-4"
          style={{ background: "var(--panel-strong)", borderColor: "var(--border)" }}
        >
          <p className="m-0 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
            {card.title}
          </p>
          <h3 className="m-0 text-[1.45rem]" style={{ color: "var(--text)" }}>
            {card.isCurrency ? formatCurrency(card.value) : card.value}
          </h3>
          <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>
            {card.copy}
          </p>
        </article>
      ))}
    </div>
  );
};

export default Insights;
