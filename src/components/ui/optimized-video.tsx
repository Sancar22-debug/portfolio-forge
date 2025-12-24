"use client";
import { useState, useRef, useEffect } from "react";
import { Play } from "lucide-react";

interface OptimizedVideoProps {
    src: string;
    className?: string;
    autoPlay?: boolean;
    muted?: boolean;
    loop?: boolean;
    playsInline?: boolean;
    showPlayButton?: boolean;
    priority?: boolean;
    onLoad?: () => void;
}

export function OptimizedVideo({
    src,
    className = "",
    autoPlay = false,
    muted = true,
    loop = true,
    playsInline = true,
    showPlayButton = true,
    priority = false,
    onLoad,
}: OptimizedVideoProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isInView, setIsInView] = useState(priority);
    const [hasStartedPlaying, setHasStartedPlaying] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    // Intersection Observer for lazy loading
    useEffect(() => {
        if (priority) {
            setIsInView(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            {
                rootMargin: "200px", // Start loading videos earlier (200px before visible)
                threshold: 0.01,
            }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, [priority]);

    // Auto-play when video comes into view and autoPlay is true
    useEffect(() => {
        if (!videoRef.current || !isInView || !autoPlay) return;

        const playObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && videoRef.current) {
                    videoRef.current.play().catch(() => {
                        // Ignore autoplay errors (browser restrictions)
                    });
                    setHasStartedPlaying(true);
                } else if (videoRef.current) {
                    videoRef.current.pause();
                }
            },
            {
                threshold: 0.5, // Play when 50% visible
            }
        );

        if (containerRef.current) {
            playObserver.observe(containerRef.current);
        }

        return () => playObserver.disconnect();
    }, [isInView, autoPlay]);

    const handleLoadedData = () => {
        setIsLoaded(true);
        onLoad?.();
    };

    const handleCanPlay = () => {
        setIsLoaded(true);
    };

    return (
        <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
            {/* Shimmer loading skeleton */}
            {!isLoaded && (
                <div className="absolute inset-0 bg-card animate-shimmer z-10">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent shimmer-wave" />
                    {/* Loading indicator */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        </div>
                    </div>
                </div>
            )}

            {/* Actual video - only render when in view */}
            {isInView && (
                <video
                    ref={videoRef}
                    src={src}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"
                        }`}
                    muted={muted}
                    loop={loop}
                    playsInline={playsInline}
                    preload="metadata" // Only load metadata initially for faster page load
                    onLoadedData={handleLoadedData}
                    onCanPlay={handleCanPlay}
                />
            )}

            {/* Play button overlay - shown when loaded and showPlayButton is true */}
            {isLoaded && showPlayButton && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-20 h-20 rounded-full bg-black/60 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                        <Play className="w-10 h-10 text-white ml-1" fill="white" />
                    </div>
                </div>
            )}
        </div>
    );
}
