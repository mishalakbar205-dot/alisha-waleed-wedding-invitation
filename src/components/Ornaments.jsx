import React from 'react';
import { motion } from 'framer-motion';

/**
 * Corner Floral Spray — Soft blush pink, warm ivory, champagne cream, pale
 * peach, dusty rose & muted sage botanical branches with antique-gold outlines.
 */
export function FloralCorner({ className = '', position = 'top-left' }) {
  const rotation =
    position === 'bottom-right'
      ? 'rotate-180'
      : position === 'top-right'
        ? '-scale-x-100'
        : position === 'bottom-left'
          ? '-scale-y-100'
          : '';

  return (
    <svg
      viewBox="0 0 280 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${rotation} ${className}`}
      aria-hidden="true"
    >
      {/* Main sweeping vine */}
      <path
        d="M8 14C46 28 84 62 128 84C170 105 210 108 258 92"
        stroke="#C6A15B"
        strokeWidth="1.2"
        strokeOpacity="0.78"
        strokeLinecap="round"
      />
      {/* Secondary trailing branch */}
      <path
        d="M12 22C24 72 34 114 48 158C56 184 68 208 88 232"
        stroke="#C6A15B"
        strokeWidth="1.05"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path
        d="M68 54C106 38 142 26 184 22"
        stroke="#C6A15B"
        strokeWidth="0.9"
        strokeOpacity="0.58"
        strokeLinecap="round"
      />

      {/* Leaves — subtle muted sage */}
      {[
        'M60 44C72 30 88 32 92 42C80 50 66 50 60 44Z',
        'M118 76C132 62 146 64 150 76C136 84 124 84 118 76Z',
        'M168 94C182 82 198 84 202 96C188 104 176 102 168 94Z',
        'M214 96C228 84 242 86 246 96C234 104 222 104 214 96Z',
        'M26 88C12 96 10 112 20 120C32 110 34 98 26 88Z',
        'M38 134C54 134 62 146 56 158C44 154 36 144 38 134Z',
        'M54 180C40 192 40 206 50 214C62 204 64 190 54 180Z',
        'M118 34C130 22 144 22 150 32C138 40 126 40 118 34Z',
        'M168 24C182 12 196 14 200 26C188 34 176 32 168 24Z',
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          fill="#8E9E8E"
          fillOpacity="0.48"
          stroke="#C6A15B"
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />
      ))}

      {/* Large primary blossom — soft blush pink with dusty rose depth */}
      <g transform="translate(70, 88)">
        {[0, 72, 144, 216, 288].map((deg, idx) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-20"
            rx="14"
            ry="20"
            transform={`rotate(${deg})`}
            fill={idx % 2 === 0 ? '#F2CDD2' : '#E5B4BC'}
            fillOpacity="0.86"
            stroke="#C6A15B"
            strokeWidth="1"
            strokeOpacity="0.85"
          />
        ))}
        <circle cx="0" cy="0" r="8" fill="#C6A15B" fillOpacity="0.9" />
        <circle cx="0" cy="0" r="4" fill="#F4EEE5" fillOpacity="0.96" />
      </g>

      {/* Secondary warm ivory & champagne cream blossom */}
      <g transform="translate(148, 56)">
        {[0, 72, 144, 216, 288].map((deg, idx) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-12"
            rx="8.5"
            ry="12.5"
            transform={`rotate(${deg})`}
            fill={idx % 2 === 0 ? '#F4EEE5' : '#EFE2CA'}
            fillOpacity="0.84"
            stroke="#C6A15B"
            strokeWidth="0.85"
            strokeOpacity="0.8"
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#C6A15B" fillOpacity="0.92" />
      </g>

      {/* Small bud blossom — pale peach & dusty rose */}
      <g transform="translate(36, 152)">
        {[0, 72, 144, 216, 288].map((deg, idx) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-9"
            rx="6"
            ry="9"
            transform={`rotate(${deg})`}
            fill={idx % 2 === 0 ? '#F3D5C1' : '#DFA5B0'}
            fillOpacity="0.86"
            stroke="#C6A15B"
            strokeWidth="0.8"
            strokeOpacity="0.82"
          />
        ))}
        <circle cx="0" cy="0" r="3" fill="#F4EEE5" fillOpacity="0.95" />
      </g>

      {/* Tiny accent buds */}
      <circle cx="192" cy="84" r="5" fill="#DFA5B0" fillOpacity="0.78" stroke="#C6A15B" strokeWidth="0.7" strokeOpacity="0.75" />
      <circle cx="226" cy="92" r="3.2" fill="#F4EEE5" fillOpacity="0.85" />
      <circle cx="72" cy="216" r="4" fill="#F3D5C1" fillOpacity="0.8" stroke="#C6A15B" strokeWidth="0.6" strokeOpacity="0.7" />
      <circle cx="90" cy="126" r="2.2" fill="#EFE2CA" fillOpacity="0.82" />
      <circle cx="116" cy="54" r="2" fill="#F2CDD2" fillOpacity="0.82" />
    </svg>
  );
}

/**
 * Horizontal Floral Garland — Soft blush pink, warm ivory, champagne cream,
 * pale peach & subtle muted sage with antique-gold outlines.
 */
export function FloralGarland({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`mx-auto w-full max-w-[260px] select-none ${className}`}
      aria-hidden="true"
    >
      {/* Symmetrical curving vine */}
      <path
        d="M18 30C62 20 112 24 160 27C208 24 258 20 302 30"
        stroke="#C6A15B"
        strokeWidth="0.95"
        strokeOpacity="0.78"
        strokeLinecap="round"
      />
      <path
        d="M52 24C84 36 122 36 160 27C198 36 236 36 268 24"
        stroke="#C6A15B"
        strokeWidth="0.65"
        strokeOpacity="0.52"
      />
      {/* Left & Right Leaves — subtle muted sage */}
      {[
        'M68 25C76 16 88 16 94 23C84 28 74 28 68 25Z',
        'M104 26C114 15 126 16 130 25C120 30 110 30 104 26Z',
        'M252 25C244 16 232 16 226 23C236 28 246 28 252 25Z',
        'M216 26C206 15 194 16 190 25C200 30 210 30 216 26Z',
        'M82 32C90 40 102 40 108 33C98 28 88 28 82 32Z',
        'M238 32C230 40 218 40 212 33C222 28 232 28 238 32Z',
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          fill="#8E9E8E"
          fillOpacity="0.52"
          stroke="#C6A15B"
          strokeWidth="0.75"
          strokeOpacity="0.72"
        />
      ))}

      {/* Side petite blossoms — warm ivory & champagne cream */}
      {[96, 224].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 25)`}>
          {[0, 72, 144, 216, 288].map((deg, idx) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-6"
              rx="4.2"
              ry="6"
              transform={`rotate(${deg})`}
              fill={idx % 2 === 0 ? '#F4EEE5' : '#F3D5C1'}
              fillOpacity="0.86"
              stroke="#C6A15B"
              strokeWidth="0.7"
              strokeOpacity="0.82"
            />
          ))}
          <circle cx="0" cy="0" r="2.2" fill="#C6A15B" fillOpacity="0.92" />
        </g>
      ))}

      {/* Center hero rose — soft blush pink & dusty rose */}
      <g transform="translate(160, 27)">
        {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-9"
            rx="6.2"
            ry="8.8"
            transform={`rotate(${deg})`}
            fill={idx % 2 === 0 ? '#F2CDD2' : '#DFA5B0'}
            fillOpacity="0.9"
            stroke="#C6A15B"
            strokeWidth="0.85"
            strokeOpacity="0.88"
          />
        ))}
        <circle cx="0" cy="0" r="4" fill="#C6A15B" />
        <circle cx="0" cy="0" r="1.8" fill="#F4EEE5" />
      </g>

      {/* Ivory & champagne accent dots */}
      {[34, 46, 134, 186, 274, 286].map((cx, i) => (
        <circle
          key={cx}
          cx={cx}
          cy={i % 2 === 0 ? 27 : 21}
          r="1.4"
          fill={i % 2 === 0 ? '#EFE2CA' : '#F3D5C1'}
          fillOpacity="0.82"
        />
      ))}
    </svg>
  );
}

/**
 * Minimal Antique Gold Rule with Tiny Rose Center
 */
export function RoseDivider({ className = '', short = false }) {
  return (
    <div
      className={`mx-auto flex items-center justify-center gap-3 ${
        short ? 'w-28' : 'w-48'
      } ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C6A15B]/70 to-[#C6A15B]/70" />
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 2L12.4 7.6L18 10L12.4 12.4L10 18L7.6 12.4L2 10L7.6 7.6L10 2Z"
          fill="#DFA5B0"
          fillOpacity="0.88"
          stroke="#C6A15B"
          strokeWidth="1"
        />
        <circle cx="10" cy="10" r="2" fill="#F4EEE5" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C6A15B]/70 to-[#C6A15B]/70" />
    </div>
  );
}

/**
 * Custom Mehndi Arch Motif — intricate henna mandala & glowing diya emblem
 * (Strictly ornamental SVG artwork, no stock photos.)
 */
export function MehndiMotif() {
  return (
    <div className="relative mx-auto flex h-44 w-full max-w-[260px] items-center justify-center overflow-hidden rounded-md border border-[#C6A15B]/35 bg-gradient-to-b from-[#2A1019] via-[#1B090F] to-[#12070B]">
      {/* Inner double border */}
      <div className="pointer-events-none absolute inset-2 rounded border border-[#C6A15B]/20" />
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.16),transparent_65%)]" />

      <svg
        viewBox="0 0 220 150"
        className="relative z-10 h-36 w-52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Cusped Mughal arch */}
        <path
          d="M36 140V68C36 46 58 34 80 28C96 23 105 14 110 8C115 14 124 23 140 28C162 34 184 46 184 68V140"
          stroke="#C6A15B"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        <path
          d="M44 140V70C44 52 63 41 83 35C97 31 106 23 110 17C114 23 123 31 137 35C157 41 176 52 176 70V140"
          stroke="#C6A15B"
          strokeWidth="0.7"
          strokeOpacity="0.32"
        />

        {/* Henna Mandala */}
        <g transform="translate(110, 74)">
          <circle r="36" stroke="#C6A15B" strokeWidth="0.9" strokeOpacity="0.5" strokeDasharray="3 3" />
          <circle r="27" stroke="#E6D5B5" strokeWidth="0.8" strokeOpacity="0.45" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <path
              key={deg}
              d="M0 -28C4 -20 4 -14 0 -10C-4 -14 -4 -20 0 -28Z"
              transform={`rotate(${deg})`}
              fill="#4A0D1F"
              fillOpacity="0.7"
              stroke="#C6A15B"
              strokeWidth="0.75"
              strokeOpacity="0.7"
            />
          ))}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle
              key={`dot-${deg}`}
              cx="0"
              cy="-33"
              r="1.6"
              transform={`rotate(${deg})`}
              fill="#E6D5B5"
              fillOpacity="0.75"
            />
          ))}
          <circle r="10" fill="#300713" stroke="#C6A15B" strokeWidth="1" />
          <circle r="4" fill="#C6A15B" />
        </g>

        {/* Decorative bottom diya flame accent */}
        <g transform="translate(110, 126)">
          <path
            d="M-20 2C-16 11 16 11 20 2C12 5 -12 5 -20 2Z"
            fill="#4A0D1F"
            stroke="#C6A15B"
            strokeWidth="0.95"
          />
          <path
            d="M0 -11C4 -5 4 -1 0 2C-4 -1 -4 -5 0 -11Z"
            fill="#E6D5B5"
            fillOpacity="0.88"
          />
        </g>

        {/* Side hanging lanterns */}
        {[58, 162].map((x) => (
          <g key={x}>
            <line x1={x} y1="38" x2={x} y2="66" stroke="#C6A15B" strokeWidth="0.7" strokeOpacity="0.5" />
            <path
              d={`M${x} 66L${x + 6} 76L${x} 84L${x - 6} 76Z`}
              fill="#4A0D1F"
              stroke="#C6A15B"
              strokeWidth="0.85"
            />
            <circle cx={x} cy="75" r="1.8" fill="#E6D5B5" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Custom Barat & Rukhsati Arch Motif — royal Mughal dome, chandelier,
 * and stylized palanquin/doli silhouette emblem.
 */
export function BaratMotif() {
  return (
    <div className="relative mx-auto flex h-44 w-full max-w-[260px] items-center justify-center overflow-hidden rounded-md border border-[#C6A15B]/45 bg-gradient-to-b from-[#340815] via-[#1C070D] to-[#10090B]">
      <div className="pointer-events-none absolute inset-2 rounded border border-[#C6A15B]/22" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(198,161,91,0.2),transparent_62%)]" />

      <svg
        viewBox="0 0 220 150"
        className="relative z-10 h-36 w-52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Grand Mughal Palace Arch */}
        <path
          d="M28 140V64C28 42 54 28 84 22C98 19 105 12 110 6C115 12 122 19 136 22C166 28 192 42 192 64V140"
          stroke="#C6A15B"
          strokeWidth="1.25"
          strokeOpacity="0.65"
        />
        {/* Royal chandelier top */}
        <line x1="110" y1="12" x2="110" y2="34" stroke="#C6A15B" strokeWidth="0.9" strokeOpacity="0.7" />
        <path
          d="M90 42C98 34 122 34 130 42M96 48C104 42 116 42 124 48"
          stroke="#E6D5B5"
          strokeWidth="0.85"
          strokeOpacity="0.65"
        />
        <circle cx="110" cy="40" r="2.2" fill="#E6D5B5" />
        <circle cx="94" cy="44" r="1.5" fill="#C6A15B" />
        <circle cx="126" cy="44" r="1.5" fill="#C6A15B" />

        {/* Stylized Royal Rukhsati Doli / Palanquin */}
        <g transform="translate(110, 96)">
          {/* Carrying pole */}
          <line x1="-68" y1="10" x2="68" y2="10" stroke="#C6A15B" strokeWidth="1.8" strokeLinecap="round" />
          {/* Doli dome roof */}
          <path
            d="M-34 -8C-34 -24 -16 -30 0 -36C16 -30 34 -24 34 -8Z"
            fill="#4A0D1F"
            stroke="#C6A15B"
            strokeWidth="1.2"
          />
          {/* Dome finial */}
          <line x1="0" y1="-36" x2="0" y2="-44" stroke="#E6D5B5" strokeWidth="1.1" />
          <circle cx="0" cy="-45" r="2.2" fill="#E6D5B5" />
          {/* Doli body with arched curtains */}
          <rect x="-28" y="-8" width="56" height="30" rx="2" fill="#2A0711" stroke="#C6A15B" strokeWidth="1.1" />
          <path
            d="M-20 22V4C-20 -2 -10 -4 0 -4C10 -4 20 -2 20 4V22"
            fill="#3C0B1A"
            stroke="#E6D5B5"
            strokeWidth="0.85"
            strokeOpacity="0.7"
          />
          {/* Draped curtains */}
          <path d="M-20 4C-10 8 -8 16 -18 22" stroke="#C6A15B" strokeWidth="0.8" />
          <path d="M20 4C10 8 8 16 18 22" stroke="#C6A15B" strokeWidth="0.8" />
          {/* Tassels */}
          {[-26, -13, 0, 13, 26].map((tx) => (
            <circle key={tx} cx={tx} cy="-4" r="1.4" fill="#E6D5B5" />
          ))}
          {/* Base runners */}
          <line x1="-30" y1="22" x2="30" y2="22" stroke="#C6A15B" strokeWidth="1.2" />
        </g>

        {/* Ground line */}
        <line x1="36" y1="132" x2="184" y2="132" stroke="#C6A15B" strokeWidth="0.8" strokeOpacity="0.4" />
      </svg>
    </div>
  );
}

/**
 * Floating subtle gold & muted rose dust particles
 */
export function GoldPetals() {
  const dots = [
    { left: '10%', top: '14%', size: 4, delay: '0s', duration: '7s' },
    { left: '86%', top: '20%', size: 5, delay: '1.2s', duration: '8s' },
    { left: '18%', top: '48%', size: 3, delay: '0.6s', duration: '6.5s' },
    { left: '78%', top: '56%', size: 4, delay: '2.1s', duration: '7.8s' },
    { left: '28%', top: '80%', size: 3, delay: '1.8s', duration: '6s' },
    { left: '90%', top: '76%', size: 4, delay: '0.9s', duration: '8.5s' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {dots.map((d, idx) => (
        <motion.span
          key={idx}
          className="petal-float absolute rounded-full bg-[#E6D5B5]/45"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            animationDelay: d.delay,
            animationDuration: d.duration,
            boxShadow: '0 0 8px rgba(198,161,91,0.45)',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Shared scroll-reveal helper wrapper
 */
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
