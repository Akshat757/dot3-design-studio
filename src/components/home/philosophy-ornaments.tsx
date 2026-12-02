"use client";

import { motion, useReducedMotion } from "motion/react";

// Small line-art motifs for the "three dots of life" section:
//   Mind   – a glowing bulb with thoughts drifting up (creativity, ideas)
//   Body   – balanced stones rocking gently (movement, balance)
//   Spirit – a breathing lotus under a slowly turning sun (peace, nature)
// They fade in when the section scrolls into view, then drift very subtly. Reduced motion keeps them still.

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ease = [0.22, 1, 0.36, 1] as const;

function useLoop() {
  const reduce = useReducedMotion();
  return (animate: Record<string, number[]>, duration: number, delay = 0) =>
    reduce ? {} : { animate, transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const } };
}

export function MindIcon({ className }: { className?: string }) {
  const loop = useLoop();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <motion.circle cx="32" cy="26" r="16" className="fill-accent/10" stroke="none" {...loop({ r: [14, 18, 14], opacity: [0.6, 1, 0.6] }, 4)} />
      <path {...stroke} d="M24 38c-4-3-6-7-6-12a14 14 0 0 1 28 0c0 5-2 9-6 12v5H24z" />
      <path {...stroke} d="M26 48h12M28 53h8M32 30v8M28 30h8" />
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i}
          cx={46 + i * 4}
          cy={14 - i * 4}
          r={1.2 + i * 0.6}
          {...stroke}
          {...loop({ y: [0, -4, 0], opacity: [0.3, 1, 0.3] }, 3.2, i * 0.5)}
        />
      ))}
    </svg>
  );
}

export function BodyIcon({ className }: { className?: string }) {
  const loop = useLoop();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path {...stroke} d="M14 54h36" />
      <ellipse {...stroke} cx="32" cy="48" rx="13" ry="5" />
      <motion.g style={{ originX: "32px", originY: "44px" }} {...loop({ rotate: [-4, 4, -4] }, 5)}>
        <ellipse {...stroke} cx="32" cy="38" rx="9.5" ry="4.5" />
        <motion.g style={{ originX: "32px", originY: "34px" }} {...loop({ rotate: [5, -5, 5] }, 5)}>
          <ellipse {...stroke} cx="32" cy="29" rx="6.5" ry="3.8" />
          <circle {...stroke} cx="32" cy="21" r="3.2" className="fill-accent/15" />
        </motion.g>
      </motion.g>
    </svg>
  );
}

export function SpiritIcon({ className }: { className?: string }) {
  const loop = useLoop();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <motion.g style={{ originX: "32px", originY: "20px" }} {...loop({ rotate: [0, 360] }, 40)}>
        <circle {...stroke} cx="32" cy="20" r="6" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <path
              key={i}
              {...stroke}
              d={`M${32 + Math.cos(a) * 9} ${20 + Math.sin(a) * 9}L${32 + Math.cos(a) * 12} ${20 + Math.sin(a) * 12}`}
            />
          );
        })}
      </motion.g>
      <motion.g style={{ originX: "32px", originY: "52px" }} {...loop({ scale: [1, 1.06, 1] }, 4.5)}>
        <path {...stroke} className="fill-accent/10" d="M32 52c-4-4-5-9-0-16c5 7 4 12 0 16z" />
        <path {...stroke} d="M32 52c-6-1-11-5-12-12c6 0 11 4 12 12zM32 52c6-1 11-5 12-12c-6 0-11 4-12 12z" />
        <path {...stroke} d="M32 52c-8 1-14-1-18-5M32 52c8 1 14-1 18-5" />
      </motion.g>
    </svg>
  );
}

/** Floating motifs placed in the side margins on large screens. */
export function PhilosophyOrnaments() {
  const reduce = useReducedMotion();
  const items = [
    { Icon: MindIcon, label: "Mind", className: "left-0 top-[8%]", drift: 0 },
    { Icon: BodyIcon, label: "Body", className: "left-6 bottom-[14%]", drift: 1.2 },
    { Icon: SpiritIcon, label: "Spirit", className: "right-0 top-[30%]", drift: 0.6 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      {items.map(({ Icon, label, className, drift }, i) => (
        <motion.div
          key={label}
          className={`text-accent absolute w-24 xl:w-28 ${className}`}
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.9 }}
          whileInView={{ opacity: 0.85, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.2, delay: 0.2 + i * 0.25, ease }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6, delay: drift, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon className="w-full" />
            <p className="eyebrow mt-2 text-center">{label}</p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
