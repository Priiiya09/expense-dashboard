import { useEffect, useState } from "react";
import axios from "axios";
import { SocketProvider, useSocket } from "./context/SocketContext";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Dashboard from "./components/Dashboard";
import "./App.css";

function AppContent() {
  const [expenses, setExpenses] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const socket = useSocket();

  const fetchExpenses = async () => {
    const res = await axios.get("/api/expenses");
    setExpenses(res.data);
  };

  const fetchAnalytics = async () => {
    const res = await axios.get("/api/expenses/analytics");
    setAnalytics(res.data);
  };

  useEffect(() => {
    fetchExpenses();
    fetchAnalytics();
  }, []);

  // Real-time updates via Socket.IO
  useEffect(() => {
    if (!socket) return;
    socket.on("expense:new", () => { fetchExpenses(); fetchAnalytics(); });
    socket.on("expense:updated", () => { fetchExpenses(); fetchAnalytics(); });
    socket.on("expense:deleted", () => { fetchExpenses(); fetchAnalytics(); });
    return () => {
      socket.off("expense:new");
      socket.off("expense:updated");
      socket.off("expense:deleted");
    };
  }, [socket]);

  const handleAdd = async (data) => {
    await axios.post("/api/expenses", data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/expenses/${id}`);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>💰 Expense Analytics Dashboard</h1>
        <nav>
          <button className={activeTab === "dashboard" ? "active" : ""} onClick={() => setActiveTab("dashboard")}>Dashboard</button>
          <button className={activeTab === "expenses" ? "active" : ""} onClick={() => setActiveTab("expenses")}>Expenses</button>
          <button className={activeTab === "add" ? "active" : ""} onClick={() => setActiveTab("add")}>+ Add</button>
        </nav>
      </header>
      <main className="main">
        {activeTab === "dashboard" && <Dashboard analytics={analytics} />}
        {activeTab === "expenses" && <ExpenseList expenses={expenses} onDelete={handleDelete} />}
        {activeTab === "add" && <ExpenseForm onSubmit={handleAdd} onSuccess={() => setActiveTab("expenses")} />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SocketProvider>
      <AppContent />
    </SocketProvider>
  );
}
