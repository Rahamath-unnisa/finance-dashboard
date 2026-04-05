import { useState } from "react";
import SummaryCard from "./components/SummaryCard";
import { useEffect } from "react";
import { getTransactions, saveTransactions } from "./utils/localStorage";
import TransactionTable from "./components/TransactionTable";
import AddTransaction from "./components/AddTransaction";
import Charts from "./components/Charts";
import Insights from "./components/Insights";

function App() {
  const [role, setRole] = useState("Viewer");
  const [transactions, setTransactions] = useState(() => {
    return getTransactions();
  });
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    setTransactions((prev) => [...prev, newTransaction]);
  };
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;


  return (
    <div className="min-h-screen bg-gray-100 p-6 max-w-6xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center p-6 bg-white shadow">
        <h1 className="text-2xl font-bold text-gray-800">Finance Dashboard</h1>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="Viewer">Viewer</option>
          <option value="Admin">Admin</option>
        </select>
      </div>

      <div className="p-6">

        <p className="text-gray-600 mb-4">
          Current Role: <span className="font-semibold">{role}</span>
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-white p-4 rounded-2xl shadow hover:shadow-lg transition duration-300">
          <SummaryCard title="Total Balance" amount={balance} />
          <SummaryCard title="Income" amount={income} />
          <SummaryCard title="Expenses" amount={expenses} />

        </div>
        <Charts transactions={transactions} />
        <Insights transactions={transactions} />
       {role === "Admin" && (
          <AddTransaction onAdd={addTransaction} />
        )}
        <TransactionTable transactions={transactions} />

      </div>
    </div>
  );
}

export default App;
