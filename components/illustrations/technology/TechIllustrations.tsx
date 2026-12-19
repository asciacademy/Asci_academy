import React from 'react';
import type { IllustrationProps } from '../types';

const PALETTE = {
  navy: '#101D3A',
  deepNavy: '#08152F',
  blue: '#0866E8',
  cyan: '#24B9E8',
  yellow: '#FFCA3A',
  lavender: '#EAEAFF',
  white: '#FFFFFF',
  mint: '#10B981',
  softRed: '#EF4444',
  canvas: '#F7F8FC',
};

const baseProps = {
  stroke: PALETTE.navy,
  strokeWidth: 2.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/**
 * 1. Programming Illustration
 * Modern IDE window, curly braces, code syntax highlighting, terminal prompt.
 */
export function ProgrammingIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      {/* Background Glow */}
      <ellipse cx="160" cy="130" rx="140" ry="105" fill={PALETTE.lavender} opacity={0.5} />

      {/* Main IDE Window */}
      <g id="ide-window" transform="translate(40, 36)">
        {/* Window Shadow & Body */}
        <rect
          x="0"
          y="0"
          width="240"
          height="176"
          rx="12"
          fill={PALETTE.white}
          {...baseProps}
        />

        {/* Window Header */}
        <path
          d="M0 12C0 5.37 5.37 0 12 0H228C234.63 0 240 5.37 240 12V32H0V12Z"
          fill="#EEF2F9"
          stroke={PALETTE.navy}
          strokeWidth={2.4}
        />
        {/* Window Dots */}
        <circle cx="16" cy="16" r="4.5" fill={PALETTE.softRed} stroke={PALETTE.navy} strokeWidth={1.5} />
        <circle cx="28" cy="16" r="4.5" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.5} />
        <circle cx="40" cy="16" r="4.5" fill={PALETTE.mint} stroke={PALETTE.navy} strokeWidth={1.5} />
        {/* Tab */}
        <rect x="64" y="8" width="68" height="24" rx="4" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={1.6} />
        <text x="74" y="24" fontSize="9" fontWeight="700" fill={PALETTE.navy} fontFamily="var(--font-mono)">main.ts</text>

        {/* Code Lines with Line Numbers */}
        <g transform="translate(16, 44)">
          {/* Line 1: const app = asci() */}
          <text x="0" y="16" fontSize="10" fill="#94A3B8" fontFamily="var(--font-mono)">1</text>
          <line x1="18" y1="13" x2="48" y2="13" stroke={PALETTE.blue} strokeWidth={3} strokeLinecap="round" />
          <line x1="54" y1="13" x2="84" y2="13" stroke={PALETTE.navy} strokeWidth={3} strokeLinecap="round" />
          <line x1="90" y1="13" x2="140" y2="13" stroke={PALETTE.cyan} strokeWidth={3} strokeLinecap="round" />

          {/* Line 2: async function solve() { */}
          <text x="0" y="34" fontSize="10" fill="#94A3B8" fontFamily="var(--font-mono)">2</text>
          <line x1="18" y1="31" x2="60" y2="31" stroke={PALETTE.yellow} strokeWidth={3} strokeLinecap="round" />
          <line x1="66" y1="31" x2="120" y2="31" stroke={PALETTE.blue} strokeWidth={3} strokeLinecap="round" />
          <text x="126" y="34" fontSize="12" fontWeight="700" fill={PALETTE.navy} fontFamily="var(--font-mono)">{`{`}</text>

          {/* Line 3 (Indented): return career.launch() */}
          <text x="0" y="52" fontSize="10" fill="#94A3B8" fontFamily="var(--font-mono)">3</text>
          <line x1="32" y1="49" x2="80" y2="49" stroke={PALETTE.mint} strokeWidth={3} strokeLinecap="round" />
          <line x1="86" y1="49" x2="160" y2="49" stroke={PALETTE.navy} strokeWidth={3} strokeLinecap="round" />

          {/* Line 4: } */}
          <text x="0" y="70" fontSize="10" fill="#94A3B8" fontFamily="var(--font-mono)">4</text>
          <text x="18" y="72" fontSize="12" fontWeight="700" fill={PALETTE.navy} fontFamily="var(--font-mono)">{`}`}</text>

          {/* Cursor */}
          <rect x="30" y="61" width="3" height="14" fill={PALETTE.blue} className={animated ? 'animate-pulse' : undefined} />
        </g>

        {/* Embedded Terminal Footer */}
        <g transform="translate(12, 126)">
          <rect x="0" y="0" width="216" height="36" rx="6" fill={PALETTE.deepNavy} stroke={PALETTE.navy} strokeWidth={2} />
          <text x="10" y="22" fill={PALETTE.mint} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">$ asci build</text>
          <text x="96" y="22" fill="#E2E8F0" fontSize="10" fontFamily="var(--font-mono)">✓ success [24ms]</text>
        </g>
      </g>

      {/* Floating Curly Braces Badge */}
      <g transform="translate(244, 22)" className={animated ? 'animate-float' : undefined}>
        <circle cx="22" cy="22" r="22" fill={PALETTE.yellow} {...baseProps} />
        <text x="13" y="30" fontSize="22" fontWeight="bold" fill={PALETTE.navy} fontFamily="var(--font-mono)">{`{}`}</text>
      </g>

      {/* Floating Tag Badge */}
      <g transform="translate(18, 184)" className={animated ? 'animate-float' : undefined}>
        <rect x="0" y="0" width="48" height="28" rx="8" fill={PALETTE.white} {...baseProps} />
        <text x="8" y="19" fontSize="14" fontWeight="bold" fill={PALETTE.blue} fontFamily="var(--font-mono)">{`</>`}</text>
      </g>

      {/* Small Doodle Sparkles */}
      <path d="M280 180L283 186L289 189L283 192L280 198L277 192L271 189L277 186Z" fill={PALETTE.cyan} stroke={PALETTE.navy} strokeWidth={1.5} />
    </svg>
  );
}

/**
 * 2. Python Illustration
 * Interlocking duo-tone Python serpents (Yellow & Cyan/Blue), data science notebook cell, and prompt.
 */
export function PythonIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="135" ry="100" fill="#FFF9E6" opacity={0.5} />

      {/* Notebook Cell Frame */}
      <g transform="translate(36, 40)">
        <rect x="0" y="0" width="248" height="170" rx="14" fill={PALETTE.white} {...baseProps} />
        {/* Cell Header */}
        <line x1="0" y1="36" x2="248" y2="36" stroke="#E2E8F0" strokeWidth={2} />
        <text x="14" y="24" fontSize="11" fontWeight="700" fill={PALETTE.blue} fontFamily="var(--font-mono)">In [42]:</text>
        <text x="74" y="24" fontSize="11" fontWeight="600" fill={PALETTE.navy} fontFamily="var(--font-mono)">import asci_ai as ai</text>
      </g>

      {/* Iconic Python Interlocking Mascot */}
      <g
        id="python-snakes"
        transform="translate(100, 68)"
        className={animated ? 'animate-float' : undefined}
      >
        {/* Top/Left Serpent (Academic Blue / Cyan) */}
        <path
          d="M58 0C32 0 16 12 16 28V46H58V58H8C3 58 0 63 0 70V96C0 112 16 124 42 124H50V106C50 94 60 84 72 84H94C102 84 108 78 108 70V46C108 24 88 0 58 0ZM40 18C44.4 18 48 21.6 48 26C48 30.4 44.4 34 40 34C35.6 34 32 30.4 32 26C32 21.6 35.6 18 40 18Z"
          fill={PALETTE.blue}
          {...baseProps}
        />

        {/* Bottom/Right Serpent (Warm Yellow) */}
        <path
          d="M62 140C88 140 104 128 104 112V94H62V82H112C117 82 120 77 120 70V44C120 28 104 16 78 16H70V34C70 46 60 56 48 56H26C18 56 12 62 12 70V94C12 116 32 140 62 140ZM80 122C75.6 122 72 118.4 72 114C72 109.6 75.6 106 80 106C84.4 106 88 109.6 88 114C88 118.4 84.4 122 80 122Z"
          fill={PALETTE.yellow}
          {...baseProps}
        />
      </g>

      {/* Floating Syntax Bubble (def predict(x):) */}
      <g transform="translate(200, 160)" className={animated ? 'animate-float' : undefined}>
        <rect x="0" y="0" width="102" height="34" rx="8" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2.2} />
        <text x="10" y="22" fontSize="10" fontWeight="700" fill={PALETTE.navy} fontFamily="var(--font-mono)">
          def <tspan fill={PALETTE.blue}>solve</tspan>():
        </text>
      </g>

      {/* Python Prompt Doodle */}
      <g transform="translate(48, 162)">
        <text x="0" y="16" fontSize="16" fontWeight="bold" fill={PALETTE.cyan} fontFamily="var(--font-mono)">{`>>>`}</text>
      </g>
    </svg>
  );
}

/**
 * 3. Artificial Intelligence (AI) Illustration
 * Neural network topology, generative sparkles, smart chip node, glowing pathways.
 */
export function AiIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill={PALETTE.lavender} opacity={0.6} />

      {/* Neural Network Connection Strands */}
      <g id="neural-links" stroke={PALETTE.navy} strokeWidth={2} opacity={0.5}>
        <line x1="70" y1="80" x2="160" y2="70" />
        <line x1="70" y1="80" x2="160" y2="130" />
        <line x1="70" y1="130" x2="160" y2="70" />
        <line x1="70" y1="130" x2="160" y2="130" />
        <line x1="70" y1="130" x2="160" y2="190" />
        <line x1="70" y1="180" x2="160" y2="130" />
        <line x1="70" y1="180" x2="160" y2="190" />

        <line x1="160" y1="70" x2="250" y2="105" />
        <line x1="160" y1="130" x2="250" y2="105" />
        <line x1="160" y1="130" x2="250" y2="155" />
        <line x1="160" y1="190" x2="250" y2="155" />
      </g>

      {/* Central Processing Core Brain / AI Processor */}
      <g transform="translate(132, 102)">
        <rect x="0" y="0" width="56" height="56" rx="14" fill={PALETTE.blue} {...baseProps} />
        {/* Chip Pins */}
        <line x1="14" y1="-6" x2="14" y2="0" stroke={PALETTE.navy} strokeWidth={2.4} />
        <line x1="28" y1="-6" x2="28" y2="0" stroke={PALETTE.navy} strokeWidth={2.4} />
        <line x1="42" y1="-6" x2="42" y2="0" stroke={PALETTE.navy} strokeWidth={2.4} />
        <line x1="14" y1="56" x2="14" y2="62" stroke={PALETTE.navy} strokeWidth={2.4} />
        <line x1="28" y1="56" x2="28" y2="62" stroke={PALETTE.navy} strokeWidth={2.4} />
        <line x1="42" y1="56" x2="42" y2="62" stroke={PALETTE.navy} strokeWidth={2.4} />

        {/* Center Sparkle */}
        <polygon points="28,14 32,24 42,28 32,32 28,42 24,32 14,28 24,24" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.5} />
      </g>

      {/* Layer 1 Nodes (Inputs) */}
      <circle cx="70" cy="80" r="14" fill={PALETTE.white} {...baseProps} />
      <circle cx="70" cy="80" r="6" fill={PALETTE.yellow} />
      <circle cx="70" cy="130" r="16" fill={PALETTE.white} {...baseProps} />
      <circle cx="70" cy="130" r="7" fill={PALETTE.cyan} />
      <circle cx="70" cy="180" r="14" fill={PALETTE.white} {...baseProps} />
      <circle cx="70" cy="180" r="6" fill={PALETTE.yellow} />

      {/* Layer 2 Nodes (Hidden upper & lower) */}
      <circle cx="160" cy="70" r="13" fill={PALETTE.white} {...baseProps} />
      <circle cx="160" cy="70" r="5" fill={PALETTE.blue} />
      <circle cx="160" cy="190" r="13" fill={PALETTE.white} {...baseProps} />
      <circle cx="160" cy="190" r="5" fill={PALETTE.mint} />

      {/* Layer 3 Output Nodes */}
      <circle cx="250" cy="105" r="18" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2.5} />
      <circle cx="250" cy="105" r="8" fill={PALETTE.yellow} />
      <circle cx="250" cy="155" r="15" fill={PALETTE.white} {...baseProps} />
      <circle cx="250" cy="155" r="6" fill={PALETTE.blue} />

      {/* Generative AI Magic Wand / Sparkles */}
      <g transform="translate(230, 42)" className={animated ? 'animate-float' : undefined}>
        <polygon points="18,0 22,12 34,18 22,24 18,36 14,24 2,18 14,12" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.8} />
      </g>
    </svg>
  );
}

/**
 * 4. Machine Learning (ML) Illustration
 * Model optimization loss curve, weight tensors, training epoch gauge, target accuracy.
 */
export function MlIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="100" fill="#EBF9FC" opacity={0.5} />

      {/* Training Coordinate Grid Frame */}
      <g transform="translate(42, 40)">
        <rect x="0" y="0" width="236" height="170" rx="12" fill={PALETTE.white} {...baseProps} />
        {/* Grid lines */}
        <line x1="28" y1="20" x2="28" y2="140" stroke={PALETTE.navy} strokeWidth={2} strokeLinecap="round" />
        <line x1="28" y1="140" x2="216" y2="140" stroke={PALETTE.navy} strokeWidth={2} strokeLinecap="round" />
        {/* Grid ticks */}
        <line x1="24" y1="40" x2="28" y2="40" stroke={PALETTE.navy} strokeWidth={2} />
        <line x1="24" y1="90" x2="28" y2="90" stroke={PALETTE.navy} strokeWidth={2} />
        <line x1="90" y1="140" x2="90" y2="144" stroke={PALETTE.navy} strokeWidth={2} />
        <line x1="160" y1="140" x2="160" y2="144" stroke={PALETTE.navy} strokeWidth={2} />

        {/* Loss Convergence Curve (Descending exponentially) */}
        <path
          d="M32 40C70 42 100 110 200 125"
          fill="none"
          stroke={PALETTE.blue}
          strokeWidth={3.5}
          strokeLinecap="round"
        />

        {/* Data Points on Loss Curve */}
        <circle cx="56" cy="48" r="5" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={2} />
        <circle cx="106" cy="94" r="5" fill={PALETTE.cyan} stroke={PALETTE.navy} strokeWidth={2} />
        <circle cx="160" cy="120" r="5" fill={PALETTE.mint} stroke={PALETTE.navy} strokeWidth={2} />
        <circle cx="200" cy="125" r="6" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={2} />

        {/* Axis Labels */}
        <text x="32" y="32" fontSize="9" fontWeight="700" fill="#64748B" fontFamily="var(--font-sans)">Loss</text>
        <text x="180" y="154" fontSize="9" fontWeight="700" fill="#64748B" fontFamily="var(--font-sans)">Epochs</text>
      </g>

      {/* Floating Accuracy Metric Badge */}
      <g transform="translate(186, 26)" className={animated ? 'animate-float' : undefined}>
        <rect x="0" y="0" width="108" height="42" rx="10" fill={PALETTE.white} {...baseProps} />
        <circle cx="20" cy="21" r="10" fill={PALETTE.mint} />
        <path d="M16 21L19 24L25 18" fill="none" stroke={PALETTE.white} strokeWidth={2.4} strokeLinecap="round" />
        <text x="36" y="18" fontSize="10" fontWeight="600" fill="#64748B" fontFamily="var(--font-sans)">Accuracy</text>
        <text x="36" y="32" fontSize="13" fontWeight="800" fill={PALETTE.navy} fontFamily="var(--font-mono)">99.4%</text>
      </g>

      {/* Feature Tensor Weights Matrix */}
      <g transform="translate(56, 170)">
        <rect x="0" y="0" width="80" height="26" rx="6" fill={PALETTE.lavender} stroke={PALETTE.navy} strokeWidth={2} />
        <text x="8" y="17" fontSize="10" fontWeight="bold" fill={PALETTE.navy} fontFamily="var(--font-mono)">W: [32, 64, 4]</text>
      </g>
    </svg>
  );
}

/**
 * 5. Data Science Illustration
 * Relational DB cylinder, multi-metric column chart, bell curve distribution, analytics magnifying glass.
 */
export function DataScienceIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="100" fill={PALETTE.lavender} opacity={0.4} />

      {/* Main Analytics Canvas */}
      <g transform="translate(36, 42)">
        <rect x="0" y="0" width="248" height="174" rx="14" fill={PALETTE.white} {...baseProps} />

        {/* Bar Chart Columns */}
        <g transform="translate(24, 70)">
          <rect x="0" y="44" width="22" height="46" rx="4" fill={PALETTE.blue} {...baseProps} />
          <rect x="32" y="18" width="22" height="72" rx="4" fill={PALETTE.yellow} {...baseProps} />
          <rect x="64" y="2" width="22" height="88" rx="4" fill={PALETTE.cyan} {...baseProps} />
          <rect x="96" y="28" width="22" height="62" rx="4" fill={PALETTE.navy} {...baseProps} />
          <line x1="-6" y1="90" x2="128" y2="90" stroke={PALETTE.navy} strokeWidth={2.4} strokeLinecap="round" />
        </g>

        {/* Database Cylinder (Right Side) */}
        <g id="database-cylinder" transform="translate(164, 30)">
          {/* Top cylinder layer */}
          <path d="M0 12C0 5 15 0 34 0C53 0 68 5 68 12V28C68 35 53 40 34 40C15 40 0 35 0 28Z" fill={PALETTE.lavender} {...baseProps} />
          <ellipse cx="34" cy="12" rx="34" ry="12" fill={PALETTE.white} {...baseProps} />
          {/* Middle layer */}
          <path d="M0 32C0 39 15 44 34 44C53 44 68 39 68 32V48C68 55 53 60 34 60C15 60 0 55 0 48Z" fill={PALETTE.white} {...baseProps} />
          {/* Bottom layer */}
          <path d="M0 52C0 59 15 64 34 64C53 64 68 59 68 52V68C68 75 53 80 34 80C15 80 0 75 0 68Z" fill={PALETTE.yellow} {...baseProps} />
          {/* Status light */}
          <circle cx="54" cy="72" r="3" fill={PALETTE.mint} />
        </g>
      </g>

      {/* Floating Magnifying Glass Inspecting Data */}
      <g transform="translate(108, 120)" className={animated ? 'animate-float' : undefined}>
        <circle cx="28" cy="28" r="24" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={3} />
        <line x1="45" y1="45" x2="68" y2="68" stroke={PALETTE.navy} strokeWidth={4.5} strokeLinecap="round" />
        {/* Trend Spark inside lens */}
        <path d="M14 34L24 24L30 30L40 18" fill="none" stroke={PALETTE.blue} strokeWidth={2.4} strokeLinecap="round" />
      </g>

      {/* Data Scatter Cluster */}
      <circle cx="265" cy="50" r="3" fill={PALETTE.yellow} />
      <circle cx="275" cy="62" r="4" fill={PALETTE.blue} />
      <circle cx="284" cy="46" r="3" fill={PALETTE.cyan} />
    </svg>
  );
}

/**
 * 6. Web Development Illustration
 * Responsive browser window, layout grid, CSS color picker, mobile companion preview.
 */
export function WebDevIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill="#EBF6FF" opacity={0.5} />

      {/* Desktop Browser Window */}
      <g transform="translate(32, 34)">
        <rect x="0" y="0" width="224" height="162" rx="12" fill={PALETTE.white} {...baseProps} />
        {/* URL Bar Header */}
        <path d="M0 12C0 5.4 5.4 0 12 0H212C218.6 0 224 5.4 224 12V30H0Z" fill="#F1F5F9" stroke={PALETTE.navy} strokeWidth={2.2} />
        <circle cx="14" cy="15" r="4" fill={PALETTE.softRed} stroke={PALETTE.navy} strokeWidth={1.5} />
        <circle cx="26" cy="15" r="4" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.5} />
        <circle cx="38" cy="15" r="4" fill={PALETTE.mint} stroke={PALETTE.navy} strokeWidth={1.5} />

        {/* Address Search Capsule */}
        <rect x="52" y="8" width="130" height="15" rx="4" fill={PALETTE.white} stroke="#CBD5E1" strokeWidth={1.5} />
        <text x="60" y="19" fontSize="8" fontWeight="600" fill={PALETTE.navy} fontFamily="var(--font-mono)">asci.academy</text>

        {/* Web Layout Components */}
        <g transform="translate(14, 40)">
          {/* Hero Banner Box */}
          <rect x="0" y="0" width="196" height="44" rx="6" fill={PALETTE.lavender} {...baseProps} />
          <line x1="12" y1="18" x2="80" y2="18" stroke={PALETTE.blue} strokeWidth={3} strokeLinecap="round" />
          <line x1="12" y1="28" x2="120" y2="28" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />
          <rect x="144" y="12" width="40" height="20" rx="4" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.8} />

          {/* 3 Grid Feature Cards */}
          <rect x="0" y="52" width="60" height="58" rx="6" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2} />
          <circle cx="16" cy="68" r="6" fill={PALETTE.cyan} />
          <line x1="10" y1="84" x2="48" y2="84" stroke={PALETTE.navy} strokeWidth={2} strokeLinecap="round" />
          <line x1="10" y1="94" x2="36" y2="94" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />

          <rect x="68" y="52" width="60" height="58" rx="6" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2} />
          <circle cx="84" cy="68" r="6" fill={PALETTE.yellow} />
          <line x1="78" y1="84" x2="116" y2="84" stroke={PALETTE.navy} strokeWidth={2} strokeLinecap="round" />
          <line x1="78" y1="94" x2="104" y2="94" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />

          <rect x="136" y="52" width="60" height="58" rx="6" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2} />
          <circle cx="152" cy="68" r="6" fill={PALETTE.blue} />
          <line x1="146" y1="84" x2="184" y2="84" stroke={PALETTE.navy} strokeWidth={2} strokeLinecap="round" />
          <line x1="146" y1="94" x2="172" y2="94" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />
        </g>
      </g>

      {/* Mobile Responsive Preview Smartphone (Right foreground) */}
      <g transform="translate(216, 88)" className={animated ? 'animate-float' : undefined}>
        <rect x="0" y="0" width="76" height="136" rx="14" fill={PALETTE.deepNavy} stroke={PALETTE.navy} strokeWidth={2.6} />
        {/* Mobile Screen */}
        <rect x="5" y="10" width="66" height="116" rx="10" fill={PALETTE.white} />
        {/* Notch */}
        <rect x="26" y="12" width="24" height="4" rx="2" fill={PALETTE.navy} />
        {/* Mobile Content */}
        <rect x="11" y="24" width="54" height="24" rx="4" fill={PALETTE.blue} />
        <rect x="11" y="54" width="54" height="32" rx="4" fill={PALETTE.lavender} />
        <rect x="11" y="92" width="24" height="20" rx="3" fill={PALETTE.yellow} />
        <rect x="41" y="92" width="24" height="20" rx="3" fill={PALETTE.cyan} />
      </g>

      {/* Floating CSS Tag */}
      <g transform="translate(18, 180)">
        <rect x="0" y="0" width="56" height="26" rx="6" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={2} />
        <text x="9" y="17" fontSize="11" fontWeight="bold" fill={PALETTE.navy} fontFamily="var(--font-mono)">CSS 3</text>
      </g>
    </svg>
  );
}

/**
 * 7. Cloud Computing Illustration
 * Cloud architecture node, high-availability server racks, sync data beams, global cluster.
 */
export function CloudComputingIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill="#E8F4FD" opacity={0.5} />

      {/* Cloud Center Structure */}
      <g id="cloud-body" transform="translate(68, 30)" className={animated ? 'animate-float' : undefined}>
        <path
          d="M48 68C48 50 62 36 80 36C84 36 88 37 92 39C98 22 116 10 136 10C162 10 184 28 188 52C192 50 196 50 200 50C220 50 236 66 236 86C236 106 220 122 200 122H52C28 122 10 104 10 82C10 64 24 48 42 46C44 54 48 61 48 68Z"
          fill={PALETTE.white}
          {...baseProps}
        />
        {/* Cloud Internal Glow Line */}
        <path
          d="M56 108H194C208 108 220 98 220 84C220 72 210 62 198 62"
          fill="none"
          stroke={PALETTE.cyan}
          strokeWidth={3}
          strokeLinecap="round"
        />
        {/* Kubernetes / Container Hexagon */}
        <polygon points="120,54 136,46 152,54 152,72 136,80 120,72" fill={PALETTE.blue} stroke={PALETTE.navy} strokeWidth={2} />
        <circle cx="136" cy="63" r="4" fill={PALETTE.white} />
      </g>

      {/* Server Rack Units (Bottom) */}
      <g id="server-racks" transform="translate(80, 160)">
        {/* Server 1 */}
        <rect x="0" y="0" width="160" height="26" rx="6" fill={PALETTE.deepNavy} stroke={PALETTE.navy} strokeWidth={2.4} />
        <circle cx="16" cy="13" r="3.5" fill={PALETTE.mint} />
        <circle cx="28" cy="13" r="3.5" fill={PALETTE.cyan} />
        <line x1="50" y1="13" x2="140" y2="13" stroke="#475569" strokeWidth={2} strokeLinecap="round" />

        {/* Server 2 */}
        <rect x="0" y="32" width="160" height="26" rx="6" fill={PALETTE.deepNavy} stroke={PALETTE.navy} strokeWidth={2.4} />
        <circle cx="16" cy="45" r="3.5" fill={PALETTE.mint} />
        <circle cx="28" cy="45" r="3.5" fill={PALETTE.yellow} />
        <line x1="50" y1="45" x2="140" y2="45" stroke="#475569" strokeWidth={2} strokeLinecap="round" />
      </g>

      {/* Sync Upload / Download Beams */}
      <g stroke={PALETTE.blue} strokeWidth={2.6} strokeDasharray="4 4">
        <line x1="130" y1="138" x2="130" y2="160" />
        <line x1="190" y1="138" x2="190" y2="160" />
      </g>
      {/* Upload Arrow */}
      <polygon points="126,144 130,136 134,144" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.5} />
      {/* Download Arrow */}
      <polygon points="186,152 190,160 194,152" fill={PALETTE.cyan} stroke={PALETTE.navy} strokeWidth={1.5} />

      {/* Floating Cloud Storage Pill */}
      <g transform="translate(224, 60)" className={animated ? 'animate-float' : undefined}>
        <rect x="0" y="0" width="72" height="28" rx="8" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2} />
        <text x="10" y="18" fontSize="10" fontWeight="700" fill={PALETTE.navy} fontFamily="var(--font-mono)">AWS / GCP</text>
      </g>
    </svg>
  );
}

/**
 * 8. Cybersecurity Illustration
 * Security shield, brass keyhole padlock, binary audit streams, green verified badge.
 */
export function CybersecurityIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill="#E8F9EE" opacity={0.4} />

      {/* Shield Background Heraldry */}
      <g id="security-shield" transform="translate(94, 38)">
        <path
          d="M66 0L130 24V92C130 138 98 168 66 182C34 168 2 138 2 92V24L66 0Z"
          fill={PALETTE.white}
          {...baseProps}
        />
        {/* Inner Shield Accent */}
        <path
          d="M66 14L116 34V86C116 124 90 150 66 162C42 150 16 124 16 86V34L66 14Z"
          fill={PALETTE.blue}
          opacity={0.15}
        />

        {/* Central Heavy Brass Padlock */}
        <g transform="translate(42, 60)">
          {/* Shackle */}
          <path
            d="M14 26V14C14 6 34 6 34 14V26"
            fill="none"
            stroke={PALETTE.navy}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          {/* Lock Body */}
          <rect x="0" y="24" width="48" height="42" rx="8" fill={PALETTE.yellow} {...baseProps} />
          {/* Keyhole */}
          <circle cx="24" cy="42" r="5" fill={PALETTE.navy} />
          <polygon points="21,43 27,43 26,53 22,53" fill={PALETTE.navy} />
        </g>
      </g>

      {/* Binary Matrix Streams (Left & Right) */}
      <g fontSize="10" fontWeight="700" fill={PALETTE.navy} opacity={0.4} fontFamily="var(--font-mono)">
        <text x="36" y="80">01001</text>
        <text x="36" y="100">11010</text>
        <text x="36" y="120">00111</text>
        <text x="36" y="140">10101</text>

        <text x="254" y="80">SHA256</text>
        <text x="254" y="100">HTTPS</text>
        <text x="254" y="120">TLS1.3</text>
        <text x="254" y="140">ZERO-T</text>
      </g>

      {/* Verified Green Badge (Floating bottom right) */}
      <g transform="translate(210, 168)" className={animated ? 'animate-float' : undefined}>
        <rect x="0" y="0" width="82" height="32" rx="8" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2.2} />
        <circle cx="18" cy="16" r="8" fill={PALETTE.mint} />
        <path d="M14 16L17 19L22 13" fill="none" stroke={PALETTE.white} strokeWidth={2} strokeLinecap="round" />
        <text x="32" y="20" fontSize="10" fontWeight="bold" fill={PALETTE.navy} fontFamily="var(--font-sans)">AUDITED</text>
      </g>
    </svg>
  );
}
