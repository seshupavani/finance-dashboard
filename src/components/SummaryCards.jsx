export default function SummaryCards({ transactions }) {

  const income = transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0);
  const balance = income - expense;

  return (
    <div className="grid md:grid-cols-3 gap-6">

      <Card title="Balance" value={balance} color="from-green-400 to-green-600"/>
      <Card title="Income" value={income} color="from-blue-400 to-blue-600"/>
      <Card title="Expenses" value={expense} color="from-red-400 to-red-600"/>

    </div>
  );
}

const Card = ({ title, value, color }) => (
  <div
    className={`
      p-6 rounded-2xl bg-gradient-to-r ${color}
      shadow-lg 
      transform transition-all duration-300 ease-in-out
      hover:scale-105 hover:-translate-y-1 hover:shadow-2xl
      cursor-pointer
    `}
  >
    <p className="text-sm opacity-80">{title}</p>
    <h2 className="text-3xl font-bold">₹{value}</h2>
  </div>
);