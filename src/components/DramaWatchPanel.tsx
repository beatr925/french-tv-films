import { Clock } from "lucide-react";
import type { Drama } from "@/lib/drama-types";

/**
 * Where the video player goes. No streaming source is connected yet, so it shows the
 * poster and says so; swap the notice for the player once a licensed source exists.
 */
export function DramaWatchPanel({ drama }: { drama: Drama }) {
  return (
    <div className="mx-auto w-full max-w-[340px] lg:mx-0">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink-foreground/5 shadow-2xl">
        <img
          className="h-full w-full object-cover"
          alt={`${drama.title} poster`}
          src={drama.poster}
          width={900}
          height={1200}
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/80 to-transparent px-4 pb-4 pt-16 text-center">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-ink-foreground/10 px-3 py-1.5 text-xs font-semibold text-ink-foreground backdrop-blur-md">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Episodes coming soon
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-foreground/70">
            Streaming for this drama isn't available yet. Check back soon.
          </p>
        </div>
      </div>
    </div>
  );
}
