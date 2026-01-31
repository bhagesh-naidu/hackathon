import React from 'react';
import { Flame, Trophy, Zap, Star } from 'lucide-react';
import { cn } from "@/lib/utils";

export function StreakBadge({ count, type = "study", size = "default", className }) {
  const icons = {
    study: Flame,
    quiz: Zap,
    challenge: Star,
    formula: Trophy
  };

  const colors = {
    study: "from-orange-500 to-red-500",
    quiz: "from-blue-500 to-purple-500",
    challenge: "from-yellow-500 to-orange-500",
    formula: "from-emerald-500 to-teal-500"
  };

  const Icon = icons[type] || Flame;
  const sizeClasses = {
    sm: "px-2 py-1 text-xs gap-1",
    default: "px-3 py-1.5 text-sm gap-1.5",
    lg: "px-4 py-2 text-base gap-2"
  };

  const iconSizes = {
    sm: "h-3 w-3",
    default: "h-4 w-4",
    lg: "h-5 w-5"
  };

  return (
    <div className={cn(
      "inline-flex items-center rounded-full bg-gradient-to-r text-white font-semibold",
      colors[type],
      sizeClasses[size],
      className
    )}>
      <Icon className={cn(iconSizes[size], "animate-pulse")} />
      <span>{count}</span>
    </div>
  );
}

export default StreakBadge;