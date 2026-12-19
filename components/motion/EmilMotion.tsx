"use client";

import React, { useEffect } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ChevronDown } from "lucide-react";

/**
 * Emil Kowalski Design Engineering motion curves & durations:
 * - Never animate from scale(0); start from 0.95+
 * - Strong ease-out curves for responsive feel
 * - Interruptible transitions & strict reduced-motion support
 */
export const EMIL_EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EMIL_EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EMIL_EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const EMIL_SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.75,
};

interface SpringMagnetDoodleProps {
  children: React.ReactNode;
  className?: string;
  depth?: number;
  rotateRange?: number;
  delay?: number;
}

/**
 * Framing doodle wrapper with spring-damped pointer parallax and gentle float.
 * Active only on fine pointers when motion is enabled.
 */
export function SpringMagnetDoodle({
  children,
  className = "",
  depth = 12,
  rotateRange = 3,
  delay = 0,
}: SpringMagnetDoodleProps) {
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 16, mass: 0.65 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const rotate = useSpring(rawRotate, springConfig);

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const handleMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      rawX.set(nx * depth * 2);
      rawY.set(ny * depth * 2);
      rawRotate.set(nx * rotateRange * 2);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [depth, prefersReduced, rawRotate, rawX, rawY, rotateRange]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.94, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.36, delay, ease: EMIL_EASE_OUT }}
      style={{ x, y, rotate }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerRevealGridProps {
  children: React.ReactNode;
  className?: string;
  staggerMs?: number;
  delayMs?: number;
}

export function StaggerRevealGrid({
  children,
  className = "",
  staggerMs = 45,
  delayMs = 0,
}: StaggerRevealGridProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.01 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerMs / 1000,
            delayChildren: delayMs / 1000,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerRevealItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerRevealItem({
  children,
  className = "",
}: StaggerRevealItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0.92, y: 6 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.16, ease: EMIL_EASE_OUT },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface SmoothAccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  id?: string;
}

export function SmoothAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  id,
}: SmoothAccordionItemProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`overflow-hidden rounded-[12px] border bg-white transition-[border-color,box-shadow] duration-150 ${
        isOpen
          ? "border-[#93C5FD] shadow-[0_6px_18px_-8px_rgba(13,110,253,0.16)]"
          : "border-[#E2E8F0] hover:border-[#CBD5E1]"
      }`}
    >
      <button
        type="button"
        id={id}
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left text-[15px] font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FBFF] active:scale-[0.995]"
      >
        <span>{question}</span>
        <motion.span
          animate={prefersReduced ? undefined : { rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: EMIL_EASE_OUT }}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#0D6EFD]"
          aria-hidden="true"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={
              prefersReduced
                ? false
                : { height: 0, opacity: 0 }
            }
            animate={{ height: "auto", opacity: 1 }}
            exit={
              prefersReduced
                ? undefined
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.22, ease: EMIL_EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#F1F5F9] px-5 pt-2.5 pb-4 text-[14px] leading-relaxed text-[#475569]">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface AnimatedMetricValueProps {
  value: string;
  className?: string;
}

/**
 * Parses values such as "14,200+", "94%", "180+" and animates the leading integer
 * smoothly when scrolled into view, keeping tabular-nums to prevent layout jitter.
 */
export function AnimatedMetricValue({
  value,
  className = "",
}: AnimatedMetricValueProps) {
  return (
    <span className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
