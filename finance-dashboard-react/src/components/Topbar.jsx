const Topbar = ({ onAdd, onReset, canManage }) => {
  return (
    <section className="flex flex-col gap-4 px-1 py-2 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="m-0 mb-1 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
          Overview
        </p>
        <h2 className="m-0 max-w-[580px] text-[clamp(1.9rem,4vw,3.2rem)] leading-none" style={{ color: "var(--text)" }}>
          Clarity over clutter for everyday money decisions.
        </h2>
      </div>
      <div className="flex flex-wrap gap-3">
        {canManage && (
          <button
            type="button"
            onClick={onAdd}
            className="rounded-[14px] px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg, #0f766e, #159c90)" }}
          >
            Add Transaction
          </button>
        )}
        <button
          type="button"
          onClick={onReset}
          className="rounded-[14px] border px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
          style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }}
        >
          Reset Demo Data
        </button>
      </div>
    </section>
  );
};

export default Topbar;
