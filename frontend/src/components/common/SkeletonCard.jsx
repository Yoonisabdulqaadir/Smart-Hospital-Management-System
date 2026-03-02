export function SkeletonCard({ className = "h-28" }) {
  return (
    <div className={`card-vigma ${className}`}>
      <div className="skeleton h-4 w-24 rounded" />
      <div className="mt-3 skeleton h-8 w-2/3 rounded" />
      <div className="mt-3 skeleton h-3 w-1/2 rounded" />
    </div>
  );
}

