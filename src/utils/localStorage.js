const KEY = "transactions";

// Get transactions
export const getTransactions = () => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

// Save transactions
export const saveTransactions = (transactions) => {
  localStorage.setItem(KEY, JSON.stringify(transactions));
};
