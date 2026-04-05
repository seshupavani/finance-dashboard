import { useState, useEffect } from "react";
import SummaryCards from "./SummaryCards";
import Charts from "./Charts";
import Transactions from "./Transactions";
import Insights from "./Insights";
import { fetchTransactions } from "../api/mockApi";

export default function Dashboard() {

  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState("viewer");
  const [dark, setDark] = useState(true);

  // Load from API + localStorage
  useEffect(() => {
    const saved = localStorage.getItem("transactions");

    if (saved) {
      setTransactions(JSON.parse(saved));
    } else {
      fetchTransactions().then(setTransactions);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className={dark ? "bg-gray-900 text-white p-6 rounded-xl" : "bg-white text-black p-6 rounded-xl"}>

      {/* Top Controls */}
      <div className="flex justify-between mb-6">

        {/* Dark Mode */}
        <button
          onClick={() => setDark(!dark)}
          className="bg-gray-700 px-3 py-1 rounded"
        >
          Toggle Mode
        </button>

        {/* Role */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="bg-gray-700 text-white p-2 rounded"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

      </div>

      <SummaryCards transactions={transactions} />

      <div className="mt-6">
        <h2 className="text-xl mb-2">📊 Analytics</h2>
        <Charts transactions={transactions} />
      </div>

      <div className="mt-6">
        <h2 className="text-xl mb-2">📋 Transactions</h2>
        <Transactions
          transactions={transactions}
          setTransactions={setTransactions}
          role={role}
        />
      </div>

      <div className="mt-6">
        <h2 className="text-xl mb-2">📈 Insights</h2>
        <Insights transactions={transactions} />
      </div>

    </div>
  );
}