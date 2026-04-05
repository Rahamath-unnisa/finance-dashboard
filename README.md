# 💰 Finance Dashboard

A clean and interactive finance dashboard built using React to help users track, analyze, and understand their financial activity.

---

## 🚀 Features

* 📊 Dashboard summary (Balance, Income, Expenses)
* 📋 Transaction management system
* 🔍 Search and filter transactions
* 👤 Role-based UI (Admin / Viewer)
* 📈 Line chart for spending trends
* 🥧 Pie chart for category breakdown
* 💡 Insights section (top category, monthly comparison)
* 💾 Local storage persistence (mock database)
* 📱 Fully responsive design

---

## 🛠 Tech Stack

* React.js
* Tailwind CSS
* Recharts
* LocalStorage (for persistence)

---

## 📦 Setup Instructions

```bash
npm install
npm run dev
```

---



## 📁 Project Structure

```
src/
 ├── components/
 │   ├── SummaryCard.jsx
 │   ├── TransactionTable.jsx
 │   ├── AddTransaction.jsx
 │   ├── Charts.jsx
 │   └── Insights.jsx
 ├── utils/
 │   └── localStorage.js
 └── App.jsx
```

---

## 💡 Approach

* Used **localStorage** to simulate a backend database
* Followed **component-based architecture** for scalability
* Implemented **state management using React hooks**
* Focused on **clean UI, usability, and responsiveness**
* Transformed raw transaction data into **meaningful insights and visualizations**

---

## ⚖️ Technical Decisions & Trade-offs

* Chose **React + Tailwind** for fast development and clean UI
* Used **Recharts** for simple and responsive data visualization
* Avoided complex state libraries to keep the app lightweight
* Trade-off: No backend or authentication, as focus was on frontend design and logic

---

## ⚠️ Limitations

* No backend integration
* Data stored only in browser (localStorage)
* No authentication or multi-user support

---

## 🔮 Future Improvements

* 🌙 Dark mode support
* 🔗 API integration
* 📤 Export transactions (CSV/JSON)
* 📊 Advanced analytics
* 🔐 Authentication system

---

## 🙌 Conclusion

This project demonstrates frontend development skills including UI design, state management, data handling, and building interactive dashboards.

---
