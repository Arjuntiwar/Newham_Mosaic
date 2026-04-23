"use client";

import { cn } from "@/lib/utils";

interface MosaicGridProps {
  className?: string;
  variant?: "hero" | "section" | "background";
}

export function MosaicGrid({ className, variant = "section" }: MosaicGridProps) {
  const colors = [
    "bg-primary/20",
    "bg-secondary/20",
    "bg-accent/20",
    "bg-primary/10",
    "bg-secondary/10",
    "bg-accent/10",
    "bg-primary/30",
    "bg-secondary/30",
  ];

  const gridConfig = {
    hero: "grid-cols-8 md:grid-cols-12 gap-1",
    section: "grid-cols-6 md:grid-cols-8 gap-1.5",
    background: "grid-cols-10 md:grid-cols-16 gap-0.5",
  };

  const tileCount = {
    hero: 24,
    section: 16,
    background: 32,
  };

  return (
    <div
      className={cn(
        "grid opacity-60",
        gridConfig[variant],
        className
      )}
      aria-hidden="true"
    >
      {[...Array(tileCount[variant])].map((_, i) => (
        <div
          key={i}
          className={cn(
            "aspect-square rounded-sm transition-all duration-500",
            colors[i % colors.length],
            "hover:opacity-80"
          )}
          style={{
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}
    </div>
  );
}

export function MosaicPattern({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -left-20 top-1/2 h-64 w-64 rounded-full bg-secondary/5 blur-3xl" />
      <div className="absolute -bottom-20 right-1/3 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
    </div>
  );
}
