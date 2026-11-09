import { Link } from "react-router-dom";
import { mattressSizes } from "@/data/mattressSizes";

const maxArea = Math.max(...mattressSizes.map(({ width, length }) => width * length));

export default function MattressAreaChart() {
  return (
    <figure className="mx-auto max-w-3xl rounded-2xl border bg-card p-5 sm:p-8">
      <figcaption>
        <h2 className="font-serif text-2xl font-bold">How much sleeping space do you gain?</h2>
        <p className="mt-2 text-muted-foreground">
          A king gives you about 8.9 more square feet than a queen. A California king has almost the same surface area as a king, with more length and less width.
        </p>
      </figcaption>
      <ul className="mt-5 space-y-3">
        {mattressSizes.map(({ id, name, width, length }) => {
          const area = width * length;
          return (
            <li key={id}>
              <div className="mb-1 flex justify-between gap-3 text-sm">
                <Link to={`/${id}-size-bed-dimensions`} className="font-medium underline underline-offset-2">{name}</Link>
                <span className="tabular-nums">{(area / 144).toFixed(1)} sq ft</span>
              </div>
              <div aria-hidden="true" className="h-2 rounded-full bg-secondary">
                <div className="h-full rounded-full bg-primary" style={{ width: `${area / maxArea * 100}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">Bars start at zero and show mattress surface area. Use the width and length in the size chart to plan your room.</p>
    </figure>
  );
}
