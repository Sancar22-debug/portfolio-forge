"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"

interface OrbitalClockProps {
  timezone?: string;
  label?: string;
}

export function OrbitalClock({ timezone = "Asia/Bishkek", label = "Bishkek, Kyrgyzstan" }: OrbitalClockProps) {
  const [time, setTime] = useState(new Date())
  const [isHovered, setIsHovered] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)
    setMousePos({ x: x * 8, y: y * 8 })
  }

  // Get time in specified timezone
  const getTimeInTimezone = () => {
    return new Date(time.toLocaleString("en-US", { timeZone: timezone }))
  }

  const tzTime = getTimeInTimezone()
  const seconds = tzTime.getSeconds() + tzTime.getMilliseconds() / 1000
  const minutes = tzTime.getMinutes() + seconds / 60
  const hours = (tzTime.getHours() % 12) + minutes / 60

  const secondDeg = seconds * 6
  const minuteDeg = minutes * 6
  const hourDeg = hours * 30

  const formatTime = () => {
    return tzTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDate = () => {
    return tzTime.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={containerRef}
        className="relative w-32 h-32 flex items-center justify-center cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false)
          setMousePos({ x: 0, y: 0 })
        }}
        onMouseMove={handleMouseMove}
        style={{
          perspective: "600px",
        }}
      >
        {/* Main clock container */}
        <div
          className="relative w-full h-full transition-transform duration-300 ease-out"
          style={{
            transform: isHovered
              ? `rotateX(${-mousePos.y}deg) rotateY(${mousePos.x}deg) scale(1.05)`
              : "rotateX(0deg) rotateY(0deg) scale(1)",
          }}
        >
          {/* Outer glow ring */}
          <div
            className={`absolute inset-0 rounded-full transition-opacity duration-500 ${
              isHovered ? "opacity-100" : "opacity-50"
            }`}
            style={{
              background:
                "conic-gradient(from 0deg, transparent, rgba(99, 102, 241, 0.3), transparent, rgba(236, 72, 153, 0.3), transparent)",
              animation: "orbit 8s linear infinite",
            }}
          />

          {/* Clock face */}
          <div
            className="absolute inset-1 rounded-full bg-card/80 backdrop-blur-sm border border-border/50 flex items-center justify-center"
            style={{
              boxShadow: isHovered
                ? "inset 0 0 30px rgba(99, 102, 241, 0.1), 0 0 40px rgba(99, 102, 241, 0.1)"
                : "inset 0 0 20px rgba(0, 0, 0, 0.3)",
            }}
          >
            {/* Inner subtle ring */}
            <div
              className="absolute rounded-full border border-border/30"
              style={{
                width: "85%",
                height: "85%",
              }}
            />

            {/* Hour markers */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = i * 30
              const isActive = Math.floor(hours) === i || Math.floor(hours) === i + 12
              const rad = (angle - 90) * (Math.PI / 180)
              const x = 50 + 38 * Math.cos(rad)
              const y = 50 + 38 * Math.sin(rad)

              return (
                <div
                  key={i}
                  className={`absolute w-1 h-1 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-primary scale-150"
                      : isHovered
                        ? "bg-muted-foreground/80"
                        : "bg-muted-foreground/50"
                  }`}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              )
            })}

            {/* Hour hand */}
            <div
              className="absolute w-0.5 h-5 bg-foreground rounded-full origin-bottom"
              style={{
                bottom: "50%",
                left: "calc(50% - 1px)",
                transform: `rotate(${hourDeg}deg)`,
                boxShadow: isHovered ? "0 0 10px rgba(99, 102, 241, 0.5)" : "none",
              }}
            />

            {/* Minute hand */}
            <div
              className="absolute w-0.5 h-7 bg-muted-foreground rounded-full origin-bottom"
              style={{
                bottom: "50%",
                left: "calc(50% - 0.5px)",
                transform: `rotate(${minuteDeg}deg)`,
              }}
            />

            {/* Second hand */}
            <div
              className="absolute w-px h-8 bg-primary rounded-full origin-bottom"
              style={{
                bottom: "50%",
                left: "50%",
                transform: `rotate(${secondDeg}deg)`,
                boxShadow: "0 0 8px rgba(99, 102, 241, 0.8)",
              }}
            />

            {/* Center dot */}
            <div
              className={`absolute w-2 h-2 rounded-full transition-all duration-300 ${
                isHovered ? "bg-primary scale-125" : "bg-foreground"
              }`}
              style={{
                boxShadow: isHovered ? "0 0 10px rgba(99, 102, 241, 0.8)" : "none",
              }}
            />
          </div>
        </div>
      </div>

      {/* Time display */}
      <div className="text-center">
        <div className="text-2xl font-mono font-semibold text-foreground">{formatTime()}</div>
        <div className="text-sm text-muted-foreground mt-1">{label}</div>
        <div className="text-xs text-muted-foreground/70">{formatDate()}</div>
      </div>

      <style>{`
        @keyframes orbit {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  )
}
