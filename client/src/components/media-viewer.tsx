import { useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

interface MediaItem {
  type: "image" | "video" | "youtube" | "vimeo";
  url: string;
  thumbnail: string;
}

interface MediaViewerProps {
  media: MediaItem;
  alt: string;
  className?: string;
}

export default function MediaViewer({
  media,
  alt,
  className = "",
}: MediaViewerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Reset state when media changes
  useEffect(() => {
    setIsPlaying(false);
    setIsMuted(false);
  }, [media.url]);

  const handleVideoPlay = (video: HTMLVideoElement) => {
    setIsPlaying(true);
    video.play().catch((error) => {
      console.error("Error playing video:", error);
      setIsPlaying(false);
    });
  };

  const handleVideoPause = (video: HTMLVideoElement) => {
    setIsPlaying(false);
    video.pause();
  };

  const toggleMute = (video: HTMLVideoElement) => {
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  if (media.type === "image") {
    return (
      <img
        src={media.url}
        alt={alt}
        className={`w-full h-full object-contain ${className}`}
      />
    );
  }

  if (media.type === "video") {
    const lowerUrl = media.url.toLowerCase();
    const inferredType = lowerUrl.endsWith(".webm")
      ? "video/webm"
      : lowerUrl.endsWith(".ogg")
        ? "video/ogg"
        : "video/mp4";
    return (
      <div className={`relative w-full h-full ${className}`}>
        <video
          className="w-full h-full object-contain"
          poster={media.thumbnail}
          controls={false}
          muted={isMuted}
          preload="metadata"
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={(e) => console.error("Video error:", e)}
        >
          <source src={media.url} type={inferredType} />
          Your browser does not support the video tag.
        </video>

        {/* Video Controls Overlay */}
        <div className="absolute inset-0 flex items-center justify-center group">
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Play/Pause Button */}
          <button
            onClick={(e) => {
              const video = e.currentTarget.parentElement?.querySelector(
                "video",
              ) as HTMLVideoElement;
              if (video) {
                if (isPlaying) {
                  handleVideoPause(video);
                } else {
                  handleVideoPlay(video);
                }
              }
            }}
            className="w-16 h-16 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center text-white transition-all z-10"
            data-testid="video-play-button"
          >
            {isPlaying ? (
              <Pause size={24} />
            ) : (
              <Play size={24} className="ml-1" />
            )}
          </button>

          {/* Mute Button */}
          <button
            onClick={(e) => {
              const video = e.currentTarget.parentElement?.querySelector(
                "video",
              ) as HTMLVideoElement;
              if (video) {
                toggleMute(video);
              }
            }}
            className="absolute bottom-4 right-4 w-10 h-10 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100"
            data-testid="video-mute-button"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </div>
    );
  }

  if (media.type === "youtube") {
    const videoId = media.url.includes("embed/")
      ? media.url.split("embed/")[1]?.split("?")[0]
      : media.url.split("v=")[1]?.split("&")[0];

    if (!videoId) {
      return (
        <div
          className={`relative w-full h-full ${className} flex items-center justify-center bg-gray-100`}
        >
          <p className="text-gray-500">Invalid YouTube URL</p>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-full ${className}`}>
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
          title={alt}
          className="w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (media.type === "vimeo") {
    const videoId = media.url.split("/").pop()?.split("?")[0];

    if (!videoId) {
      return (
        <div
          className={`relative w-full h-full ${className} flex items-center justify-center bg-gray-100`}
        >
          <p className="text-gray-500">Invalid Vimeo URL</p>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-full ${className}`}>
        <iframe
          src={`https://player.vimeo.com/video/${videoId}?title=0&byline=0&portrait=0`}
          title={alt}
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return null;
}
