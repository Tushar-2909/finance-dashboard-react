import { useStore } from "../store/useStore";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

const formatDate = (value) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value));

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

const TransactionTable = ({ transactions, canManage, onOpen }) => {
  const filters = useStore((state) => state.filters);
  const setSearch = useStore((state) => state.setSearch);
  const setFilter = useStore((state) => state.setFilter);

  return (
    <section className="grid gap-[18px] rounded-[28px] border p-5" style={{ background: "var(--panel)", borderColor: "var(--border)", boxShadow: "var(--shadow)", backdropFilter: "blur(18px)" }}>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="m-0 mb-1 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>Transactions</p>
          <h3 className="m-0 text-[1.35rem]" style={{ color: "var(--text)" }}>Explore activity</h3>
        </div>
        <span className="rounded-full border px-3 py-1.5 text-sm" style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--muted)" }}>{transactions.length} records</span>
      </div>

      <div className="grid gap-[14px] md:grid-cols-2 xl:grid-cols-4">
        <label className="grid gap-2">
          <span className="text-sm" style={{ color: "var(--muted)" }}>Search</span>
          <input value={filters.search} onChange={(event) => setSearch(event.target.value.toLowerCase())} placeholder="Search category or note" className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }} />
        </label>

        <label className="grid gap-2">
          <span className="text-sm" style={{ color: "var(--muted)" }}>Type</span>
          <select value={filters.type} onChange={(event) => setFilter("type", event.target.value)} className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }}>
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm" style={{ color: "var(--muted)" }}>Category</span>
          <select value={filters.category} onChange={(event) => setFilter("category", event.target.value)} className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }}>
            <option value="all">All categories</option>
            {Object.keys({ Salary: 1, Freelance: 1, Investments: 1, Housing: 1, Food: 1, Transport: 1, Utilities: 1, Entertainment: 1, Health: 1, Shopping: 1 }).map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm" style={{ color: "var(--muted)" }}>Sort by</span>
          <select value={filters.sortBy} onChange={(event) => setFilter("sortBy", event.target.value)} className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }}>
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="amount-desc">Highest amount</option>
            <option value="amount-asc">Lowest amount</option>
          </select>
        </label>
      </div>

      {transactions.length === 0 ? (
        <div className="rounded-[22px] border px-6 py-12 text-center" style={{ background: "var(--panel-strong)", borderColor: "var(--border)" }}>
          <h4 className="m-0 mb-2 text-xl" style={{ color: "var(--text)" }}>No matching transactions</h4>
          <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>Try changing the filters or reset the demo data.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[22px] border" style={{ background: "var(--panel-strong)", borderColor: "var(--border)" }}>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead>
                <tr>
                  {["Date", "Title", "Category", "Type", "Amount", "Actions"].map((label) => (
                    <th key={label} className="px-4 py-4 text-left text-sm font-semibold" style={{ color: "var(--muted)", borderBottom: "1px solid var(--border)" }}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="transition" style={{ borderBottom: "1px solid var(--border)" }}>
                    <td className="px-4 py-4 text-sm" style={{ color: "var(--text)" }}>{formatDate(transaction.date)}</td>
                    <td className="px-4 py-4 text-sm" style={{ color: "var(--text)" }}>
                      <strong className="block">{transaction.title}</strong>
                      <span style={{ color: "var(--muted)" }}>{transaction.note || "No note"}</span>
                    </td>
                    <td className="px-4 py-4 text-sm" style={{ color: "var(--text)" }}>{transaction.category}</td>
                    <td className="px-4 py-4 text-sm">
                      <span className="rounded-full border px-3 py-1.5 text-xs font-semibold" style={{ background: "var(--surface)", borderColor: "var(--border)", color: transaction.type === "income" ? "var(--income)" : "var(--expense)" }}>
                        {capitalize(transaction.type)}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm font-bold" style={{ color: transaction.type === "income" ? "var(--income)" : "var(--expense)" }}>
                      {transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount)}
                    </td>
                    <td className="px-4 py-4 text-sm">
                      <button type="button" onClick={() => onOpen(transaction)} className="rounded-[14px] border px-4 py-2.5 text-sm transition hover:-translate-y-0.5" style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }}>
                        {canManage ? "Edit" : "View"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

export default TransactionTable;
