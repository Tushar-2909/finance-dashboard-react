import { useEffect, useMemo, useState } from "react";
import { categories } from "../data/mockData";
import { useStore } from "../store/useStore";

const initialState = {
  title: "",
  date: "2026-04-02",
  category: "Food",
  type: "expense",
  amount: "",
  note: ""
};

const TransactionModal = () => {
  const isModalOpen = useStore((state) => state.ui.isModalOpen);
  const draftTransaction = useStore((state) => state.draftTransaction);
  const saveTransaction = useStore((state) => state.saveTransaction);
  const deleteDraftTransaction = useStore((state) => state.deleteDraftTransaction);
  const closeModal = useStore((state) => state.closeModal);
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");

  const categoryOptions = useMemo(() => categories.filter((category) => category !== "all"), []);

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
      setForm(initialState);
    }
    setError("");
  }, [draftTransaction, isModalOpen]);

  if (!isModalOpen) {
    return null;
  }

  const handleClose = () => {
    setForm(initialState);
    setError("");
    closeModal();
  };

  const handleSubmit = (event) => {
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
    <div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(20,16,13,0.5)] p-4" style={{ backdropFilter: "blur(10px)" }} onClick={handleClose}>
      <div className="w-full max-w-[680px] rounded-[28px] border p-[22px]" style={{ background: "var(--panel)", borderColor: "var(--border)", boxShadow: "var(--shadow)", backdropFilter: "blur(18px)" }} onClick={(event) => event.stopPropagation()}>
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="m-0 mb-1 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>Transaction</p>
            <h3 className="m-0 text-[1.35rem]" style={{ color: "var(--text)" }}>{draftTransaction ? "Edit transaction" : "Add transaction"}</h3>
          </div>
          <button type="button" onClick={handleClose} className="grid h-[42px] w-[42px] place-items-center rounded-[12px] border text-xl" style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }}>x</button>
        </div>

        <form onSubmit={handleSubmit} className="mt-[18px]">
          <div className="grid gap-[14px] md:grid-cols-2 xl:grid-cols-4">
            <label className="grid gap-2 md:col-span-2 xl:col-span-2">
              <span className="text-sm" style={{ color: "var(--muted)" }}>Title</span>
              <input value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }} />
            </label>
            <label className="grid gap-2 md:col-span-2 xl:col-span-2">
              <span className="text-sm" style={{ color: "var(--muted)" }}>Date</span>
              <input type="date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }} />
            </label>
            <label className="grid gap-2 md:col-span-2 xl:col-span-2">
              <span className="text-sm" style={{ color: "var(--muted)" }}>Category</span>
              <select value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }}>
                {categoryOptions.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
            <label className="grid gap-2 md:col-span-2 xl:col-span-2">
              <span className="text-sm" style={{ color: "var(--muted)" }}>Type</span>
              <select value={form.type} onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))} className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </label>
            <label className="grid gap-2 md:col-span-2 xl:col-span-2">
              <span className="text-sm" style={{ color: "var(--muted)" }}>Amount</span>
              <input type="number" min="0" step="0.01" value={form.amount} onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }} />
            </label>
            <label className="grid gap-2 md:col-span-2 xl:col-span-4">
              <span className="text-sm" style={{ color: "var(--muted)" }}>Note</span>
              <input value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} placeholder="Optional quick context" className="w-full rounded-[14px] border px-3.5 py-3 outline-none" style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }} />
            </label>
          </div>

          {error && <p className="mt-4 mb-0 rounded-[14px] border px-4 py-3 text-sm" style={{ background: "rgba(180,35,24,0.08)", borderColor: "rgba(180,35,24,0.18)", color: "var(--expense)" }}>{error}</p>}

          <div className="mt-[18px] flex flex-wrap justify-end gap-3">
            {draftTransaction && (
              <button type="button" onClick={deleteDraftTransaction} className="rounded-[14px] border px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5" style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--expense)" }}>
                Delete
              </button>
            )}
            <button type="button" onClick={handleClose} className="rounded-[14px] border px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5" style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }}>
              Cancel
            </button>
            <button type="submit" className="rounded-[14px] px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #0f766e, #159c90)" }}>
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
