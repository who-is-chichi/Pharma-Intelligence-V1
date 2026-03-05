import { LoadingInsightCard, LoadingChart, LoadingTable } from "./LoadingState";

type Variant = "cards" | "chart" | "table" | "mixed";

interface PageLoadingStateProps {
  variant?: Variant;
}

export function PageLoadingState({ variant = "mixed" }: PageLoadingStateProps) {
  if (variant === "cards") {
    return (
      <div className="p-4 md:p-6 space-y-4">
        {[...Array(4)].map((_, i) => (
          <LoadingInsightCard key={i} />
        ))}
      </div>
    );
  }

  if (variant === "chart") {
    return (
      <div className="p-4 md:p-6 space-y-4">
        <LoadingChart />
        <LoadingChart />
      </div>
    );
  }

  if (variant === "table") {
    return (
      <div className="p-4 md:p-6">
        <LoadingTable />
      </div>
    );
  }

  // mixed (default)
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <LoadingChart />
        <LoadingChart />
      </div>
      <LoadingTable />
    </div>
  );
}
