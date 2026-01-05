import { MattressSize } from "@/data/mattressSizes";
import { Check, Users, Ruler } from "lucide-react";

interface SizeCardProps {
  size: MattressSize;
  isSelected?: boolean;
  onClick?: () => void;
  showDetails?: boolean;
}

const SizeCard = ({ size, isSelected, onClick, showDetails = true }: SizeCardProps) => {
  return (
    <div
      onClick={onClick}
      className={`relative p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer hover-lift ${
        isSelected
          ? "border-accent bg-accent/5 shadow-glow"
          : "border-border bg-card hover:border-accent/50"
      }`}
    >
      {isSelected && (
        <div className="absolute top-4 right-4 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
          <Check className="w-4 h-4 text-accent-foreground" />
        </div>
      )}

      <div className="flex items-start gap-4">
        {/* Color indicator */}
        <div
          className="w-3 h-16 rounded-full flex-shrink-0"
          style={{ backgroundColor: size.color }}
        />

        <div className="flex-1">
          <h3 className="font-serif text-xl font-semibold text-foreground mb-1">
            {size.name}
          </h3>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Ruler className="w-4 h-4" />
              <span>
                {size.width}" × {size.length}"
              </span>
            </div>
            <span className="text-muted-foreground/50">|</span>
            <span>
              {size.widthCm} × {size.lengthCm} cm
            </span>
          </div>

          {showDetails && (
            <>
              <p className="text-sm text-muted-foreground mb-4">{size.description}</p>

              <div className="flex flex-wrap gap-2">
                {size.bestFor.slice(0, 3).map((use) => (
                  <span
                    key={use}
                    className="px-2 py-1 text-xs rounded-full bg-secondary text-secondary-foreground"
                  >
                    {use}
                  </span>
                ))}
                {size.bestFor.length > 3 && (
                  <span className="px-2 py-1 text-xs rounded-full bg-secondary text-secondary-foreground">
                    +{size.bestFor.length - 3} more
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SizeCard;
