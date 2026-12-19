import React from 'react';

export interface AnimatedMarkerProps {
  children: React.ReactNode;
  color?: 'yellow' | 'cyan' | 'mint' | 'lavender';
  delay?: number;
  className?: string;
}

export function DoodleMarkerSweep({
  children,
  className = '',
}: AnimatedMarkerProps) {
  return <span className={`text-blue ${className}`}>{children}</span>;
}

export interface AnimatedUnderlineProps {
  children: React.ReactNode;
  accentColor?: string;
  delay?: number;
  className?: string;
}

export function DoodleUnderlineDraw({
  children,
  className = '',
}: AnimatedUnderlineProps) {
  return <span className={className}>{children}</span>;
}

export interface AnimatedStarProps {
  size?: number;
  color?: string;
  delay?: number;
  className?: string;
}

export function DoodleStarSpark({ className = '' }: AnimatedStarProps) {
  return <span className={className} aria-hidden />;
}

export interface FloatingCardWrapperProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
}

export function DoodleFloatingCard({
  children,
  className = '',
}: FloatingCardWrapperProps) {
  return <div className={className}>{children}</div>;
}

export interface ScrollRevealProps {
  children: React.ReactNode;
  stagger?: boolean;
  className?: string;
}

export function ScrollReveal({
  children,
  stagger = true,
  className = '',
}: ScrollRevealProps) {
  return (
    <div {...(stagger ? { 'data-stagger': '' } : { 'data-reveal': '' })} className={className}>
      {children}
    </div>
  );
}
