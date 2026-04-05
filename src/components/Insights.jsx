export default function Insights({ transactions }) {

  const expenses = transactions.filter(t => t.type === "expense");
  const total = expenses.reduce((a,b)=>a+b.amount,0);

  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const highest = Object.entries(categoryTotals).sort((a,b)=>b[1]-a[1])[0];

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 space-y-3">

      {highest && (
        <p className="text-lg">
          💡 You spend most on <span className="text-green-400 font-bold">{highest[0]}</span>
        </p>
      )}

      <p className="text-gray-400">Total Expenses: ₹{total}</p>

      <p className="text-gray-400">
        Spending Share: {((highest?.[1] / total) * 100).toFixed(1)}%
      </p>

      <p className="text-gray-400">
        Your spending is {total > 1500 ? "high this period" : "under control"}
      </p>

    </div>
  );
}