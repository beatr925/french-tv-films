import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { AlertCircle, Film, Play } from "lucide-react";
import type { Drama, EpisodeSource } from "@/lib/drama-types";
import { getEpisodeStream } from "@/lib/dramas.functions";

type DramaWatchPanelProps = {
  drama: Drama;
  selectedEpisode?: number;
  onSelectEpisode?: (episode: number) => void;
};

export function DramaWatchPanel({
  drama,
  selectedEpisode = 1,
  onSelectEpisode,
}: DramaWatchPanelProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [source, setSource] = useState<EpisodeSource | null>(null);
  const [loadingStream, setLoadingStream] = useState(false);
  const [streamError, setStreamError] = useState<string | null>(null);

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
            "No active stream URL returned by upstream source for this episode yet.",
          );
        }
      })
      .catch(() => {
        if (cancelled) return;
        setSource(null);
        setStreamError("Unable to load episode stream right now.");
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

    if (source.format === "hls" && Hls.isSupported()) {
      hls = new Hls({ enableWorker: true });
      hls.loadSource(source.url);
      hls.attachMedia(video);
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          setStreamError("HLS playback failed. Try another episode or refresh.");
        }
      });
    } else {
      video.src = source.url;
    }

    return () => {
      hls?.destroy();
    };
  }, [source]);

  return (
    <div id="watch-player" className="mx-auto w-full max-w-[340px] lg:mx-0">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink-foreground/5 shadow-2xl">
        {source?.url ? (
          <video
            ref={videoRef}
            key={`${drama.slug}-ep-${selectedEpisode}`}
            className="h-full w-full object-cover"
            poster={drama.poster}
            controls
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
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/85 to-transparent px-4 pb-4 pt-16 text-center">
              <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-ink-foreground/10 px-3 py-1.5 text-xs font-semibold text-ink-foreground backdrop-blur-md">
                {streamError ? (
                  <AlertCircle
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                ) : (
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {loadingStream
                  ? `Loading Episode ${selectedEpisode}...`
                  : (streamError ?? `Episode ${selectedEpisode} Ready`)}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-foreground/70">
                {streamError ?? "Select an episode below to start watching."}
              </p>
            </div>
          </>
        )}
      </div>

      {drama.episodes && drama.episodes > 1 && onSelectEpisode && (
        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-ink-foreground/60">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink-foreground/80">
            <Play className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Now viewing: Ep {selectedEpisode}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={selectedEpisode <= 1}
              onClick={() => onSelectEpisode(selectedEpisode - 1)}
              className="rounded bg-ink-foreground/10 px-2.5 py-1 font-medium disabled:opacity-35"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={selectedEpisode >= drama.episodes}
              onClick={() => onSelectEpisode(selectedEpisode + 1)}
              className="rounded bg-ink-foreground/10 px-2.5 py-1 font-medium disabled:opacity-35"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
