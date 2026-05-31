"use client";
import { IconArrowNarrowRight, IconArrowNarrowLeft } from "@tabler/icons-react";
import { useState, useRef, useEffect } from "react";
import { Play, Github, ExternalLink, Loader2 } from "lucide-react";

interface SlideData {
  title: string;
  subtitle?: string;
  src: string;
  type?: "image" | "video" | "website";
  websiteUrl?: string;
  githubUrl?: string;
}

interface ProjectCarouselProps {
  slides: SlideData[];
  onSlideClick?: (index: number) => void;
}

export function ProjectCarousel({ slides, onSlideClick }: ProjectCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [iframeLoading, setIframeLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalSlides = slides.length;

  // Navigation with loop
  const goToPrevious = () => {
    setCurrent(current === 0 ? totalSlides - 1 : current - 1);
  };

  const goToNext = () => {
    setCurrent(current === totalSlides - 1 ? 0 : current + 1);
  };

  const goToSlide = (index: number) => {
    setCurrent(index);
  };

  // Handle click on slide
  const handleSlideClick = (index: number) => {
    if (index === current && onSlideClick) {
      onSlideClick(index);
    } else {
      goToSlide(index);
    }
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setDragOffset(0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    setDragOffset(diff);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    // If dragged more than 100px, change slide
    if (dragOffset > 100) {
      goToPrevious();
    } else if (dragOffset < -100) {
      goToNext();
    }
    setDragOffset(0);
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      setDragOffset(0);
    }
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const diff = e.touches[0].clientX - startX;
    setDragOffset(diff);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (dragOffset > 100) {
      goToPrevious();
    } else if (dragOffset < -100) {
      goToNext();
    }
    setDragOffset(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [current]);

  useEffect(() => {
    setIframeLoading(true);
  }, [current]);

  const currentSlide = slides[current];
  const isVideo = currentSlide?.type === "video" || currentSlide?.src?.match(/\.(mp4|webm|mov|avi)$/i);

  return (
    <div className="relative w-full">
      {/* Main carousel container */}
      <div
        ref={containerRef}
        className="relative w-full max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={() => handleSlideClick(current)}
      >
        {/* Slides track - width is total slides * 100% */}
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{
            width: `${totalSlides * 100}%`,
            transform: `translateX(calc(-${current * (100 / totalSlides)}% + ${isDragging ? dragOffset : 0}px))`,
            transitionDuration: isDragging ? "0ms" : "500ms",
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="h-full relative"
              style={{ width: `${100 / totalSlides}%` }}
            >
              {slide.type === "website" ? (
                index === current ? (
                  <div className="w-full h-full relative">
                    {iframeLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0d0f14]/80 backdrop-blur-sm z-10">
                        <div className="flex flex-col items-center gap-3">
                          <Loader2 className="w-8 h-8 text-primary animate-spin" />
                          <span className="text-xs text-muted-foreground font-medium">Loading live website...</span>
                        </div>
                      </div>
                    )}
                    <iframe
                      src={slide.websiteUrl}
                      className="w-full h-full border-0 pointer-events-none bg-white transition-opacity duration-300"
                      onLoad={() => setIframeLoading(false)}
                      title={slide.title}
                    />
                  </div>
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                    draggable={false}
                    loading="lazy"
                  />
                )
              ) : slide.type === "video" || slide.src?.match(/\.(mp4|webm|mov|avi)$/i) ? (
                <>
                  <video
                    src={slide.src}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    playsInline
                    autoPlay={index === current}
                    preload={index === current || index === current + 1 || index === current - 1 ? "metadata" : "none"}
                  />
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-20 h-20 rounded-full bg-black/60 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                      <Play className="w-10 h-10 text-white ml-1" fill="white" />
                    </div>
                  </div>
                </>
              ) : (
                <img
                  src={slide.src}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  draggable={false}
                  loading={index === current || index === current + 1 || index === current - 1 ? "eager" : "lazy"}
                  decoding="async"
                />
              )}

              {/* Gradient overlay for text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Title overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <div className="flex items-start justify-between gap-3 md:gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg md:text-2xl lg:text-3xl font-display font-bold text-white truncate">
                      {slide.title}
                    </h3>
                    {slide.subtitle && (
                      <p className="text-white/70 mt-1 text-sm md:text-base truncate">{slide.subtitle}</p>
                    )}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {slide.githubUrl && (
                      <a
                        href={slide.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:scale-110 transition-all duration-200"
                        title="View on GitHub"
                      >
                        <Github className="w-4 h-4 md:w-5 md:h-5" />
                      </a>
                    )}
                    {slide.websiteUrl && (
                      <a
                        href={slide.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary/80 backdrop-blur-sm border border-primary/30 text-white hover:bg-primary hover:scale-110 transition-all duration-200"
                        title="Visit Live Website"
                      >
                        <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation buttons - on the sides */}
      <button
        onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white/80 hover:text-white hover:bg-black/70 transition-all z-10"
        aria-label="Previous slide"
      >
        <IconArrowNarrowLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); goToNext(); }}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white/80 hover:text-white hover:bg-black/70 transition-all z-10"
        aria-label="Next slide"
      >
        <IconArrowNarrowRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Pagination dots */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${index === current
              ? "w-8 bg-primary"
              : "w-2 bg-white/30 hover:bg-white/50"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="text-center mt-2 text-sm text-muted-foreground">
        {current + 1} / {totalSlides}
      </div>
    </div>
  );
}
