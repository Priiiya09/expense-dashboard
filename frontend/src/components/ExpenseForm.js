import { useState } from "react";

const CATEGORIES = ["Food", "Transport", "Shopping", "Entertainment", "Health", "Utilities", "Other"];

export default function ExpenseForm({ onSubmit, onSuccess }) {
  const [form, setForm] = useState({ title: "", amount: "", category: "Food", date: "", note: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) { setError("Title and amount are required."); return; }
    setLoading(true);
    try {
      await onSubmit({ ...form, amount: parseFloat(form.amount) });
      setForm({ title: "", amount: "", category: "Food", date: "", note: "" });
      setError("");
      onSuccess();
    } catch (err) {
      setError("Failed to add expense. Try again.");
    }
    setLoading(false);
  };

  return (
    <div className="form-container">
      <h2>Add New Expense</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Lunch at cafe" />
        </div>
        <div className="form-group">
          <label>Amount (₹)</label>
          <input name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="0.00" min="0" step="0.01" />
        </div>
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Date</label>
          <input name="date" type="date" value={form.date} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Note (optional)</label>
          <textarea name="note" value={form.note} onChange={handleChange} rows={3} placeholder="Any additional notes..." />
        </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Adding..." : "Add Expense"}
        </button>
      </form>
    </div>
  );
}
