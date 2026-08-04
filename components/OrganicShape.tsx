"use client";

import { motion, useReducedMotion } from "motion/react";

type OrganicShapeProps = {
  color?: "gold" | "walnut" | "green";
  className?: string;
  size?: number;
};

const colorMap = {
  gold: "var(--gold)",
  walnut: "var(--walnut)",
  green: "var(--green)",
};

export default function OrganicShape({ color = "gold", className = "", size = 480 }: OrganicShapeProps) {
  const fill = colorMap[color];
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`pointer-events-none select-none blur-3xl ${className}`}
      style={{ width: size, height: size }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{
        opacity: 0.16,
        scale: 1,
        y: reduceMotion ? 0 : [0, -14, 0],
      }}
      transition={{
        opacity: { duration: 1, ease: "easeOut" },
        scale: { duration: 1, ease: "easeOut" },
        y: reduceMotion ? undefined : { duration: 14, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path
          fill={fill}
          d="M45.7,-58.6C58.4,-49.5,67.4,-34.4,71.2,-17.9C75,-1.5,73.6,16.3,65.9,30.8C58.2,45.2,44.2,56.2,28.5,63.1C12.9,70,-4.4,72.8,-20.7,68.9C-37,65,-52.3,54.4,-61.8,39.9C-71.3,25.4,-75,7,-71.6,-9.5C-68.2,-26,-57.7,-40.7,-44.3,-50C-30.9,-59.3,-15.5,-63.3,1.2,-64.8C17.8,-66.3,33.1,-67.7,45.7,-58.6Z"
          transform="translate(100 100)"
        />
      </svg>
    </motion.div>
  );
}
