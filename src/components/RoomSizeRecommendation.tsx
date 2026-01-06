import { mattressSizes } from "@/data/mattressSizes";
import { Home } from "lucide-react";

// Minimum room dimensions in feet (with 2ft clearance on sides, 3ft at foot)
const roomRecommendations = [
  { id: "twin", minWidthFt: 7, minLengthFt: 10, idealWidthFt: 9, idealLengthFt: 10 },
  { id: "twin-xl", minWidthFt: 7, minLengthFt: 10, idealWidthFt: 9, idealLengthFt: 11 },
  { id: "full", minWidthFt: 9, minLengthFt: 10, idealWidthFt: 10, idealLengthFt: 12 },
  { id: "queen", minWidthFt: 10, minLengthFt: 10, idealWidthFt: 10, idealLengthFt: 12 },
  { id: "king", minWidthFt: 12, minLengthFt: 10, idealWidthFt: 13, idealLengthFt: 13 },
  { id: "california-king", minWidthFt: 12, minLengthFt: 11, idealWidthFt: 13, idealLengthFt: 13 },
];

interface RoomSizeRecommendationProps {
  selectedSize?: string;
}

const RoomSizeRecommendation = ({ selectedSize }: RoomSizeRecommendationProps) => {
  const getMattressData = (id: string) => mattressSizes.find((s) => s.id === id);
  const getRoomData = (id: string) => roomRecommendations.find((r) => r.id === id);

  // Convert feet to meters
  const ftToM = (ft: number) => (ft * 0.3048).toFixed(1);

  return (
    <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
          <Home className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-serif text-xl font-semibold text-foreground">
            Room Size Recommendations
          </h3>
          <p className="text-sm text-muted-foreground">
            Minimum room dimensions for each mattress size
          </p>
        </div>
      </div>

      <div className="grid gap-3">
        {mattressSizes.map((size) => {
          const roomData = getRoomData(size.id);
          const isSelected = selectedSize === size.id;

          if (!roomData) return null;

          return (
            <div
              key={size.id}
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg border transition-all ${
                isSelected
                  ? "bg-accent/10 border-accent/30"
                  : "bg-muted/30 border-border/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-sm flex-shrink-0"
                  style={{ backgroundColor: size.color }}
                />
                <span className="font-medium text-foreground">{size.name}</span>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Min:</span>
                  <span className="font-medium text-foreground">
                    {roomData.minWidthFt}' × {roomData.minLengthFt}'
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({ftToM(roomData.minWidthFt)} × {ftToM(roomData.minLengthFt)} m)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Ideal:</span>
                  <span className="font-medium text-accent">
                    {roomData.idealWidthFt}' × {roomData.idealLengthFt}'
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({ftToM(roomData.idealWidthFt)} × {ftToM(roomData.idealLengthFt)} m)
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground mt-4 text-center">
        Minimum includes 2ft clearance on sides and 3ft at the foot of the bed.
      </p>
    </div>
  );
};

export default RoomSizeRecommendation;
