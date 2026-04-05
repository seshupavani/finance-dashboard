export const fetchTransactions = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
        { id: 2, date: "2026-04-02", amount: 1200, category: "Food", type: "expense" },
      ]);
    }, 1000);
  });