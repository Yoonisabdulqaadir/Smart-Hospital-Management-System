import clsx from "clsx";

const colorMap = {
  brand: "bg-brand/10 text-brand border-brand/20",
  success: "bg-success/10 text-success border-success/20",
  alert: "bg-alert/10 text-alert border-alert/20",
  neutral: "bg-bg text-text border-border"
};

export function MetricCard({ title, value, subtitle, tone = "neutral" }) {
  return (
    <article className={clsx("card-vigma border", colorMap[tone] || colorMap.neutral)}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
      <h3 className="mt-2 text-3xl font-bold">{value}</h3>
      <p className="mt-1 text-sm text-muted">{subtitle}</p>
    </article>
  );
}

