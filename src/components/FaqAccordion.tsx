"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCategory {
  title: string;
  items: FaqItem[];
}

interface FaqAccordionProps {
  categories?: FaqCategory[];
}

export function FaqAccordion({ categories = [] }: FaqAccordionProps) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const cats = categories ?? [];
  if (cats.length === 0) return null;

  const currentItems = cats[activeCategory]?.items ?? [];

  return (
    <div>
      {/* Category tabs */}
      {cats.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {cats.map((cat, i) => (
            <button
              key={cat.title}
              onClick={() => {
                setActiveCategory(i);
                setOpenIndex(0);
              }}
              className={`px-5 py-2.5 rounded-md text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary ${
                i === activeCategory
                  ? "bg-primary text-white shadow-md"
                  : "bg-surface text-text/70 hover:bg-primary-light hover:text-primary-dark"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      )}

      {/* Accordion items */}
      <div className="space-y-3">
        {currentItems.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className={`bg-white rounded-md border transition-colors duration-200 ${
                isOpen ? "border-primary/20 shadow-sm" : "border-text/5"
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset rounded-md"
                aria-expanded={isOpen}
              >
                <span className="font-heading text-lg font-semibold text-text pr-4">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-primary" : "text-text/30"
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                className="grid transition-[grid-template-rows] duration-200"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6">
                    <p className="text-text/70 leading-relaxed font-body">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
