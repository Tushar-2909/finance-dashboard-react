export const roles = {
  viewer: {
    label: "Viewer",
    description: "Can review the dashboard, trends, and insights."
  },
  admin: {
    label: "Admin",
    description: "Can add, edit, and delete transactions in the demo UI."
  }
};

export const categoryColors = {
  Salary: "#0f766e",
  Freelance: "#1d4ed8",
  Investments: "#7c3aed",
  Housing: "#ea580c",
  Food: "#f59e0b",
  Transport: "#14b8a6",
  Utilities: "#ef4444",
  Entertainment: "#ec4899",
  Health: "#84cc16",
  Shopping: "#8b5cf6"
};

export const mockTransactions = [
  { id: "t1", title: "Monthly Salary", amount: 4200, category: "Salary", type: "income", date: "2026-04-01", note: "Primary paycheck" },
  { id: "t2", title: "Freelance Landing Page", amount: 850, category: "Freelance", type: "income", date: "2026-03-21", note: "Side project payment" },
  { id: "t3", title: "Apartment Rent", amount: 1200, category: "Housing", type: "expense", date: "2026-04-02", note: "April rent" },
  { id: "t4", title: "Groceries", amount: 168, category: "Food", type: "expense", date: "2026-03-29", note: "Weekend grocery haul" },
  { id: "t5", title: "Mutual Fund SIP", amount: 300, category: "Investments", type: "income", date: "2026-03-15", note: "Investment return" },
  { id: "t6", title: "Metro Card Reload", amount: 45, category: "Transport", type: "expense", date: "2026-03-16", note: "Commute top up" },
  { id: "t7", title: "Electricity Bill", amount: 92, category: "Utilities", type: "expense", date: "2026-03-12", note: "Monthly utility bill" },
  { id: "t8", title: "Cinema Night", amount: 54, category: "Entertainment", type: "expense", date: "2026-03-11", note: "Friends outing" },
  { id: "t9", title: "Pharmacy", amount: 38, category: "Health", type: "expense", date: "2026-02-26", note: "Cold medicine" },
  { id: "t10", title: "Jacket Purchase", amount: 110, category: "Shopping", type: "expense", date: "2026-02-20", note: "Seasonal shopping" },
  { id: "t11", title: "Performance Bonus", amount: 650, category: "Salary", type: "income", date: "2026-02-12", note: "Quarterly bonus" },
  { id: "t12", title: "Cloud Kitchen Order", amount: 72, category: "Food", type: "expense", date: "2026-02-08", note: "Dinner order" }
];

export const categories = ["all", ...Object.keys(categoryColors)];
export const roleOptions = Object.keys(roles);
