"use client";
import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Github, Loader2, ExternalLink, Globe, RefreshCw } from "lucide-react";

export interface MediaItem {
    src: string;
    title: string;
    description?: string;
    type?: "image" | "video" | "website";
    websiteUrl?: string;
    githubUrl?: string;
}

interface MediaLightboxProps {
    items: MediaItem[];
    currentIndex: number;
    isOpen: boolean;
    onClose: () => void;
    onNavigate: (index: number) => void;
}

export function MediaLightbox({
    items,
    currentIndex,
    isOpen,
    onClose,
    onNavigate,
}: MediaLightboxProps) {
    const [isMediaLoading, setIsMediaLoading] = useState(true);
    const [iframeKey, setIframeKey] = useState(0);
    const currentItem = items[currentIndex];

    // Reset loading state when navigating
    useEffect(() => {
        setIsMediaLoading(true);
        setIframeKey(0);
    }, [currentIndex]);

    const handleRefresh = useCallback(() => {
        setIsMediaLoading(true);
        setIframeKey((prev) => prev + 1);
    }, []);

    const handlePrevious = useCallback(() => {
        const newIndex = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
        onNavigate(newIndex);
    }, [currentIndex, items.length, onNavigate]);

    const handleNext = useCallback(() => {
        const newIndex = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
        onNavigate(newIndex);
    }, [currentIndex, items.length, onNavigate]);

    // Handle keyboard navigation
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            switch (e.key) {
                case "Escape":
                    onClose();
                    break;
                case "ArrowLeft":
                    handlePrevious();
                    break;
                case "ArrowRight":
                    handleNext();
                    break;
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose, handlePrevious, handleNext]);

    // Determine if current item is a video or website
    const isVideo = currentItem?.type === "video" ||
        currentItem?.src?.match(/\.(mp4|webm|mov|avi)$/i);
    const isWebsite = currentItem?.type === "website" || !!currentItem?.websiteUrl;

    return (
        <AnimatePresence>
            {isOpen && currentItem && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-50 flex items-center justify-center"
                    onClick={onClose}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

                    {/* Content Container */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="relative z-10 w-full max-w-6xl mx-4 max-h-[90vh] flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors z-20"
                            aria-label="Close lightbox"
                        >
                            <X size={28} />
                        </button>

                        {/* Media Display */}
                        <div className="relative rounded-2xl overflow-hidden bg-card/50 border border-white/10 shadow-2xl">
                            {/* Loading indicator */}
                            {isMediaLoading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-card/80 z-10">
                                    <div className="flex flex-col items-center gap-3">
                                        <Loader2 className="w-10 h-10 text-primary animate-spin" />
                                        <span className="text-sm text-muted-foreground">Loading...</span>
                                    </div>
                                </div>
                            )}

                            {isWebsite ? (
                                <div className="flex flex-col bg-card w-full h-[60vh] md:h-[65vh] transition-opacity duration-300">
                                    {/* Browser top bar */}
                                    <div className="bg-black/40 border-b border-white/10 px-4 py-3 flex items-center justify-between gap-4 select-none">
                                        <div className="flex items-center gap-3">
                                            {/* macOS styled window controls */}
                                            <div className="flex gap-1.5 shrink-0">
                                                <span className="w-3 h-3 rounded-full bg-[#ff5f56] opacity-80" />
                                                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] opacity-80" />
                                                <span className="w-3 h-3 rounded-full bg-[#27c93f] opacity-80" />
                                            </div>
                                            {/* Browser navigation controls */}
                                            <div className="hidden sm:flex items-center gap-2 ml-2 text-muted-foreground">
                                                <button disabled className="p-1 hover:text-white opacity-30 cursor-not-allowed transition-colors">
                                                    <ChevronLeft size={16} />
                                                </button>
                                                <button disabled className="p-1 hover:text-white opacity-30 cursor-not-allowed transition-colors">
                                                    <ChevronRight size={16} />
                                                </button>
                                                <button onClick={handleRefresh} className="p-1 hover:text-white transition-colors" title="Reload Page">
                                                    <RefreshCw size={14} className={isMediaLoading ? "animate-spin" : ""} />
                                                </button>
                                            </div>
                                        </div>
                                        {/* URL Bar */}
                                        <div className="flex-1 max-w-md bg-black/50 border border-white/10 rounded-lg py-1.5 px-3 flex items-center justify-center gap-2 text-xs md:text-sm text-muted-foreground mx-auto">
                                            <Globe size={14} className="text-emerald-400 shrink-0" />
                                            <span className="truncate text-white/70 font-mono tracking-wide">{currentItem.websiteUrl}</span>
                                        </div>
                                        {/* Link Button */}
                                        <div className="shrink-0 flex items-center">
                                            <a
                                                href={currentItem.websiteUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-1.5 text-muted-foreground hover:text-white hover:bg-white/5 rounded-md transition-all duration-200"
                                                title="Open in new tab"
                                            >
                                                <ExternalLink size={16} />
                                            </a>
                                        </div>
                                    </div>
                                    {/* Iframe Content */}
                                    <div className="flex-1 w-full bg-white relative">
                                        <iframe
                                            key={`${currentItem.websiteUrl}-${iframeKey}`}
                                            src={currentItem.websiteUrl}
                                            className={`w-full h-full border-0 transition-opacity duration-300 ${isMediaLoading ? 'opacity-0' : 'opacity-100'}`}
                                            onLoad={() => setIsMediaLoading(false)}
                                        />
                                    </div>
                                </div>
                            ) : isVideo ? (
                                <video
                                    key={currentItem.src}
                                    src={currentItem.src}
                                    controls
                                    autoPlay
                                    preload="metadata"
                                    className={`w-full max-h-[70vh] object-contain bg-black transition-opacity duration-300 ${isMediaLoading ? 'opacity-0' : 'opacity-100'}`}
                                    onCanPlay={() => setIsMediaLoading(false)}
                                    onLoadedData={() => setIsMediaLoading(false)}
                                >
                                    Your browser does not support the video tag.
                                </video>
                            ) : (
                                <img
                                    src={currentItem.src}
                                    alt={currentItem.title}
                                    className={`w-full max-h-[70vh] object-contain transition-opacity duration-300 ${isMediaLoading ? 'opacity-0' : 'opacity-100'}`}
                                    onLoad={() => setIsMediaLoading(false)}
                                    loading="eager"
                                    decoding="async"
                                />
                            )}

                            {/* Navigation Arrows */}
                            {items.length > 1 && (
                                <>
                                    <button
                                        onClick={handlePrevious}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-white/80 hover:text-white hover:bg-black/70 transition-all z-20"
                                        aria-label="Previous item"
                                    >
                                        <ChevronLeft size={24} />
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-white/80 hover:text-white hover:bg-black/70 transition-all z-20"
                                        aria-label="Next item"
                                    >
                                        <ChevronRight size={24} />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Info Section */}
                        <div className="mt-4 text-center">
                            <h3 className="text-xl md:text-2xl font-display font-bold text-white">
                                {currentItem.title}
                            </h3>
                            {currentItem.description && (
                                <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                    {currentItem.description}
                                </p>
                            )}
                            {/* Actions Buttons */}
                            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                                {currentItem.githubUrl && (
                                    <a
                                        href={currentItem.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all duration-200"
                                    >
                                        <Github className="w-5 h-5" />
                                        <span>View on GitHub</span>
                                    </a>
                                )}
                                {currentItem.websiteUrl && (
                                    <a
                                        href={currentItem.websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/95 hover:scale-105 transition-all duration-200 animate-pulse-slow"
                                    >
                                        <ExternalLink className="w-5 h-5" />
                                        <span>Launch Live Website</span>
                                    </a>
                                )}
                            </div>
                            {/* Pagination indicator */}
                            {items.length > 1 && (
                                <div className="mt-4 flex items-center justify-center gap-2">
                                    {items.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => onNavigate(index)}
                                            className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                                                ? "bg-primary w-6"
                                                : "bg-white/30 hover:bg-white/50"
                                                }`}
                                            aria-label={`Go to item ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// Hook for managing lightbox state
export function useLightbox(items: MediaItem[]) {
    const [isOpen, setIsOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Reset index when items change or ensure it's within bounds
    useEffect(() => {
        if (currentIndex >= items.length) {
            setCurrentIndex(Math.max(0, items.length - 1));
        }
    }, [items.length, currentIndex]);

    const openLightbox = (index: number) => {
        // Validate index is within bounds
        if (index >= 0 && index < items.length) {
            setCurrentIndex(index);
            setIsOpen(true);
        }
    };

    const closeLightbox = () => {
        setIsOpen(false);
    };

    const navigateTo = (index: number) => {
        // Validate index is within bounds
        if (index >= 0 && index < items.length) {
            setCurrentIndex(index);
        }
    };

    return {
        isOpen,
        currentIndex,
        openLightbox,
        closeLightbox,
        navigateTo,
    };
}

