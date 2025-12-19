"use client";

import { useState, useRef, useEffect, use } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  SkipForward,
  SkipBack,
  Settings,
  Subtitles,
  ChevronLeft,
  ChevronRight,
  List,
} from "lucide-react";
import { dummyContents } from "@/lib/dummy-data";
import { cn, formatDuration } from "@/lib/utils";
import { usePlayerStore } from "@/store";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Demo video URL (Big Buck Bunny - open source)
const DEMO_VIDEO_URL = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export default function WatchPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const episodeNumber = parseInt(searchParams.get("ep") || "1");

  const content = dummyContents.find((c) => c.id === id);

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const { volume, muted, setVolume, setMuted } = usePlayerStore();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showEpisodeList, setShowEpisodeList] = useState(false);
  const [buffered, setBuffered] = useState(0);

  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  // Hide controls after inactivity
  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
      if (isPlaying) {
        controlsTimeoutRef.current = setTimeout(() => {
          setShowControls(false);
        }, 3000);
      }
    };

    const container = containerRef.current;
    container?.addEventListener("mousemove", handleMouseMove);

    return () => {
      container?.removeEventListener("mousemove", handleMouseMove);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!videoRef.current) return;

      switch (e.key) {
        case " ":
        case "k":
          e.preventDefault();
          togglePlay();
          break;
        case "f":
          toggleFullscreen();
          break;
        case "m":
          setMuted(!muted);
          break;
        case "ArrowRight":
          videoRef.current.currentTime += 10;
          break;
        case "ArrowLeft":
          videoRef.current.currentTime -= 10;
          break;
        case "ArrowUp":
          e.preventDefault();
          setVolume(Math.min(1, volume + 0.1));
          break;
        case "ArrowDown":
          e.preventDefault();
          setVolume(Math.max(0, volume - 0.1));
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [volume, muted, setVolume, setMuted]);

  // Sync volume with store
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      videoRef.current.muted = muted;
    }
  }, [volume, muted]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
      setIsFullscreen(false);
    } else {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      
      // Update buffered
      if (videoRef.current.buffered.length > 0) {
        setBuffered(videoRef.current.buffered.end(videoRef.current.buffered.length - 1));
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || !videoRef.current) return;

    const rect = progressRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = percent * duration;
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0 && muted) {
      setMuted(false);
    }
  };

  const skipIntro = () => {
    if (videoRef.current) {
      videoRef.current.currentTime += 90; // Skip 1.5 minutes
    }
  };

  const goToNextEpisode = () => {
    if (content?.type === "SERIES") {
      router.push(`/watch/${id}?ep=${episodeNumber + 1}`);
    }
  };

  const goToPrevEpisode = () => {
    if (content?.type === "SERIES" && episodeNumber > 1) {
      router.push(`/watch/${id}?ep=${episodeNumber - 1}`);
    }
  };

  if (!content) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white">Konten tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative bg-black min-h-screen flex items-center justify-center",
        !showControls && "cursor-none"
      )}
    >
      {/* Video */}
      <video
        ref={videoRef}
        src={DEMO_VIDEO_URL}
        className="w-full h-full max-h-screen object-contain"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onClick={togglePlay}
        playsInline
      />

      {/* Controls Overlay */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-300",
          showControls ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        {/* Top Gradient */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/80 to-transparent" />

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <Link
            href={`/content/${id}`}
            className="flex items-center gap-2 text-white hover:text-red-500 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
            <span className="font-medium">Kembali</span>
          </Link>

          <div className="text-center">
            <h1 className="text-white font-semibold">{content.title}</h1>
            {content.type === "SERIES" && (
              <p className="text-slate-400 text-sm">Episode {episodeNumber}</p>
            )}
          </div>

          <button
            onClick={() => setShowEpisodeList(!showEpisodeList)}
            className={cn(
              "p-2 rounded-full transition-colors",
              showEpisodeList ? "bg-red-600 text-white" : "text-white hover:bg-white/20"
            )}
          >
            <List className="w-5 h-5" />
          </button>
        </div>

        {/* Center Play/Pause */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={togglePlay}
            className="p-4 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-12 h-12 text-white" />
            ) : (
              <Play className="w-12 h-12 text-white fill-current" />
            )}
          </button>
        </div>

        {/* Skip Intro Button */}
        {currentTime > 5 && currentTime < 120 && (
          <button
            onClick={skipIntro}
            className="absolute right-4 bottom-32 px-6 py-2 bg-white/20 hover:bg-white/30 text-white font-semibold rounded border border-white/50 transition-colors"
          >
            Lewati Intro
          </button>
        )}

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
          {/* Progress Bar */}
          <div
            ref={progressRef}
            className="relative h-1 bg-slate-600 rounded-full cursor-pointer group"
            onClick={handleProgressClick}
          >
            {/* Buffered */}
            <div
              className="absolute h-full bg-slate-500 rounded-full"
              style={{ width: `${(buffered / duration) * 100}%` }}
            />
            {/* Progress */}
            <div
              className="absolute h-full bg-red-600 rounded-full"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
            {/* Thumb */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `calc(${(currentTime / duration) * 100}% - 6px)` }}
            />
          </div>

          {/* Controls Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Play/Pause */}
              <button onClick={togglePlay} className="text-white hover:text-red-500 transition-colors">
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current" />}
              </button>

              {/* Previous/Next Episode */}
              {content.type === "SERIES" && (
                <>
                  <button
                    onClick={goToPrevEpisode}
                    disabled={episodeNumber <= 1}
                    className="text-white hover:text-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>
                  <button
                    onClick={goToNextEpisode}
                    className="text-white hover:text-red-500 transition-colors"
                  >
                    <SkipForward className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Volume */}
              <div className="flex items-center gap-2 group">
                <button
                  onClick={() => setMuted(!muted)}
                  className="text-white hover:text-red-500 transition-colors"
                >
                  {muted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={muted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1 bg-slate-600 rounded-full appearance-none cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
                />
              </div>

              {/* Time */}
              <span className="text-white text-sm">
                {formatDuration(Math.floor(currentTime))} / {formatDuration(Math.floor(duration))}
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Subtitles */}
              <button className="text-white hover:text-red-500 transition-colors">
                <Subtitles className="w-5 h-5" />
              </button>

              {/* Settings */}
              <button className="text-white hover:text-red-500 transition-colors">
                <Settings className="w-5 h-5" />
              </button>

              {/* Fullscreen */}
              <button
                onClick={toggleFullscreen}
                className="text-white hover:text-red-500 transition-colors"
              >
                {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Episode List Panel */}
      {showEpisodeList && content.type === "SERIES" && (
        <div className="absolute top-0 right-0 bottom-0 w-80 bg-slate-900/95 backdrop-blur overflow-y-auto">
          <div className="p-4 border-b border-slate-700 sticky top-0 bg-slate-900">
            <h2 className="text-white font-semibold">Daftar Episode</h2>
          </div>
          <div className="p-2">
            {Array.from({ length: 12 }, (_, i) => (
              <button
                key={i}
                onClick={() => {
                  router.push(`/watch/${id}?ep=${i + 1}`);
                  setShowEpisodeList(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors",
                  episodeNumber === i + 1
                    ? "bg-red-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                )}
              >
                <span className="text-2xl font-bold opacity-50">{i + 1}</span>
                <div>
                  <p className="font-medium">Episode {i + 1}</p>
                  <p className="text-sm opacity-70">24 menit</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
