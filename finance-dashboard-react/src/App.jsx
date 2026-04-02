import { useEffect, useMemo, useState } from "react";
import { categoryColors, categories, roles } from "./data/mockData";
import { useStore } from "./store/useStore";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

const formatCompactCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));

const formatMonth = (monthKey) => {
  const [year, month] = monthKey.split("-");
  return new Intl.DateTimeFormat("en-US", { month: "short" }).format(new Date(Number(year), Number(month) - 1, 1));
};

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

const emptyForm = {
  title: "",
  date: "2026-04-02",
  category: "Food",
  type: "expense",
  amount: "",
  note: ""
};

const App = () => {
  const transactions = useStore((state) => state.transactions);
  const role = useStore((state) => state.role);
  const filters = useStore((state) => state.filters);
  const ui = useStore((state) => state.ui);
  const draftTransaction = useStore((state) => state.draftTransaction);
  const setRole = useStore((state) => state.setRole);
  const setSearch = useStore((state) => state.setSearch);
  const setFilter = useStore((state) => state.setFilter);
  const toggleDarkMode = useStore((state) => state.toggleDarkMode);
  const openModal = useStore((state) => state.openModal);
  const closeModal = useStore((state) => state.closeModal);
  const saveTransaction = useStore((state) => state.saveTransaction);
  const deleteDraftTransaction = useStore((state) => state.deleteDraftTransaction);
  const resetDemoData = useStore((state) => state.resetDemoData);

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", ui.darkMode ? "dark" : "light");
  }, [ui.darkMode]);

  useEffect(() => {
    if (draftTransaction) {
      setForm({
        title: draftTransaction.title,
        date: draftTransaction.date,
        category: draftTransaction.category,
        type: draftTransaction.type,
        amount: String(draftTransaction.amount),
        note: draftTransaction.note || ""
      });
    } else {
      setForm(emptyForm);
    }
    setError("");
  }, [draftTransaction, ui.isModalOpen]);

  const expenseTransactions = useMemo(() => transactions.filter((item) => item.type === "expense"), [transactions]);

  const summary = useMemo(() => {
    const income = transactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
    const expenses = expenseTransactions.reduce((sum, item) => sum + item.amount, 0);
    const balance = income - expenses;
    const avgSpend = expenseTransactions.length ? expenses / expenseTransactions.length : 0;
    const savingsRate = income ? Math.round(((balance / income) * 100 + Number.EPSILON) * 10) / 10 : 0;
    return { income, expenses, balance, avgSpend, savingsRate };
  }, [transactions, expenseTransactions]);

  const monthlySeries = useMemo(() => {
    const seedMonths = ["2025-11", "2025-12", "2026-01", "2026-02", "2026-03", "2026-04"];
    const map = Object.fromEntries(seedMonths.map((month) => [month, { income: 0, expenses: 0 }]));

    transactions.forEach((item) => {
      const monthKey = item.date.slice(0, 7);
      if (!map[monthKey]) {
        map[monthKey] = { income: 0, expenses: 0 };
      }
      map[monthKey][item.type === "income" ? "income" : "expenses"] += item.amount;
    });

    return Object.entries(map)
      .sort(([left], [right]) => left.localeCompare(right))
      .slice(-6)
      .map(([month, totals]) => ({
        label: formatMonth(month),
        income: totals.income,
        expenses: totals.expenses,
        balance: totals.income - totals.expenses
      }));
  }, [transactions]);

  const spendingByCategory = useMemo(() => {
    const totals = expenseTransactions.reduce((accumulator, item) => {
      accumulator[item.category] = (accumulator[item.category] || 0) + item.amount;
      return accumulator;
    }, {});

    return Object.entries(totals)
      .map(([category, value]) => ({ category, value }))
      .sort((left, right) => right.value - left.value);
  }, [expenseTransactions]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((item) => {
        const matchesSearch =
          !filters.search ||
          item.title.toLowerCase().includes(filters.search) ||
          item.category.toLowerCase().includes(filters.search) ||
          item.note.toLowerCase().includes(filters.search);
        const matchesType = filters.type === "all" || item.type === filters.type;
        const matchesCategory = filters.category === "all" || item.category === filters.category;
        return matchesSearch && matchesType && matchesCategory;
      })
      .sort((left, right) => {
        switch (filters.sortBy) {
          case "date-asc":
            return new Date(left.date) - new Date(right.date);
          case "amount-desc":
            return right.amount - left.amount;
          case "amount-asc":
            return left.amount - right.amount;
          case "date-desc":
          default:
            return new Date(right.date) - new Date(left.date);
        }
      });
  }, [transactions, filters]);

  const topCategory = spendingByCategory[0];
  const latestMonth = monthlySeries.at(-1);
  const previousMonth = monthlySeries.at(-2);
  const monthDelta = latestMonth && previousMonth ? latestMonth.expenses - previousMonth.expenses : 0;
  const canManage = role === "admin";

  const summaryCards = [
    { label: "Total Balance", value: formatCurrency(summary.balance), meta: summary.balance >= 0 ? "Healthy runway" : "Review spending", accent: "Balance" },
    { label: "Income", value: formatCurrency(summary.income), meta: `${transactions.filter((item) => item.type === "income").length} inflows`, accent: "Incoming" },
    { label: "Expenses", value: formatCurrency(summary.expenses), meta: `${expenseTransactions.length} outflows`, accent: "Outgoing" },
    { label: "Savings Rate", value: `${summary.savingsRate}%`, meta: `Avg spend ${formatCurrency(summary.avgSpend)}`, accent: "Efficiency" }
  ];

  const insights = [
    {
      title: "Highest spending category",
      value: topCategory ? topCategory.category : "No data",
      copy: topCategory ? `${formatCurrency(topCategory.value)} spent here.` : "Add an expense to unlock this insight."
    },
    {
      title: "Monthly comparison",
      value: previousMonth ? `${monthDelta >= 0 ? "+" : ""}${formatCurrency(monthDelta)}` : "No data",
      copy: previousMonth ? `${latestMonth.label} vs ${previousMonth.label} expense difference.` : "At least two months are needed for comparison."
    },
    {
      title: "Cash efficiency",
      value: summary.income ? `${Math.round(((summary.income - summary.expenses) / summary.income) * 100)}%` : "0%",
      copy: "Share of income left after tracked expenses."
    }
  ];

  const quickTips = [
    topCategory ? `${topCategory.category} leads spending right now.` : "Track expenses to identify the biggest category.",
    previousMonth ? `${monthDelta >= 0 ? "Spending rose" : "Spending fell"} by ${formatCurrency(Math.abs(monthDelta))} month over month.` : "Monthly comparison will appear once enough data is available.",
    `Current role: ${roles[role].label}.`
  ];

  const points = useMemo(() => {
    const values = monthlySeries.map((item) => item.balance);
    const max = Math.max(...values, 0);
    const min = Math.min(...values, 0);
    const range = max - min || 1;
    const width = 640;
    const height = 320;
    const padding = 36;
    const stepX = (width - padding * 2) / Math.max(monthlySeries.length - 1, 1);

    return monthlySeries.map((item, index) => {
      const x = padding + stepX * index;
      const y = height - padding - ((item.balance - min) / range) * (height - padding * 2);
      return { ...item, x, y, width, height, padding };
    });
  }, [monthlySeries]);

  const linePath = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const fillPath = points.length ? `${linePath} L ${points.at(-1).x} ${points.at(-1).height - points.at(-1).padding} L ${points[0].x} ${points[0].height - points[0].padding} Z` : "";

  const totalSpent = spendingByCategory.reduce((sum, item) => sum + item.value, 0);
  const circumference = 2 * Math.PI * 50;
  let offset = 0;

  const handleOpenTransaction = (transaction) => {
    if (!canManage) {
      window.alert("Viewer mode is read-only. Switch to Admin to edit this item.");
      return;
    }
    openModal(transaction);
  };

  const handleCloseModal = () => {
    setError("");
    closeModal();
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.date || !form.category || !form.type || Number(form.amount) <= 0) {
      setError("Please fill all fields with valid values.");
      return;
    }

    saveTransaction({
      title: form.title.trim(),
      date: form.date,
      category: form.category,
      type: form.type,
      amount: Number(form.amount),
      note: form.note.trim()
    });
  };

  return (
    <>
      <div className={`app-shell ${ui.isModalOpen ? "modal-open" : ""}`}> 
        <aside className="sidebar">
          <div className="brand-block">
            <div className="brand-mark">P</div>
            <div>
              <p className="eyebrow">Finance Dashboard</p>
              <h1>Pulse Board</h1>
            </div>
          </div>

          <div className="sidebar-card focus-card">
            <p className="eyebrow">This month</p>
            <h2>{formatCurrency(summary.balance)}</h2>
            <p>{summary.balance >= 0 ? `You kept ${formatCurrency(summary.balance)} after expenses across the sample period.` : "Expenses are currently above income in the sample data."}</p>
          </div>

          <div className="sidebar-card role-card">
            <div className="field-row">
              <label htmlFor="roleSelect">Role</label>
              <select id="roleSelect" value={role} onChange={(event) => setRole(event.target.value)}>
                {Object.entries(roles).map(([value, item]) => (
                  <option key={value} value={value}>{item.label}</option>
                ))}
              </select>
            </div>
            <div className="field-row">
              <label htmlFor="themeToggle">Theme</label>
              <button id="themeToggle" className="ghost-button" type="button" onClick={toggleDarkMode}>Toggle</button>
            </div>
            <p className="helper-text">{roles[role].description}</p>
          </div>

          <div className="sidebar-card">
            <p className="eyebrow">Quick notes</p>
            <ul className="notes-list">
              {quickTips.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </aside>

        <main className="main-content">
          <section className="hero">
            <div>
              <p className="eyebrow">Overview</p>
              <h2>Clarity over clutter for everyday money decisions.</h2>
            </div>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={() => openModal()} disabled={!canManage}>Add Transaction</button>
              <button className="ghost-button" type="button" onClick={resetDemoData}>Reset Demo Data</button>
            </div>
          </section>

          <section className="summary-grid">
            {summaryCards.map((card) => (
              <article key={card.label} className="summary-card">
                <p className="eyebrow">{card.accent}</p>
                <strong>{card.value}</strong>
                <div className="summary-meta">
                  <span>{card.label}</span>
                  <span>{card.meta}</span>
                </div>
              </article>
            ))}
          </section>

          <section className="visual-grid">
            <article className="panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Balance trend</p>
                  <h3>Six month cash movement</h3>
                </div>
                <span className="chip">Time based</span>
              </div>
              <div className="chart-area">
                <svg className="trend-svg" viewBox="0 0 640 320" role="img" aria-label="Balance trend chart">
                  <path className="trend-fill" d={fillPath} />
                  <path className="trend-line" d={linePath} />
                  {points.map((point) => (
                    <g key={point.label}>
                      <circle className="point-dot" cx={point.x} cy={point.y} r="6" />
                      <text className="axis-label" x={point.x} y={308} textAnchor="middle">{point.label}</text>
                    </g>
                  ))}
                </svg>
              </div>
            </article>

            <article className="panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Spending mix</p>
                  <h3>Where the money goes</h3>
                </div>
                <span className="chip">Category</span>
              </div>
              <div className="category-chart">
                {spendingByCategory.length ? (
                  <>
                    <svg className="ring-chart" viewBox="0 0 120 120" aria-label="Spending breakdown">
                      <circle className="ring-base" cx="60" cy="60" r="50" />
                      {spendingByCategory.map((item) => {
                        const length = (item.value / totalSpent) * circumference;
                        const node = (
                          <circle
                            key={item.category}
                            className="ring-segment"
                            cx="60"
                            cy="60"
                            r="50"
                            stroke={categoryColors[item.category] || "#0f766e"}
                            strokeDasharray={`${length} ${circumference - length}`}
                            strokeDashoffset={-offset}
                          />
                        );
                        offset += length;
                        return node;
                      })}
                      <text x="60" y="55" textAnchor="middle" className="axis-label">Spent</text>
                      <text x="60" y="72" textAnchor="middle" className="axis-label">{formatCompactCurrency(totalSpent)}</text>
                    </svg>
                    <div className="legend-list">
                      {spendingByCategory.map((item) => (
                        <div key={item.category} className="legend-row">
                          <div className="legend-row">
                            <span className="legend-swatch" style={{ background: categoryColors[item.category] || "#0f766e" }} />
                            <strong>{item.category}</strong>
                          </div>
                          <span>{formatCurrency(item.value)}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="empty-state">
                    <h4>No expense data</h4>
                    <p>Add expense transactions to see the category mix.</p>
                  </div>
                )}
              </div>
            </article>
          </section>

          <section className="visual-grid lower-grid">
            <article className="panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Insights</p>
                  <h3>Useful observations</h3>
                </div>
              </div>
              <div className="insights-grid">
                {insights.map((insight) => (
                  <article key={insight.title} className="insight-card">
                    <p className="eyebrow">{insight.title}</p>
                    <h3>{insight.value}</h3>
                    <p className="mini-text">{insight.copy}</p>
                  </article>
                ))}
              </div>
            </article>

            <article className="panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Role behavior</p>
                  <h3>Frontend RBAC demo</h3>
                </div>
              </div>
              <div className="capability-list">
                <article className="capability-card">
                  <p className="eyebrow">{role === "viewer" ? "Active role" : "Available"}</p>
                  <h4>Viewer</h4>
                  <p className="mini-text">Can browse charts, metrics, transaction records, and insights.</p>
                </article>
                <article className="capability-card">
                  <p className="eyebrow">{role === "admin" ? "Active role" : "Available"}</p>
                  <h4>Admin</h4>
                  <p className="mini-text">Unlocks add, edit, and delete actions in the transaction manager.</p>
                </article>
              </div>
            </article>
          </section>

          <section className="panel transactions-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Transactions</p>
                <h3>Explore activity</h3>
              </div>
              <span className="chip">{filteredTransactions.length} records</span>
            </div>

            <div className="filters-grid">
              <label className="field">
                <span>Search</span>
                <input value={filters.search} onChange={(event) => setSearch(event.target.value.trim().toLowerCase())} type="search" placeholder="Search category or note" />
              </label>
              <label className="field">
                <span>Type</span>
                <select value={filters.type} onChange={(event) => setFilter("type", event.target.value)}>
                  <option value="all">All types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </label>
              <label className="field">
                <span>Category</span>
                <select value={filters.category} onChange={(event) => setFilter("category", event.target.value)}>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category === "all" ? "All categories" : category}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Sort by</span>
                <select value={filters.sortBy} onChange={(event) => setFilter("sortBy", event.target.value)}>
                  <option value="date-desc">Newest first</option>
                  <option value="date-asc">Oldest first</option>
                  <option value="amount-desc">Highest amount</option>
                  <option value="amount-asc">Lowest amount</option>
                </select>
              </label>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((item) => (
                    <tr key={item.id}>
                      <td data-label="Date">{formatDate(item.date)}</td>
                      <td data-label="Title">
                        <strong>{item.title}</strong>
                        <div className="mini-text">{item.note || "No note"}</div>
                      </td>
                      <td data-label="Category">{item.category}</td>
                      <td data-label="Type">
                        <span className={`type-pill type-${item.type}`}>{capitalize(item.type)}</span>
                      </td>
                      <td data-label="Amount" className={`amount-${item.type}`}>
                        {item.type === "income" ? "+" : "-"}{formatCurrency(item.amount)}
                      </td>
                      <td data-label="Actions">
                        <div className="table-actions">
                          <button className="ghost-button" type="button" onClick={() => handleOpenTransaction(item)}>
                            {canManage ? "Edit" : "View"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className={`empty-state ${filteredTransactions.length ? "hidden" : ""}`}>
                <h4>No matching transactions</h4>
                <p>Try changing the filters or reset the demo data.</p>
              </div>
            </div>
          </section>
        </main>
      </div>

      {ui.isModalOpen && (
        <dialog className="dialog" open onClick={(event) => {
          if (event.target === event.currentTarget) {
            handleCloseModal();
          }
        }}>
          <form className="dialog-card" onSubmit={handleSave}>
            <div className="dialog-header">
              <div>
                <p className="eyebrow">Transaction</p>
                <h3>{draftTransaction ? "Edit transaction" : "Add transaction"}</h3>
              </div>
              <button className="icon-button" type="button" aria-label="Close dialog" onClick={handleCloseModal}>x</button>
            </div>

            <div className="dialog-grid">
              <label className="field">
                <span>Title</span>
                <input value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} type="text" required />
              </label>
              <label className="field">
                <span>Date</span>
                <input value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} type="date" required />
              </label>
              <label className="field">
                <span>Category</span>
                <select value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} required>
                  {categories.filter((category) => category !== "all").map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Type</span>
                <select value={form.type} onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))} required>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </label>
              <label className="field">
                <span>Amount</span>
                <input value={form.amount} onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} type="number" min="0" step="0.01" required />
              </label>
              <label className="field field-wide">
                <span>Note</span>
                <input value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} type="text" placeholder="Optional quick context" />
              </label>
            </div>

            {error ? <p className="helper-text" style={{ color: "var(--expense)", marginTop: 12 }}>{error}</p> : null}

            <div className="dialog-actions">
              {draftTransaction ? <button className="ghost-button danger-button" type="button" onClick={deleteDraftTransaction}>Delete</button> : null}
              <button className="ghost-button" type="button" onClick={handleCloseModal}>Cancel</button>
              <button className="primary-button" type="submit">Save</button>
            </div>
          </form>
        </dialog>
      )}
    </>
  );
};

export default App;


