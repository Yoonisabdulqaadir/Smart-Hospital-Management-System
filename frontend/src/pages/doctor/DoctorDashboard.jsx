import { useMemo, useState } from "react";
import { Mic, Video, X } from "lucide-react";
import { doctorAppointments } from "../../data/mockData";
import { useToast } from "../../components/common/ToastProvider";

const statusTone = {
  scheduled: "text-brand bg-brand/10 border-brand/20",
  checked_in: "text-success bg-success/10 border-success/20",
  in_progress: "text-amber-600 bg-amber-100 border-amber-300"
};

export function DoctorDashboard() {
  const { toast } = useToast();
  const [telemedicineOpen, setTelemedicineOpen] = useState(false);
  const [form, setForm] = useState({
    patientName: "",
    diagnosis: "",
    medication: "",
    dosage: "",
    frequency: "",
    durationDays: 7
  });

  const completionRate = useMemo(() => {
    const done = doctorAppointments.filter((item) => item.status !== "scheduled").length;
    return Math.round((done / doctorAppointments.length) * 100);
  }, []);

  const onGeneratePdf = (event) => {
    event.preventDefault();
    toast({
      type: "success",
      title: "Prescription generated",
      description: "PDF export is queued and ready for patient sharing."
    });
    setForm({
      patientName: "",
      diagnosis: "",
      medication: "",
      dosage: "",
      frequency: "",
      durationDays: 7
    });
  };

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">Doctor Workspace</h2>
          <p className="mt-1 text-sm text-muted">
            Appointments, digital prescriptions, and telemedicine in one flow.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setTelemedicineOpen(true)}
          className="btn-primary inline-flex items-center gap-2"
        >
          <Video className="h-4 w-4" />
          Start Telemedicine
        </button>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        <article className="card-vigma lg:col-span-2">
          <h3 className="text-base font-semibold">Today's Appointments</h3>
          <div className="mt-4 space-y-3">
            {doctorAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="rounded-panel border border-border p-4 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{appointment.patientName}</p>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                      statusTone[appointment.status]
                    }`}
                  >
                    {appointment.status.replaceAll("_", " ")}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">{appointment.reason}</p>
                <p className="mt-2 text-xs font-semibold text-muted">{appointment.time}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="card-vigma">
          <h3 className="text-base font-semibold">AI Disease Prediction</h3>
          <p className="mt-2 text-sm text-muted">
            Future upgrade slot. Reserve this card for model-driven risk scoring.
          </p>
          <div className="mt-5 rounded-panel border border-brand/30 bg-brand/10 p-4">
            <p className="text-xs text-muted">Consultation Throughput</p>
            <p className="mt-2 text-3xl font-bold text-brand">{completionRate}%</p>
          </div>
        </article>
      </div>

      <article className="card-vigma">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold">Digital Prescription</h3>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-action border border-border px-3 py-1.5 text-xs font-semibold text-muted transition-all hover:border-brand/40 hover:text-brand"
          >
            <Mic className="h-4 w-4 animate-pulse" />
            Voice to text
          </button>
        </div>
        <form onSubmit={onGeneratePdf} className="grid gap-3 md:grid-cols-2">
          <input
            className="input-vigma"
            placeholder="Patient name"
            value={form.patientName}
            onChange={(event) => setForm((prev) => ({ ...prev, patientName: event.target.value }))}
            required
          />
          <input
            className="input-vigma"
            placeholder="Diagnosis"
            value={form.diagnosis}
            onChange={(event) => setForm((prev) => ({ ...prev, diagnosis: event.target.value }))}
            required
          />
          <input
            className="input-vigma"
            placeholder="Medication"
            value={form.medication}
            onChange={(event) => setForm((prev) => ({ ...prev, medication: event.target.value }))}
            required
          />
          <input
            className="input-vigma"
            placeholder="Dosage"
            value={form.dosage}
            onChange={(event) => setForm((prev) => ({ ...prev, dosage: event.target.value }))}
            required
          />
          <input
            className="input-vigma"
            placeholder="Frequency"
            value={form.frequency}
            onChange={(event) => setForm((prev) => ({ ...prev, frequency: event.target.value }))}
            required
          />
          <input
            type="number"
            min={1}
            className="input-vigma"
            placeholder="Duration (days)"
            value={form.durationDays}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, durationDays: Number(event.target.value) }))
            }
            required
          />
          <div className="md:col-span-2">
            <button type="submit" className="btn-primary">
              Generate PDF
            </button>
          </div>
        </form>
      </article>

      {telemedicineOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4">
          <div className="relative h-full max-h-[90vh] w-full max-w-5xl rounded-panel border border-white/20 bg-surface p-4">
            <button
              type="button"
              onClick={() => setTelemedicineOpen(false)}
              className="absolute right-3 top-3 rounded-action border border-border p-2 text-muted transition-all hover:border-alert/40 hover:text-alert"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-lg font-semibold">Telemedicine Consultation</h3>
            <div className="mt-4 grid h-[calc(100%-3.2rem)] gap-3 md:grid-cols-3">
              <div className="rounded-panel border border-border bg-bg md:col-span-2" />
              <div className="rounded-panel border border-border bg-bg p-3">
                <p className="text-xs font-semibold text-muted">Session Notes</p>
                <textarea
                  className="input-vigma mt-2 h-40 rounded-panel"
                  placeholder="Clinical notes..."
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

