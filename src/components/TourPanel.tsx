"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { X, ArrowRight } from "lucide-react";

interface TourPanelProps {
  open: boolean;
  onClose: () => void;
}

export function TourPanel({ open, onClose }: TourPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Trap focus inside panel when open
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    // In production this would POST to an API
    alert("Tour request submitted! We'll confirm your time within 24 hours.");
    onClose();
  }, [onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-text/40 z-[2000] transition-opacity duration-350 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={`fixed top-0 right-0 w-[440px] max-w-full h-full bg-white z-[2001] transform transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-y-auto shadow-[-4px_0_24px_rgba(44,34,24,0.12)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-labelledby="tour-panel-title"
        aria-modal="true"
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-primary-dark to-primary text-white p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 h-9 w-9 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/30 transition-colors focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close tour panel"
          >
            <X className="h-5 w-5" />
          </button>
          <h3 id="tour-panel-title" className="font-heading text-2xl font-bold mb-2">
            Schedule a Tour
          </h3>
          <p className="text-white/85 text-sm leading-relaxed">
            We&apos;d love to show you around. Pick a time that works and we&apos;ll take care of the rest.
          </p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit}>
            <div className="space-y-5">
              <div>
                <label htmlFor="tour-name" className="block text-sm font-semibold text-text/80 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  id="tour-name"
                  placeholder="First and last name"
                  required
                  className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body"
                />
              </div>
              <div>
                <label htmlFor="tour-phone" className="block text-sm font-semibold text-text/80 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="tour-phone"
                  placeholder="(555) 000-0000"
                  required
                  className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body"
                />
              </div>
              <div>
                <label htmlFor="tour-email" className="block text-sm font-semibold text-text/80 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  id="tour-email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body"
                />
              </div>
              <div>
                <label htmlFor="tour-date" className="block text-sm font-semibold text-text/80 mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  id="tour-date"
                  className="w-full px-4 py-3.5 border-[1.5px] border-text/15 rounded-md text-text bg-white focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary-light transition-colors font-body"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-secondary text-white font-semibold py-4 rounded-md hover:bg-secondary-dark hover:-translate-y-0.5 transition-all focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
            >
              Request My Tour
            </button>
          </form>

          <p className="text-xs text-muted text-center mt-4 leading-relaxed">
            No commitment — just a friendly visit. We&apos;ll confirm your time within 24 hours.
          </p>

          <a
            href="/contact"
            className="block text-center mt-6 pt-5 border-t border-text/10 text-sm text-primary font-semibold hover:text-primary-dark transition-colors"
          >
            Want to tell us more? Visit the full tour page &rarr;
          </a>
        </div>
      </div>
    </>
  );
}
