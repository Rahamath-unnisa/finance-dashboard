function Insights({ transactions }) {

  // Total transactions
  const totalTransactions = transactions.length;

  // Highest spending category
  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  let topCategory = "N/A";
  let maxAmount = 0;

  for (let category in categoryMap) {
    if (categoryMap[category] > maxAmount) {
      maxAmount = categoryMap[category];
      topCategory = category;
    }
  }

  // Monthly comparison
  const now = new Date();
  const currentMonth = now.getMonth();
  const lastMonth = currentMonth - 1;

  let currentTotal = 0;
  let lastTotal = 0;

  transactions.forEach((t) => {
    const tDate = new Date(t.date);
    const month = tDate.getMonth();

    if (month === currentMonth) {
      currentTotal += t.amount;
    } else if (month === lastMonth) {
      lastTotal += t.amount;
    }
  });

  return (
    <div className="bg-white p-4 rounded-2xl shadow mt-6">

      <h2 className="font-bold mb-4">Insights</h2>

      <div className="space-y-2">

        <p>
          🧾 Total Transactions: <strong>{totalTransactions}</strong>
        </p>

        <p>
          🥇 Top Spending Category:{" "}
          <strong>{topCategory}</strong> (₹{maxAmount})
        </p>

        <p>
          📅 This Month: ₹{currentTotal}
        </p>

        <p>
          📅 Last Month: ₹{lastTotal}
        </p>

      </div>

    </div>
  );
}

export default Insights;
