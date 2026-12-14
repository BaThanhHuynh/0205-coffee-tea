"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface WordRevealHeadingProps {
  text: string;
  className?: string;
  baseDelay?: number;
  stagger?: number;
  spread?: boolean;
}

/** Smooth word-by-word masked rise reveal (y: 105% -> 0%) for page intro headings. */
export default function WordRevealHeading({
  text,
  className = "",
  baseDelay = 0.14,
  stagger = 0.04,
  spread = false,
}: WordRevealHeadingProps) {
  const words = text.split(" ");
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    if (!spread) {
      return <h1 className={className}>{text}</h1>;
    }
    return (
      <h1 aria-label={text} className={className}>
        <span
          aria-hidden="true"
          className="block menu-hero-heading-spread"
        >
          {words.map((word, idx) => (
            <React.Fragment key={`${word}-${idx}`}>
              <span className="inline-block">{word}</span>
              {idx < words.length - 1 ? " " : null}
            </React.Fragment>
          ))}
        </span>
      </h1>
    );
  }

  return (
    <h1 aria-label={text} className={className}>
      <span
        aria-hidden="true"
        className={spread ? "block menu-hero-heading-spread" : undefined}
      >
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="inline-block overflow-hidden align-bottom pt-[0.14em] pb-[0.12em] px-[0.06em] -my-[0.12em] -mx-[0.06em]">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.65,
                  delay: baseDelay + idx * stagger,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
            {idx < words.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </span>
    </h1>
  );
}
