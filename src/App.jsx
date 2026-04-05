import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-6">

      <h1 className="text-4xl font-bold mb-8 tracking-wide">
        💰 Finance Dashboard
      </h1>

      <Dashboard />
    </div>
  );
}