import { useEffect, useMemo, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import api from "../../api/client";
import { MetricCard } from "../../components/layout/MetricCard";
import { SkeletonCard } from "../../components/common/SkeletonCard";

ChartJS.register(ArcElement, Tooltip, Legend);

export function SuperAdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    let mounted = true;
    api
      .get("/analytics/dashboard")
      .then((response) => {
        if (mounted) setAnalytics(response.data.data);
      })
      .catch(() => {
        if (mounted) setAnalytics(null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const chartData = useMemo(() => {
    const breakdown = analytics?.appointmentBreakdown || [];
    return {
      labels: breakdown.map((entry) => entry._id.replaceAll("_", " ")),
      datasets: [
        {
          data: breakdown.map((entry) => entry.value),
          backgroundColor: [
            "rgba(11,79,108,0.9)",
            "rgba(76,181,174,0.9)",
            "rgba(255,107,107,0.9)",
            "rgba(148,163,184,0.9)"
          ],
          borderWidth: 0
        }
      ]
    };
  }, [analytics]);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  const metrics = analytics?.metrics || {
    patientCount: 0,
    doctorCount: 0,
    todayAppointments: 0,
    monthlyRevenue: 0
  };

  return (
    <section className="space-y-5">
      <header>
        <h2 className="text-2xl font-bold">Super Admin Intelligence Hub</h2>
        <p className="mt-1 text-sm text-muted">Cross-hospital visibility and performance insights</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Patients"
          value={metrics.patientCount}
          subtitle="Across active tenants"
          tone="brand"
        />
        <MetricCard
          title="Doctors"
          value={metrics.doctorCount}
          subtitle="Clinical workforce online"
          tone="success"
        />
        <MetricCard
          title="Appointments Today"
          value={metrics.todayAppointments}
          subtitle="Current operational load"
          tone="neutral"
        />
        <MetricCard
          title="Monthly Revenue"
          value={`$${Number(metrics.monthlyRevenue).toLocaleString()}`}
          subtitle="Paid invoices this month"
          tone="success"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <article className="card-vigma lg:col-span-2">
          <h3 className="text-base font-semibold">Platform Status</h3>
          <p className="mt-1 text-sm text-muted">
            SaaS tenancy health and key risk indicators for private providers in Somalia.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-panel border border-success/30 bg-success/10 p-4">
              <p className="text-xs text-muted">System Uptime</p>
              <p className="mt-1 text-lg font-bold text-success">99.94%</p>
            </div>
            <div className="rounded-panel border border-brand/30 bg-brand/10 p-4">
              <p className="text-xs text-muted">Active Hospitals</p>
              <p className="mt-1 text-lg font-bold text-brand">18</p>
            </div>
            <div className="rounded-panel border border-alert/30 bg-alert/10 p-4">
              <p className="text-xs text-muted">Critical Alerts</p>
              <p className="mt-1 text-lg font-bold text-alert">2</p>
            </div>
          </div>
        </article>

        <article className="card-vigma">
          <h3 className="text-base font-semibold">Appointment Mix</h3>
          <div className="mt-4 h-56">
            {chartData.labels.length > 0 ? (
              <Doughnut
                data={chartData}
                options={{
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: { color: "rgb(var(--text))", boxWidth: 10, boxHeight: 10 }
                    }
                  },
                  maintainAspectRatio: false
                }}
              />
            ) : (
              <p className="text-sm text-muted">No appointment data available yet.</p>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

