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

  const colors: Record<string, string> = {
    twin: "#5DADE2",
    "twin-xl": "#3498DB",
    full: "#2ECC71",
    queen: "#9B59B6",
    king: "#E67E22",
    "california-king": "#E74C3C",
  };

  // Use percentage-based widths for responsiveness
  return (
    <div className="w-full max-w-3xl mx-auto px-2">
      {/* Top row - Twin, Full, Queen/King */}
      <div className="flex justify-center items-end gap-0.5 sm:gap-1 mb-0.5 sm:mb-1">
        {/* Twin */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "twin" || hoveredSize === "twin" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: "28%",
            aspectRatio: "38/75",
            maxWidth: 140,
            backgroundColor: colors.twin,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("twin")}
          onMouseEnter={() => setHoveredSize("twin")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-[10px] sm:text-sm leading-tight">
              Twin<br />38×75
            </span>
          </div>
        </div>

        {/* Full */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "full" || hoveredSize === "full" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: "20%",
            aspectRatio: "53/75",
            maxWidth: 100,
            backgroundColor: colors.full,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("full")}
          onMouseEnter={() => setHoveredSize("full")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-[10px] sm:text-sm leading-tight">
              Full<br />54×75
            </span>
          </div>
        </div>

        {/* Queen (narrow strip) */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "queen" || hoveredSize === "queen" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: "8%",
            aspectRatio: "1/5",
            maxWidth: 40,
            backgroundColor: colors.queen,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("queen")}
          onMouseEnter={() => setHoveredSize("queen")}
          onMouseLeave={() => setHoveredSize(null)}
        />

        {/* King */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "king" || hoveredSize === "king" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: "24%",
            aspectRatio: "76/80",
            maxWidth: 120,
            backgroundColor: colors.king,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("king")}
          onMouseEnter={() => setHoveredSize("king")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-[10px] sm:text-sm leading-tight">
              King<br />76×80
            </span>
          </div>
        </div>
      </div>

      {/* Bottom row - Twin XL, Queen */}
      <div className="flex justify-center items-start gap-0.5 sm:gap-1">
        {/* Twin XL */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "twin-xl" || hoveredSize === "twin-xl" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: "28%",
            maxWidth: 140,
            height: "clamp(30px, 8vw, 50px)",
            backgroundColor: colors["twin-xl"],
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("twin-xl")}
          onMouseEnter={() => setHoveredSize("twin-xl")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-[9px] sm:text-xs">
              Twin XL 38×80
            </span>
          </div>
        </div>

        {/* Queen full label */}
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "queen" || hoveredSize === "queen" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: "28%",
            maxWidth: 140,
            height: "clamp(30px, 8vw, 50px)",
            backgroundColor: colors.queen,
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("queen")}
          onMouseEnter={() => setHoveredSize("queen")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-[9px] sm:text-xs">
              Queen 60×80
            </span>
          </div>
        </div>
      </div>

      {/* California King */}
      <div className="flex justify-center mt-0.5 sm:mt-1">
        <div
          className={`relative transition-all duration-200 ${interactive ? "cursor-pointer" : ""} ${
            selectedSize === "california-king" || hoveredSize === "california-king" ? "ring-2 ring-accent" : ""
          }`}
          style={{
            width: "56%",
            maxWidth: 280,
            height: "clamp(28px, 6vw, 40px)",
            backgroundColor: colors["california-king"],
            border: "1px dashed rgba(255,255,255,0.5)",
          }}
          onClick={() => interactive && onSelectSize?.("california-king")}
          onMouseEnter={() => setHoveredSize("california-king")}
          onMouseLeave={() => setHoveredSize(null)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-medium text-center text-[10px] sm:text-sm">
              California King 72×84
            </span>
          </div>
        </div>
      </div>

      {/* Selected size indicator */}
      {selectedSize && (
        <div className="mt-4 sm:mt-6 text-center">
          <p className="text-base sm:text-lg font-semibold text-foreground">
            Selected: {mattressSizes.find(s => s.id === selectedSize)?.name}
          </p>
          <p className="text-sm text-muted-foreground">
            {mattressSizes.find(s => s.id === selectedSize)?.width}" × {mattressSizes.find(s => s.id === selectedSize)?.length}" 
            ({mattressSizes.find(s => s.id === selectedSize)?.widthCm} × {mattressSizes.find(s => s.id === selectedSize)?.lengthCm} cm)
          </p>
        </div>
      )}
    </div>
  );
};

export default MattressVisual;
