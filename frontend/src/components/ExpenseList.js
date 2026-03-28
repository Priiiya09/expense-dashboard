import { useState } from "react";
import axios from "axios";

const CATEGORIES = ["All", "Food", "Transport", "Shopping", "Entertainment", "Health", "Utilities", "Other"];

export default function ExpenseList({ expenses, onDelete }) {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? expenses : expenses.filter((e) => e.category === filter);

  return (
    <div className="expense-list">
      <div className="list-header">
        <h2>All Expenses</h2>
        <div className="filter-tabs">
          {CATEGORIES.map((c) => (
            <button key={c} className={filter === c ? "active" : ""} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? (
        <p className="empty">No expenses found.</p>
      ) : (
        <table className="expense-table">
          <thead>
            <tr><th>Title</th><th>Category</th><th>Amount</th><th>Date</th><th>Action</th></tr>
          </thead>
          <tbody>
            {filtered.map((e) => (
              <tr key={e._id}>
                <td>{e.title}</td>
                <td><span className="badge">{e.category}</span></td>
                <td className="amount">₹{e.amount.toFixed(2)}</td>
                <td>{new Date(e.date).toLocaleDateString()}</td>
                <td><button className="btn-delete" onClick={() => onDelete(e._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
