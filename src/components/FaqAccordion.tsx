import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/faqs';
import { Link } from '../router';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="space-y-3.5">
      {items.map((item) => (
        <details
          key={item.id}
          className="group rounded-[20px] bg-card border border-line px-6 py-5 transition-colors hover:border-terracotta/40"
        >
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-left [&::-webkit-details-marker]:hidden">
            <span className="font-sans font-medium text-[17px] sm:text-[18px] text-charcoal leading-snug">
              {item.question}
            </span>
            <span
              className="w-9 h-9 rounded-full bg-sand text-charcoal inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            >
              <ChevronDown className="w-4 h-4" />
            </span>
          </summary>
          <p className="mt-3.5 pr-12 text-[15px] text-muted leading-relaxed max-w-[65ch]">
            {item.answer}
            {item.link && (
              <Link
                href={item.link.href}
                className="text-charcoal underline underline-offset-2 hover:text-terracotta"
              >
                {item.link.label}
              </Link>
            )}
            {item.answerAfterLink || ''}
          </p>
        </details>
      ))}
    </div>
  );
}
