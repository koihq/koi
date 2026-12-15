import type { ReactNode } from "react";

const tileSpans = {
  one: "",
  wide: "md:col-span-2",
  row: "md:col-span-2 xl:col-span-1",
};

/** A bento tile: run-in copy at the top, its picture below. Every tile shares radius, gap and padding. */
export function Tile({
  title,
  body,
  span = "one",
  aside,
  children,
}: {
  title: string;
  body: string;
  /** wide: two thirds from xl and the full row below it. row: one third from xl, the full row below. */
  span?: "one" | "wide" | "row";
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className={`site-tile ${tileSpans[span]}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 p-6 sm:p-7">
        <h3 className="site-tile-copy max-w-110">
          {title} <span className="text-muted-foreground">{body}</span>
        </h3>
        {aside}
      </div>
      {children}
    </article>
  );
}
