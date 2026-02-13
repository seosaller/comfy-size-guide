import React, { useState } from "react";
import { mattressSizes, MattressSize } from "@/data/mattressSizes";
import { Bed, Armchair, Lamp, DoorOpen } from "lucide-react";

const RoomLayoutPreview: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState<MattressSize>(mattressSizes[3]); // Queen default
  const [roomWidth, setRoomWidth] = useState(12); // feet
  const [roomLength, setRoomLength] = useState(12); // feet

  // Convert inches to feet for mattress
  const mattressWidthFt = selectedSize.width / 12;
  const mattressLengthFt = selectedSize.length / 12;

  // Scale: pixels per foot (adjusted for container)
  const maxContainerSize = 320;
  const scale = maxContainerSize / Math.max(roomWidth, roomLength);

  const roomWidthPx = roomWidth * scale;
  const roomLengthPx = roomLength * scale;
  const mattressWidthPx = mattressWidthFt * scale;
  const mattressLengthPx = mattressLengthFt * scale;

  // Calculate walking space
  const sideSpace = ((roomWidth - mattressWidthFt) / 2).toFixed(1);
  const footSpace = (roomLength - mattressLengthFt - 1).toFixed(1); // 1ft for headboard

  const isGoodFit = parseFloat(sideSpace) >= 2 && parseFloat(footSpace) >= 3;
  const isTightFit = parseFloat(sideSpace) >= 1.5 && parseFloat(footSpace) >= 2;

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Room Layout Preview
          </h2>
          <p className="text-muted-foreground">
            See how your mattress fits in your room
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center justify-items-center">
            {/* Controls */}
            <div className="space-y-6 order-2 md:order-1">
              {/* Mattress Size Selector */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Mattress Size
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {mattressSizes.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedSize.id === size.id
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "bg-card text-card-foreground hover:bg-accent"
                      }`}
                    >
                      {size.name.split("/")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Room Dimensions */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-foreground">
                  Room Dimensions (feet)
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground">Width</label>
                    <input
                      type="range"
                      min="8"
                      max="20"
                      value={roomWidth}
                      onChange={(e) => setRoomWidth(Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                    <span className="text-sm font-medium">{roomWidth} ft</span>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Length</label>
                    <input
                      type="range"
                      min="8"
                      max="20"
                      value={roomLength}
                      onChange={(e) => setRoomLength(Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                    <span className="text-sm font-medium">{roomLength} ft</span>
                  </div>
                </div>
              </div>

              {/* Fit Analysis */}
              <div className={`p-4 rounded-lg border ${
                isGoodFit 
                  ? "bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-800" 
                  : isTightFit 
                    ? "bg-yellow-50 border-yellow-200 dark:bg-yellow-950/30 dark:border-yellow-800"
                    : "bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-800"
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-3 h-3 rounded-full ${
                    isGoodFit ? "bg-green-500" : isTightFit ? "bg-yellow-500" : "bg-red-500"
                  }`} />
                  <span className="font-medium text-foreground">
                    {isGoodFit ? "Great Fit!" : isTightFit ? "Tight Fit" : "Too Small"}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Side clearance: {sideSpace} ft each</p>
                  <p>Foot of bed space: {footSpace} ft</p>
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: selectedSize.color }} />
                  <span>Mattress</span>
                </div>
                <div className="flex items-center gap-1">
                  <DoorOpen className="w-4 h-4" />
                  <span>Door</span>
                </div>
                <div className="flex items-center gap-1">
                  <Lamp className="w-4 h-4" />
                  <span>Nightstand</span>
                </div>
              </div>
            </div>

            {/* Room Visual */}
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative">
                {/* Room outline */}
                <div
                  className="relative border-4 border-foreground/30 bg-card rounded-sm"
                  style={{
                    width: roomWidthPx,
                    height: roomLengthPx,
                  }}
                >
                  {/* Floor pattern */}
                  <div className="absolute inset-0 opacity-10">
                    {Array.from({ length: Math.ceil(roomLength) }).map((_, i) => (
                      <div
                        key={i}
                        className="border-b border-foreground/20"
                        style={{ height: scale }}
                      />
                    ))}
                  </div>

                  {/* Mattress - centered horizontally, near top (headboard) */}
                  <div
                    className="absolute rounded-sm shadow-lg transition-all duration-300 flex items-center justify-center"
                    style={{
                      width: mattressWidthPx,
                      height: mattressLengthPx,
                      backgroundColor: selectedSize.color,
                      left: (roomWidthPx - mattressWidthPx) / 2,
                      top: scale * 0.5, // Half foot from wall
                    }}
                  >
                    {/* Pillows */}
                    <div className="absolute top-1 left-1 right-1 flex gap-1">
                      <div className="flex-1 h-3 bg-white/40 rounded-sm" />
                      {mattressWidthPx > 80 && (
                        <div className="flex-1 h-3 bg-white/40 rounded-sm" />
                      )}
                    </div>
                    <Bed className="w-6 h-6 text-white/60" />
                  </div>

                  {/* Nightstands - only show if space allows */}
                  {parseFloat(sideSpace) >= 2 && (
                    <>
                      <div
                        className="absolute bg-amber-700/60 rounded-sm flex items-center justify-center"
                        style={{
                          width: scale * 1.5,
                          height: scale * 1.5,
                          left: (roomWidthPx - mattressWidthPx) / 2 - scale * 2,
                          top: scale * 1,
                        }}
                      >
                        <Lamp className="w-3 h-3 text-white/70" />
                      </div>
                      <div
                        className="absolute bg-amber-700/60 rounded-sm flex items-center justify-center"
                        style={{
                          width: scale * 1.5,
                          height: scale * 1.5,
                          right: (roomWidthPx - mattressWidthPx) / 2 - scale * 2,
                          top: scale * 1,
                        }}
                      >
                        <Lamp className="w-3 h-3 text-white/70" />
                      </div>
                    </>
                  )}

                  {/* Door */}
                  <div
                    className="absolute bg-amber-600/50 flex items-center justify-center"
                    style={{
                      width: scale * 3,
                      height: scale * 0.3,
                      bottom: 0,
                      right: scale * 1,
                    }}
                  >
                    <DoorOpen className="w-3 h-3 text-white/70" />
                  </div>

                  {/* Dimension labels */}
                  <div className="absolute -bottom-6 left-0 right-0 text-center text-xs text-muted-foreground">
                    {roomWidth} ft
                  </div>
                  <div 
                    className="absolute -right-6 top-1/2 -translate-y-1/2 text-xs text-muted-foreground"
                    style={{ writingMode: 'vertical-rl' }}
                  >
                    {roomLength} ft
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomLayoutPreview;
