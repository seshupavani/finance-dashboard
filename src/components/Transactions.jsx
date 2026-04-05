import { useState } from "react";

export default function Transactions({ transactions, setTransactions, role }) {

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense"
  });

  // Filter logic
  const filtered = transactions
    .filter(t => t.category.toLowerCase().includes(search.toLowerCase()))
    .filter(t => filterType === "all" || t.type === filterType);

  // Add
  const addTransaction = () => {
    if (!form.amount || !form.category) return;

    const newTx = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      ...form,
      amount: Number(form.amount),
    };

    setTransactions([...transactions, newTx]);
    setForm({ amount: "", category: "", type: "expense" });
  };

  // Delete
  const deleteTx = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // Export CSV
  const exportCSV = () => {
    const csv = [
      ["Date", "Amount", "Category", "Type"],
      ...transactions.map(t => [t.date, t.amount, t.category, t.type])
    ]
      .map(row => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">

      {/* Top Controls */}
      <div className="flex gap-3 mb-4">

        <input
          placeholder="Search..."
          className="bg-gray-700 text-white p-2 rounded"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="bg-gray-700 text-white p-2 rounded"
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button
          onClick={exportCSV}
          className="bg-green-500 px-3 rounded text-white"
        >
          Export CSV
        </button>

      </div>

      {/* Admin Form */}
      {role === "admin" && (
        <div className="flex gap-2 mb-4">
          <input
            placeholder="Amount"
            className="bg-gray-700 text-white p-2 rounded"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <input
            placeholder="Category"
            className="bg-gray-700 text-white p-2 rounded"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <select
            className="bg-gray-700 text-white p-2 rounded"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button
            onClick={addTransaction}
            className="bg-blue-500 px-4 rounded text-white"
          >
            Add
          </button>
        </div>
      )}

      {/* Table */}
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-400 border-b border-gray-600">
            <th className="py-2 text-left">Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.map((t, i) => (
            <tr
              key={t.id}
              className={`border-b border-gray-700 ${
                i % 2 === 0 ? "bg-gray-900" : "bg-gray-800"
              } hover:bg-gray-700 transition`}
            >
              <td className="py-2">{t.date}</td>
              <td className="font-semibold">₹{t.amount}</td>
              <td>{t.category}</td>
              <td className={t.type === "income" ? "text-green-400" : "text-red-400"}>
                {t.type}
              </td>

              {role === "admin" && (
                <td>
                  <button onClick={() => deleteTx(t.id)} className="text-red-400">
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {filtered.length === 0 && (
        <p className="text-gray-400 text-center mt-4">
          No transactions found
        </p>
      )}

    </div>
  );
}