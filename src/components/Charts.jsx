import {
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

const COLORS = ["#4CAF50", "#FF6384", "#36A2EB", "#FFCE56"];

export default function Charts({ transactions }) {

  const data = Object.values(
    transactions.reduce((acc, curr) => {
      if (curr.type === "expense") {
        acc[curr.category] = acc[curr.category] || { name: curr.category, value: 0 };
        acc[curr.category].value += curr.amount;
      }
      return acc;
    }, {})
  );

  return (
    <div className="grid md:grid-cols-2 gap-6 bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">

      {/* Pie */}
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} dataKey="value" outerRadius={100} label={({name})=>name}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: "#1f2937", border: "none" }}
            labelStyle={{ color: "#fff" }}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Line */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={transactions}>
          <XAxis dataKey="date" stroke="#ccc"/>
          <YAxis stroke="#ccc"/>
          <Tooltip
            contentStyle={{ backgroundColor: "#1f2937", border: "none" }}
            formatter={(value) => [`₹${value}`, "Amount"]}
          />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#4CAF50"
            strokeWidth={3}
            dot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}