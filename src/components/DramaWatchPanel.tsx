import { useEffect, useRef, useState } from "react";
import type Hls from "hls.js";
import { AlertCircle, Film, Maximize2, Minimize2, Play, Tv } from "lucide-react";
import type { Drama, EpisodeSource } from "@/lib/drama-types";
import { getEpisodeStream } from "@/lib/dramas.functions";

type DramaWatchPanelProps = {
  drama: Drama;
  selectedEpisode?: number;
  onSelectEpisode?: (episode: number) => void;
  theaterMode?: boolean;
  onToggleTheaterMode?: () => void;
};

export function DramaWatchPanel({
  drama,
  selectedEpisode = 1,
  onSelectEpisode,
  theaterMode = false,
  onToggleTheaterMode,
}: DramaWatchPanelProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [source, setSource] = useState<EpisodeSource | null>(null);
  const [loadingStream, setLoadingStream] = useState(false);
  const [streamError, setStreamError] = useState<string | null>(null);
  const [watchScreenOpen, setWatchScreenOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadingStream(true);
    setStreamError(null);

    const preset = drama.episodeList?.find(
      (ep) => ep.number === selectedEpisode,
    )?.source;
    if (preset?.url) {
      setSource(preset);
      setLoadingStream(false);
      return;
    }

    void getEpisodeStream({
      data: { slug: drama.slug, episode: selectedEpisode },
    })
      .then((resolved) => {
        if (cancelled) return;
        setSource(resolved);
        if (!resolved?.url) {
          setStreamError(
            "This episode isn't available to watch yet.",
          );
        }
      })
      .catch(() => {
        if (cancelled) return;
        setSource(null);
        setStreamError("We couldn't load this episode. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoadingStream(false);
      });

    return () => {
      cancelled = true;
    };
  }, [drama.slug, drama.episodeList, selectedEpisode]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source?.url) return;

    let hls: Hls | null = null;

    let cancelled = false;
    if (source.format === "hls" && !video.canPlayType("application/vnd.apple.mpegurl")) {
      // Download the HLS engine only when a viewer actually starts an HLS episode.
      void import("hls.js").then(({ default: HlsEngine }) => {
        if (cancelled) return;
        if (!HlsEngine.isSupported()) {
          setStreamError("This browser cannot play this episode. Try another browser.");
          return;
        }
        hls = new HlsEngine({ enableWorker: true });
        hls.loadSource(source.url);
        hls.attachMedia(video);
        hls.on(HlsEngine.Events.ERROR, (_event, data) => {
          if (data.fatal) setStreamError("This episode stopped playing. Try another episode or refresh.");
        });
      }).catch(() => {
        if (!cancelled) setStreamError("The video player couldn't load. Please refresh and try again.");
      });
    } else {
      video.src = source.url;
    }

    return () => {
      cancelled = true;
      hls?.destroy();
    };
  }, [source, watchScreenOpen]);

  const showPlayer = Boolean(source?.url) && watchScreenOpen;

  return (
    <div
      id="watch-player"
      className={`w-full ${theaterMode ? "mx-auto max-w-[460px]" : "mx-auto max-w-[340px] lg:mx-0"}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink-foreground/5 shadow-2xl">
        {showPlayer && source?.url ? (
          <video
            ref={videoRef}
            key={`${drama.slug}-ep-${selectedEpisode}-watch`}
            className="h-full w-full object-cover"
            poster={drama.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
          />
        ) : (
          <>
            <img
              className="h-full w-full object-cover"
              alt={`${drama.title} poster`}
              src={drama.poster}
              width={900}
              height={1200}
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/90 to-transparent px-4 pb-5 pt-20 text-center">
              <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-ink-foreground/10 px-3 py-1 text-[11px] font-semibold text-ink-foreground backdrop-blur-md">
                {streamError ? (
                  <AlertCircle
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                ) : (
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {loadingStream
                  ? `Checking Ep ${selectedEpisode}...`
                  : source?.url
                    ? `Episode ${selectedEpisode} ready`
                    : `Episode ${selectedEpisode} unavailable`}
              </div>

              <button
                type="button"
                onClick={() => setWatchScreenOpen(true)}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-primary-strong"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Watch Episode {selectedEpisode}
              </button>

              {watchScreenOpen && !source?.url && (
                <p className="mt-2.5 rounded-lg bg-ink/80 px-3 py-2 text-xs leading-relaxed text-ink-foreground/75">
                  {streamError ??
                    "This episode isn't available to watch yet."}
                </p>
              )}
            </div>
          </>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-foreground/70">
        <span className="inline-flex items-center gap-1.5 font-medium text-ink-foreground/85">
          <Tv className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Ep {selectedEpisode}
          {watchScreenOpen ? " · Watch Screen" : ""}
        </span>

        <div className="flex items-center gap-1.5">
          {watchScreenOpen && (
            <button
              type="button"
              onClick={() => setWatchScreenOpen(false)}
              className="rounded bg-ink-foreground/10 px-2.5 py-1 font-medium transition-colors hover:bg-ink-foreground/20"
            >
              Poster
            </button>
          )}
          {onToggleTheaterMode && (
            <button
              type="button"
              onClick={onToggleTheaterMode}
              className="inline-flex items-center gap-1 rounded bg-ink-foreground/10 px-2.5 py-1 font-medium transition-colors hover:bg-ink-foreground/20"
              title={theaterMode ? "Compact view" : "Wide watch screen"}
            >
              {theaterMode ? (
                <Minimize2 className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
              )}
              {theaterMode ? "Compact" : "Wide"}
            </button>
          )}
          {drama.episodes && drama.episodes > 1 && onSelectEpisode && (
            <>
              <button
                type="button"
                disabled={selectedEpisode <= 1}
                onClick={() => {
                  setWatchScreenOpen(true);
                  onSelectEpisode(selectedEpisode - 1);
                }}
                className="rounded bg-ink-foreground/10 px-2.5 py-1 font-medium disabled:opacity-35"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={selectedEpisode >= drama.episodes}
                onClick={() => {
                  setWatchScreenOpen(true);
                  onSelectEpisode(selectedEpisode + 1);
                }}
                className="rounded bg-ink-foreground/10 px-2.5 py-1 font-medium disabled:opacity-35"
              >
                Next
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
