'use client';

import React, { useState, useRef, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface DropdownItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  href?: string;
  badge?: string;
  danger?: boolean;
  disabled?: boolean;
  divider?: boolean;
}

export interface GlassDropdownProps {
  trigger: ReactNode;
  items?: DropdownItem[];
  children?: ReactNode;
  align?: 'left' | 'right';
  className?: string;
}

export function GlassDropdown({
  trigger,
  items,
  children,
  align = 'right',
  className = '',
}: GlassDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <div onClick={() => setIsOpen((prev) => !prev)} className="inline-flex cursor-pointer">
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className={`glass-dropdown absolute ${
              align === 'right' ? 'right-0' : 'left-0'
            } mt-2 z-50 min-w-[210px] p-1.5 origin-top text-navy shadow-glass-lg ${className}`}
          >
            {children ? (
              children
            ) : items ? (
              <div className="py-1 space-y-0.5">
                {items.map((item) => {
                  if (item.divider) {
                    return <div key={item.id} className="my-1.5 h-px bg-navy/8" />;
                  }

                  const itemClass = `w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-[13.5px] font-semibold transition-all ${
                    item.danger
                      ? 'text-coral hover:bg-coral-soft/60'
                      : 'text-navy hover:bg-blue-soft/70 hover:text-blue'
                  } ${item.disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : 'cursor-pointer'}`;

                  const content = (
                    <>
                      <div className="flex items-center gap-2.5">
                        {item.icon && <span className="shrink-0 text-current">{item.icon}</span>}
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded-full text-[10.5px] font-bold bg-navy/6 text-navy">
                          {item.badge}
                        </span>
                      )}
                    </>
                  );

                  if (item.href) {
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={() => {
                          item.onClick?.();
                          setIsOpen(false);
                        }}
                        className={itemClass}
                      >
                        {content}
                      </a>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={item.disabled}
                      onClick={() => {
                        item.onClick?.();
                        setIsOpen(false);
                      }}
                      className={itemClass}
                    >
                      {content}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default GlassDropdown;
