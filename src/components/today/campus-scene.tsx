import { cn } from "@/lib/utils";

export type ScenePeriod = "morning" | "afternoon" | "evening";

type Rect = [x: number, y: number, width: number, height: number];

const WIDTH = 200;
const HEIGHT = 44;

/** One path of whole-pixel rectangles, so a shape is a single element. */
const pixels = (rects: Rect[]) => rects.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}z`).join("");

/** Stepped hills, two pixels per column. */
const hills = (heightAt: (x: number) => number) =>
  pixels(
    Array.from({ length: WIDTH / 2 }, (_, i): Rect => {
      const height = Math.round(heightAt(i * 2));
      return [i * 2, HEIGHT - height, 2, height];
    }),
  );

const tree = (x: number, y: number): Rect[] => [
  [x + 2, y, 3, 1],
  [x + 1, y + 1, 5, 2],
  [x, y + 3, 7, 3],
  [x + 1, y + 6, 5, 1],
  [x + 3, y + 7, 1, 3],
];

const FAR_HILLS = hills((x) => 16 + 4 * Math.sin(x / 19) + 2 * Math.sin(x / 7));
const NEAR_HILLS = hills((x) => 7 + 1.6 * Math.sin(x / 13 + 2));
const TREES = pixels([
  ...tree(38, 28),
  ...tree(48, 30),
  ...tree(66, 29),
  ...tree(127, 29),
  ...tree(144, 28),
  ...tree(155, 30),
  ...tree(12, 29),
  ...tree(180, 29),
]);
const WALLS = pixels([
  [78, 25, 44, 15], // hall
  [95, 13, 10, 25], // clock tower
]);
const ROOFS = pixels([
  [76, 23, 48, 2],
  [79, 21, 42, 2],
  [93, 11, 14, 2],
  [95, 9, 10, 2],
  [97, 7, 6, 2],
  [99, 3, 2, 4],
]);
const WINDOWS = pixels([
  ...[81, 86, 91, 107, 112, 117].map((x): Rect => [x, 28, 2, 4]),
  [98, 15, 4, 4], // clock face
  [98, 32, 4, 6], // door
]);
const CLOUDS = pixels([
  [50, 10, 14, 2],
  [53, 8, 7, 2],
  [152, 15, 12, 2],
  [155, 13, 6, 2],
  [16, 14, 12, 2],
  [19, 12, 5, 2],
]);
const STARS = pixels(
  [
    [44, 8],
    [58, 15],
    [70, 5],
    [84, 13],
    [116, 6],
    [126, 14],
    [154, 6],
    [164, 13],
    [20, 6],
    [186, 9],
  ].map(([x, y]): Rect => [x, y, 1, 1]),
);
const SUN = pixels([
  [137, 5, 6, 10],
  [135, 7, 10, 6],
  [136, 6, 8, 8],
]);
const MOON = pixels([
  [138, 5, 4, 1],
  [137, 6, 3, 1],
  [136, 7, 3, 4],
  [136, 11, 5, 1],
  [137, 12, 7, 1],
  [139, 13, 4, 1],
]);

/**
 * A pixel-art campus that follows the time of day. Decorative and still: it never animates.
 * Original artwork for CampusFlow. Colours come from the data-scene rules in globals.css.
 */
export function CampusScene({ period, className }: { period: ScenePeriod; className?: string }) {
  const isEvening = period === "evening";

  return (
    <svg
      data-scene={period}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={cn("bg-(--scene-sky) dark:brightness-85", className)}
    >
      <path d={isEvening ? STARS : CLOUDS} className="fill-(--scene-cloud)" />
      <path d={isEvening ? MOON : SUN} className="fill-(--scene-light)" />
      <path d={FAR_HILLS} className="fill-(--scene-far)" />
      <path d={WALLS} className="fill-(--scene-wall)" />
      <path d={ROOFS} className="fill-(--scene-roof)" />
      <path d={WINDOWS} className="fill-(--scene-window)" />
      <path d={NEAR_HILLS} className="fill-(--scene-near)" />
      <path d={TREES} className="fill-(--scene-tree)" />
    </svg>
  );
}
