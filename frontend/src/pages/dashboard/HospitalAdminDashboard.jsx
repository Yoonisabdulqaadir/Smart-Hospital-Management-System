import { MetricCard } from "../../components/layout/MetricCard";

export function HospitalAdminDashboard() {
  return (
    <section className="space-y-5">
      <header>
        <h2 className="text-2xl font-bold">Hospital Command Center</h2>
        <p className="mt-1 text-sm text-muted">
          Daily care operations, finance visibility, and scheduling control.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Today's Patients"
          value="132"
          subtitle="Check-ins and follow-ups"
          tone="brand"
        />
        <MetricCard
          title="Revenue"
          value="$8,950"
          subtitle="Collections today"
          tone="success"
        />
        <MetricCard
          title="Pending Lab Tests"
          value="26"
          subtitle="Awaiting completion"
          tone="neutral"
        />
        <MetricCard
          title="Critical Alerts"
          value="3"
          subtitle="Requires immediate attention"
          tone="alert"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <article className="card-vigma lg:col-span-2">
          <h3 className="text-base font-semibold">Live Operations Board</h3>
          <div className="mt-4 overflow-hidden rounded-panel border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-bg text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3">Queue</th>
                  <th className="px-4 py-3">Count</th>
                  <th className="px-4 py-3">SLA</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border">
                  <td className="px-4 py-3">Reception Waiting</td>
                  <td className="px-4 py-3 font-semibold">14</td>
                  <td className="px-4 py-3 text-success">Within target</td>
                </tr>
                <tr className="border-t border-border">
                  <td className="px-4 py-3">Doctor Consultation</td>
                  <td className="px-4 py-3 font-semibold">22</td>
                  <td className="px-4 py-3 text-amber-500">Near limit</td>
                </tr>
                <tr className="border-t border-border">
                  <td className="px-4 py-3">Billing Queue</td>
                  <td className="px-4 py-3 font-semibold">7</td>
                  <td className="px-4 py-3 text-success">Within target</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article className="card-vigma">
          <h3 className="text-base font-semibold">Quick Actions</h3>
          <div className="mt-4 space-y-2">
            <button type="button" className="btn-primary w-full text-left">
              Register New Patient
            </button>
            <button type="button" className="btn-secondary w-full text-left">
              Create Appointment
            </button>
            <button type="button" className="btn-secondary w-full text-left">
              Generate Revenue Report
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

