import { createContext, useContext, useState, ReactNode } from "react";

type Unit = "imperial" | "metric";

interface UnitContextType {
  unit: Unit;
  toggleUnit: () => void;
  formatDimension: (inches: number, cm: number) => string;
  formatDimensionPair: (widthIn: number, lengthIn: number, widthCm: number, lengthCm: number) => string;
}

const UnitContext = createContext<UnitContextType | undefined>(undefined);

export const UnitProvider = ({ children }: { children: ReactNode }) => {
  const [unit, setUnit] = useState<Unit>("imperial");

  const toggleUnit = () => {
    setUnit((prev) => (prev === "imperial" ? "metric" : "imperial"));
  };

  const formatDimension = (inches: number, cm: number) => {
    return unit === "imperial" ? `${inches}"` : `${cm} cm`;
  };

  const formatDimensionPair = (widthIn: number, lengthIn: number, widthCm: number, lengthCm: number) => {
    return unit === "imperial" 
      ? `${widthIn}" × ${lengthIn}"` 
      : `${widthCm} × ${lengthCm} cm`;
  };

  return (
    <UnitContext.Provider value={{ unit, toggleUnit, formatDimension, formatDimensionPair }}>
      {children}
    </UnitContext.Provider>
  );
};

export const useUnitToggle = () => {
  const context = useContext(UnitContext);
  if (!context) {
    throw new Error("useUnitToggle must be used within a UnitProvider");
  }
  return context;
};
