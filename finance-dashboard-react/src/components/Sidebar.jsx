import { Menu, X } from "lucide-react";
import { roleOptions, roles } from "../data/mockData";

const Sidebar = ({
  role,
  setRole,
  toggleDarkMode,
  headlineBalance,
  headlineCopy,
  quickInsights,
  roleMessage,
  mobileOpen,
  setMobileOpen
}) => {
  const shell = (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="grid h-[54px] w-[54px] place-items-center rounded-[18px] bg-[linear-gradient(135deg,#0f766e,#f59e0b)] font-['Space_Grotesk'] text-[1.4rem] font-bold text-white">
          P
        </div>
        <div>
          <p className="m-0 mb-1 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>Finance Dashboard</p>
          <h1 className="m-0 text-[1.9rem] leading-none" style={{ color: "var(--text)" }}>Pulse Board</h1>
        </div>
      </div>

      <div className="rounded-[22px] border p-4" style={{ background: "var(--panel-strong)", borderColor: "var(--border)" }}>
        <p className="m-0 mb-2 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>This month</p>
        <h2 className="m-0 mb-2 text-[2rem]" style={{ color: "var(--text)" }}>{headlineBalance}</h2>
        <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>{headlineCopy}</p>
      </div>

      <div className="rounded-[22px] border p-4" style={{ background: "var(--panel-strong)", borderColor: "var(--border)" }}>
        <div className="grid gap-3">
          <div className="grid gap-2">
            <label className="text-sm" style={{ color: "var(--muted)" }}>Role</label>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="w-full rounded-[14px] border px-3.5 py-3 outline-none"
              style={{ background: "var(--panel-strong)", borderColor: "var(--border)", color: "var(--text)" }}
            >
              {roleOptions.map((option) => (
                <option key={option} value={option}>{roles[option].label}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-sm" style={{ color: "var(--muted)" }}>Theme</span>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="rounded-[14px] border px-4 py-2.5 text-sm transition hover:-translate-y-0.5"
              style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }}
            >
              Toggle
            </button>
          </div>
        </div>
        <p className="mt-3 mb-0 text-sm" style={{ color: "var(--muted)" }}>{roleMessage}</p>
      </div>

      <div className="rounded-[22px] border p-4" style={{ background: "var(--panel-strong)", borderColor: "var(--border)" }}>
        <p className="m-0 mb-3 text-[0.72rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>Quick notes</p>
        <ul className="m-0 pl-5 text-sm" style={{ color: "var(--muted)" }}>
          {quickInsights.map((item) => <li key={item} className="mb-2 last:mb-0">{item}</li>)}
        </ul>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 grid h-11 w-11 place-items-center rounded-2xl border lg:hidden"
        style={{ background: "var(--panel)", borderColor: "var(--border)", color: "var(--text)", boxShadow: "var(--shadow)" }}
      >
        <Menu size={18} />
      </button>

      <aside className="sticky top-6 hidden h-[calc(100vh-48px)] w-[300px] shrink-0 flex-col gap-4 rounded-[28px] border p-5 lg:flex" style={{ background: "var(--panel)", borderColor: "var(--border)", boxShadow: "var(--shadow)", backdropFilter: "blur(18px)" }}>
        {shell}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/30 p-4 lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="flex max-h-[calc(100vh-32px)] w-full max-w-[320px] flex-col gap-4 overflow-auto rounded-[28px] border p-5" style={{ background: "var(--panel)", borderColor: "var(--border)", boxShadow: "var(--shadow)", backdropFilter: "blur(18px)" }} onClick={(event) => event.stopPropagation()}>
            <div className="flex justify-end">
              <button type="button" onClick={() => setMobileOpen(false)} className="grid h-11 w-11 place-items-center rounded-xl border" style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--text)" }}>
                <X size={18} />
              </button>
            </div>
            {shell}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
