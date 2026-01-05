import { useUnitToggle } from "@/hooks/useUnitToggle";

const UnitToggle = () => {
  const { unit, toggleUnit } = useUnitToggle();

  return (
    <div className="inline-flex items-center gap-2 bg-card border border-border rounded-full p-1">
      <button
        onClick={() => unit === "metric" && toggleUnit()}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
          unit === "imperial"
            ? "bg-accent text-accent-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Inches
      </button>
      <button
        onClick={() => unit === "imperial" && toggleUnit()}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
          unit === "metric"
            ? "bg-accent text-accent-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        CM
      </button>
    </div>
  );
};

export default UnitToggle;
