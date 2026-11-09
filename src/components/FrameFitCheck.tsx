import { useState } from "react";

interface FrameFitCheckProps {
  roomWidthInches: number;
  roomLengthInches: number;
}

export default function FrameFitCheck({ roomWidthInches, roomLengthInches }: FrameFitCheckProps) {
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const validFrame = [Number(width), Number(length)].every((value) => Number.isFinite(value) && value > 0);
  const validRoom = [roomWidthInches, roomLengthInches].every((value) => Number.isFinite(value) && value > 0);
  const side = (roomWidthInches - Number(width)) / 2;
  const foot = roomLengthInches - Number(length);

  return (
    <section className="mx-auto my-10 max-w-2xl rounded-2xl border bg-card p-5 sm:p-8">
      <h2 className="font-serif text-2xl font-bold">Check your actual bed frame</h2>
      <p className="mt-2 text-muted-foreground">Use the room measurements above and enter the frame’s outside dimensions in inches. Include any headboard, footboard or rails that stick out.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">
          Frame width (inches)
          <input type="number" min="0" step="any" value={width} onChange={(event) => setWidth(event.target.value)} className="w-full rounded-lg border bg-background p-2" />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Frame length (inches)
          <input type="number" min="0" step="any" value={length} onChange={(event) => setLength(event.target.value)} className="w-full rounded-lg border bg-background p-2" />
        </label>
      </div>
      <p className="mt-4 text-sm" role="status">
        {!validRoom || !validFrame
          ? "Enter positive room and frame measurements to see the clearance."
          : side < 0 || foot < 0
          ? "The frame does not fit in this orientation. Swap the room width and length above to check the other wall."
          : `With the head against the wall and the frame centered, you have ${side.toFixed(1)} inches on each side and ${foot.toFixed(1)} inches at the foot.`}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">Allow for door swings, open drawers, baseboards and any extra space you need to get around the bed.</p>
    </section>
  );
}
