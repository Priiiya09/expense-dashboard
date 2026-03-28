import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const COLORS = ["#6366f1","#f59e0b","#10b981","#ef4444","#3b82f6","#8b5cf6","#ec4899"];

export default function Dashboard({ analytics }) {
  if (!analytics) return <div className="loading">Loading analytics...</div>;

  const { totalByCategory, totalByMonth, overall } = analytics;

  const doughnutData = {
    labels: totalByCategory.map((c) => c._id),
    datasets: [{ data: totalByCategory.map((c) => c.total), backgroundColor: COLORS, borderWidth: 2 }],
  };

  const barData = {
    labels: totalByMonth.map((m) => `${m._id.month}/${m._id.year}`),
    datasets: [{ label: "Monthly Spending (₹)", data: totalByMonth.map((m) => m.total), backgroundColor: "#6366f1", borderRadius: 6 }],
  };

  return (
    <div className="dashboard">
      <div className="stats-row">
        <div className="stat-card"><h3>Total Spent</h3><p className="stat-value">₹{overall?.total?.toFixed(2) || 0}</p></div>
        <div className="stat-card"><h3>Transactions</h3><p className="stat-value">{overall?.count || 0}</p></div>
        <div className="stat-card"><h3>Categories</h3><p className="stat-value">{totalByCategory.length}</p></div>
      </div>
      <div className="charts-row">
        <div className="chart-card">
          <h3>Spending by Category</h3>
          <Doughnut data={doughnutData} options={{ plugins: { legend: { position: "bottom" } } }} />
        </div>
        <div className="chart-card wide">
          <h3>Monthly Trend</h3>
          <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>
      </div>
      <div className="category-breakdown">
        <h3>Category Breakdown</h3>
        <table>
          <thead><tr><th>Category</th><th>Total (₹)</th><th>Transactions</th></tr></thead>
          <tbody>
            {totalByCategory.map((c, i) => (
              <tr key={c._id}>
                <td><span className="dot" style={{ background: COLORS[i % COLORS.length] }}></span>{c._id}</td>
                <td>₹{c.total.toFixed(2)}</td>
                <td>{c.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
