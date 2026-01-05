import { mattressSizes } from "@/data/mattressSizes";
import { useState } from "react";

interface MattressVisualProps {
  selectedSize?: string;
  onSelectSize?: (id: string) => void;
  interactive?: boolean;
}

const MattressVisual = ({
  selectedSize,
  onSelectSize,
  interactive = true,
}: MattressVisualProps) => {
  const [hoveredSize, setHoveredSize] = useState<string | null>(null);

  // Colors matching the mattress sizes data
  const colors: Record<string, string> = {
    twin: "#5DADE2",      // Light blue
    "twin-xl": "#3498DB", // Dark blue
    full: "#2ECC71",      // Green
    queen: "#9B59B6",     // Purple
    king: "#E67E22",      // Orange
    "california-king": "#E74C3C", // Red
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Top row - Twin, Full, Queen/King */}
      <div className="flex justify-center items-end gap-1 mb-1">
        {/* Twin */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "twin" || hoveredSize === "twin" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: 140,
            height: 280,
            backgroundColor: colors.twin,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("twin")}
          onMouseEnter={() => setHoveredSize("twin")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-sm">
              Twin<br />38 x 75
            </span>
          </div>
        </div>

        {/* Full */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "full" || hoveredSize === "full" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: 100,
            height: 200,
            backgroundColor: colors.full,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("full")}
          onMouseEnter={() => setHoveredSize("full")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-sm">
              Full<br />53 x 75
            </span>
          </div>
        </div>

        {/* Queen (pink overlay) */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "queen" || hoveredSize === "queen" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: 40,
            height: 200,
            backgroundColor: colors.queen,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("queen")}
          onMouseEnter={() => setHoveredSize("queen")}
          onMouseLeave={() => setHoveredSize(null)}
        >
        </div>

        {/* King */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "king" || hoveredSize === "king" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: 120,
            height: 200,
            backgroundColor: colors.king,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("king")}
          onMouseEnter={() => setHoveredSize("king")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-sm">
              King<br />76 x 80
            </span>
          </div>
        </div>
      </div>

      {/* Bottom row - Twin XL, Queen, California King */}
      <div className="flex justify-center items-start gap-1">
        {/* Twin XL */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "twin-xl" || hoveredSize === "twin-xl" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: 140,
            height: 50,
            backgroundColor: colors["twin-xl"],
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("twin-xl")}
          onMouseEnter={() => setHoveredSize("twin-xl")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-xs">
              Twin XL 38 x 80
            </span>
          </div>
        </div>

        {/* Queen full label */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "queen" || hoveredSize === "queen" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: 140,
            height: 50,
            backgroundColor: colors.queen,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("queen")}
          onMouseEnter={() => setHoveredSize("queen")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-xs">
              Queen 60 x 80
            </span>
          </div>
        </div>
      </div>

      {/* California King */}
      <div className="flex justify-center mt-1">
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "california-king" || hoveredSize === "california-king" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: 280,
            height: 40,
            backgroundColor: colors["california-king"],
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("california-king")}
          onMouseEnter={() => setHoveredSize("california-king")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-sm">
              California King 72 x 84
            </span>
          </div>
        </div>
      </div>

      {/* Selected size indicator */}
      {selectedSize && (
        <div className="mt-6 text-center">
          <p className="text-lg font-semibold text-foreground">
            Selected: {mattressSizes.find(s => s.id === selectedSize)?.name}
          </p>
          <p className="text-muted-foreground">
            {mattressSizes.find(s => s.id === selectedSize)?.width}" × {mattressSizes.find(s => s.id === selectedSize)?.length}" 
            ({mattressSizes.find(s => s.id === selectedSize)?.widthCm} × {mattressSizes.find(s => s.id === selectedSize)?.lengthCm} cm)
          </p>
        </div>
      )}
    </div>
  );
};

export default MattressVisual;
