import { SkeletonCard } from "../../components/common/SkeletonCard";

export function ModulePlaceholder({ title, description }) {
  return (
    <section className="space-y-4">
      <header className="card-vigma">
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </section>
  );
}

