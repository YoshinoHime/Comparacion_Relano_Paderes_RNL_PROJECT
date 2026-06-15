import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";
import PositionService from "../../service/PositionService";
import type { DashboardStats } from "../../Interface/PositionInterface";
import Spinner from "../../components/Spinner/Spinner";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const coffeeColors = {
  primary: "#6F4E37",
  dark: "#4B2E2B",
  latte: "#A67B5B",
  cream: "#F8F5F0",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
};

const DashboardPage = () => {
  const [data, setData] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Dashboard | Cornelia Cafe";
    const fetchStats = async () => {
      try {
        const res = await PositionService.dashboardStats();
        setData(res.data);
      } catch {
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!data) {
    return <p className="text-coffee-muted">Unable to load dashboard data.</p>;
  }

  const { stats, recent_positions, activity_overview } = data;

  const statusChartData = {
    labels: ["Active", "Inactive"],
    datasets: [
      {
        data: [stats.active, stats.inactive],
        backgroundColor: [coffeeColors.success, coffeeColors.warning],
        borderWidth: 0,
      },
    ],
  };

  const deletedChartData = {
    labels: ["Active Positions", "Deleted Positions"],
    datasets: [
      {
        label: "Count",
        data: [stats.total - stats.deleted, stats.deleted],
        backgroundColor: [coffeeColors.primary, coffeeColors.danger],
        borderRadius: 6,
      },
    ],
  };

  const activityChartData = {
    labels: activity_overview.map((a) => a.date),
    datasets: [
      {
        label: "Positions Created",
        data: activity_overview.map((a) => a.count),
        backgroundColor: coffeeColors.latte,
        borderRadius: 6,
      },
    ],
  };

  const statCards = [
    { label: "Total Positions", value: stats.total, color: "bg-coffee-primary", icon: "☕" },
    { label: "Active Positions", value: stats.active, color: "bg-coffee-success", icon: "✅" },
    { label: "Inactive Positions", value: stats.inactive, color: "bg-coffee-warning", icon: "⏸️" },
    { label: "Deleted Positions", value: stats.deleted, color: "bg-coffee-danger", icon: "🗑️" },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-coffee-dark">Dashboard</h1>
        <p className="text-coffee-muted text-sm mt-1">
          Cornelia Cafe Position Management Overview
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((card) => (
          <div key={card.label} className="card flex items-center gap-4">
            <div className={`${card.color} w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl`}>
              {card.icon}
            </div>
            <div>
              <p className="text-coffee-muted text-sm">{card.label}</p>
              <p className="text-2xl font-bold text-coffee-dark">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="card">
          <h3 className="font-semibold text-coffee-dark mb-4">Active vs Inactive</h3>
          <div className="max-w-[220px] mx-auto">
            <Doughnut data={statusChartData} options={{ plugins: { legend: { position: "bottom" } } }} />
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold text-coffee-dark mb-4">Deleted Statistics</h3>
          <Bar
            data={deletedChartData}
            options={{
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
            }}
          />
        </div>
        <div className="card">
          <h3 className="font-semibold text-coffee-dark mb-4">Activity Overview (7 days)</h3>
          <Bar
            data={activityChartData}
            options={{
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-coffee-dark mb-4">Recent Positions</h3>
          {recent_positions.length === 0 ? (
            <p className="text-coffee-muted text-sm">No positions yet.</p>
          ) : (
            <ul className="space-y-3">
              {recent_positions.map((pos) => (
                <li key={pos.position_id} className="flex justify-between items-center py-2 border-b border-coffee-cream last:border-0">
                  <span className="font-medium text-coffee-text">{pos.position_name}</span>
                  <span className={pos.status === "Active" ? "status-active" : "status-inactive"}>
                    {pos.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card">
          <h3 className="font-semibold text-coffee-dark mb-4">Position Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-coffee-muted">Active Rate</span>
              <span className="font-semibold text-coffee-primary">
                {stats.total > 0 ? Math.round((stats.active / (stats.total - stats.deleted)) * 100) : 0}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-coffee-muted">Inactive Rate</span>
              <span className="font-semibold text-coffee-warning">
                {stats.total > 0 ? Math.round((stats.inactive / (stats.total - stats.deleted)) * 100) : 0}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-coffee-muted">In Trash</span>
              <span className="font-semibold text-coffee-danger">{stats.deleted}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
