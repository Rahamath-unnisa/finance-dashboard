import { useState } from "react";

function TransactionTable({ transactions }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Filter logic
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ? true : t.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-white p-4 rounded-2xl shadow mt-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-4">
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search by category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3"
        />

        {/* Filter */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

      </div>

      {/* Table */}
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b bg-gray-100">
            <th className="p-2">Date</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Category</th>
            <th className="p-2">Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredTransactions.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-4">
                No transactions found
              </td>
            </tr>
          ) : (
            filteredTransactions.map((t) => (
              <tr key={t.id} className="border-b hover:bg-gray-50">
                <td className="p-2">{t.date}</td>
                <td className="p-2">₹{t.amount}</td>
                <td className="p-2">{t.category}</td>
                <td className="p-2 capitalize">{t.type}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}

export default TransactionTable;
