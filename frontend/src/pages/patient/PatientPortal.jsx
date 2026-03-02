import { FileText, FlaskConical, NotebookPen } from "lucide-react";
import { patientTimeline } from "../../data/mockData";

const iconByType = {
  prescription: FileText,
  lab: FlaskConical,
  note: NotebookPen
};

export function PatientPortal() {
  return (
    <section className="mx-auto w-full max-w-2xl space-y-4">
      <header className="card-vigma">
        <h2 className="text-xl font-bold">Patient Mobile Portal</h2>
        <p className="mt-1 text-sm text-muted">
          Medical history, prescriptions, and results in a timeline experience.
        </p>
      </header>

      {patientTimeline.map((entry) => {
        const Icon = iconByType[entry.type] || NotebookPen;
        return (
          <article key={entry.id} className="card-vigma">
            <div className="flex items-start gap-3">
              <div className="rounded-action bg-brand/10 p-2 text-brand">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold">{entry.title}</h3>
                  <span className="text-xs text-muted">{entry.date}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{entry.description}</p>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

