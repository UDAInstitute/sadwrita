"use client";

import { useRef, useState, type ChangeEvent, type SyntheticEvent } from "react";

type ArticleAudioPlayerProps = {
  audioUrl: string;
  title: string;
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "--:--";
  const totalSeconds = Math.floor(seconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;
  const clock = `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  return hours > 0 ? `${hours}:${clock}` : clock;
}

export default function ArticleAudioPlayer({
  audioUrl,
  title,
}: ArticleAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  const handlePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setError("");
      } catch (playError) {
        console.error(`Unable to play article audio for "${title}".`, playError);
        setError("Audio could not be played. Please try again.");
      }
    } else {
      audio.pause();
    }
  };

  const handleMetadata = (event: SyntheticEvent<HTMLAudioElement>) => {
    const nextDuration = event.currentTarget.duration;
    if (Number.isFinite(nextDuration)) setDuration(nextDuration);
  };

  const handleTimeUpdate = (event: SyntheticEvent<HTMLAudioElement>) => {
    setCurrentTime(event.currentTarget.currentTime);
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextTime = event.currentTarget.valueAsNumber;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleAudioError = (event: SyntheticEvent<HTMLAudioElement>) => {
    console.error(
      `Unable to load article audio for "${title}".`,
      event.currentTarget.error,
    );
    setError("Audio could not be loaded. Please try again later.");
  };

  return (
    <div className="mt-5 border-y border-archive-border py-4 text-left">
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="metadata"
        aria-label={`Audio narration: ${title}`}
        onLoadedMetadata={handleMetadata}
        onDurationChange={handleMetadata}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={handleAudioError}
      >
        Your browser does not support audio playback.
      </audio>
      <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          onClick={handlePlayPause}
          aria-label={`${isPlaying ? "Pause" : "Play"} audio narration`}
          className="inline-flex min-h-11 items-center border-b border-archive-border px-1 text-[9px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-55"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
        <div className="flex min-w-[180px] flex-1 items-center gap-3">
          <time className="shrink-0 font-mono text-[10px] tabular-nums text-archive-muted">
            {formatTime(currentTime)}
          </time>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="1"
            value={Math.min(currentTime, duration)}
            onChange={handleSeek}
            disabled={!duration}
            aria-label="Seek in audio narration"
            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
            className="h-5 min-w-0 flex-1 cursor-pointer accent-current disabled:cursor-not-allowed"
          />
          <time className="shrink-0 font-mono text-[10px] tabular-nums text-archive-muted">
            {formatTime(duration)}
          </time>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-3 font-mono text-[10px] text-archive-muted">
          {error}
        </p>
      )}
    </div>
  );
}
