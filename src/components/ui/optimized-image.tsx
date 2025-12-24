"use client";
import { useState, useRef, useEffect } from "react";

interface OptimizedImageProps {
    src: string;
    alt: string;
    className?: string;
    draggable?: boolean;
    priority?: boolean;
    onLoad?: () => void;
}

export function OptimizedImage({
    src,
    alt,
    className = "",
    draggable = false,
    priority = false,
    onLoad,
}: OptimizedImageProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isInView, setIsInView] = useState(priority);
    const imgRef = useRef<HTMLDivElement>(null);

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
                rootMargin: "100px", // Start loading 100px before visible
                threshold: 0.01,
            }
        );

        if (imgRef.current) {
            observer.observe(imgRef.current);
        }

        return () => observer.disconnect();
    }, [priority]);

    const handleLoad = () => {
        setIsLoaded(true);
        onLoad?.();
    };

    return (
        <div ref={imgRef} className={`relative overflow-hidden ${className}`}>
            {/* Shimmer loading skeleton */}
            {!isLoaded && (
                <div className="absolute inset-0 bg-card animate-shimmer">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent shimmer-wave" />
                </div>
            )}

            {/* Actual image - only render when in view */}
            {isInView && (
                <img
                    src={src}
                    alt={alt}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"
                        }`}
                    draggable={draggable}
                    onLoad={handleLoad}
                    loading={priority ? "eager" : "lazy"}
                    decoding="async"
                />
            )}
        </div>
    );
}
