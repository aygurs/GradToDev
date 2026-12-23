import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';

// Native disclosure keeps click, keyboard and screen-reader behaviour
// consistent without introducing a separate state-management layer.
export function Accordion({
  title,
  children,
  className = '',
}: {
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={`accordion ${className}`}>
      <summary className="accordion-summary">
        <span className="accordion-title">{title}</span>
        <ChevronDown className="accordion-chevron" aria-hidden="true" />
      </summary>
      <div className="accordion-content">{children}</div>
    </details>
  );
}
