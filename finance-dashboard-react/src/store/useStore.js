import { create } from "zustand";
import { mockTransactions } from "../data/mockData";

const STORAGE_KEY = "pulse-finance-react-dashboard";

const defaultFilters = {
  search: "",
  type: "all",
  category: "all",
  sortBy: "date-desc"
};

const defaultUi = {
  isModalOpen: false,
  darkMode: false
};

const loadState = () => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const persisted = loadState();

const saveState = (state) => {
  if (typeof window === "undefined") {
    return;
  }

  const snapshot = {
    transactions: state.transactions,
    role: state.role,
    filters: state.filters,
    ui: state.ui
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
};

export const useStore = create((set, get) => ({
  transactions: persisted?.transactions ?? mockTransactions,
  role: persisted?.role ?? "admin",
  filters: persisted?.filters ?? defaultFilters,
  ui: persisted?.ui ?? defaultUi,
  draftTransaction: null,

  setRole: (role) => {
    set({ role });
    saveState(get());
  },

  setSearch: (search) => {
    set((state) => ({ filters: { ...state.filters, search: search.trimStart() } }));
    saveState(get());
  },

  setFilter: (key, value) => {
    set((state) => ({ filters: { ...state.filters, [key]: value } }));
    saveState(get());
  },

  toggleDarkMode: () => {
    set((state) => ({ ui: { ...state.ui, darkMode: !state.ui.darkMode } }));
    saveState(get());
  },

  openModal: (transaction = null) => {
    set((state) => ({ draftTransaction: transaction, ui: { ...state.ui, isModalOpen: true } }));
  },

  closeModal: () => {
    set((state) => ({ draftTransaction: null, ui: { ...state.ui, isModalOpen: false } }));
  },

  saveTransaction: (transaction) => {
    set((state) => ({
      transactions: state.draftTransaction
        ? state.transactions.map((item) => (item.id === state.draftTransaction.id ? { ...state.draftTransaction, ...transaction } : item))
        : [{ ...transaction, id: `t${Date.now()}` }, ...state.transactions],
      draftTransaction: null,
      ui: { ...state.ui, isModalOpen: false }
    }));
    saveState(get());
  },

  deleteDraftTransaction: () => {
    const draftId = get().draftTransaction?.id;
    if (!draftId) {
      return;
    }

    set((state) => ({
      transactions: state.transactions.filter((item) => item.id !== draftId),
      draftTransaction: null,
      ui: { ...state.ui, isModalOpen: false }
    }));
    saveState(get());
  },

  resetDemoData: () => {
    set({
      transactions: mockTransactions,
      role: "admin",
      filters: defaultFilters,
      ui: defaultUi,
      draftTransaction: null
    });
    saveState(get());
  }
}));
