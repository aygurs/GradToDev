import { getBookDesign } from '../data/library';

export function BookCover({ topicId, className = '' }: { topicId: string; className?: string }) {
  const { colour, icon: Icon, symbol } = getBookDesign(topicId);
  return (
    <div className={`book-cover book-${colour} ${className}`} aria-hidden="true">
      <span className="book-spine" />
      <span className="book-face">
        {topicId === 'js-array-methods' ? (
          <span className="array-symbol">
            <span>[</span>
            <i />
            <i />
            <i />
            <span>]</span>
          </span>
        ) : topicId === 'react-ui-patterns' ? (
          <span className="react-symbol">
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6">
              <ellipse cx="32" cy="32" rx="29" ry="11" />
              <ellipse cx="32" cy="32" rx="29" ry="11" transform="rotate(60 32 32)" />
              <ellipse cx="32" cy="32" rx="29" ry="11" transform="rotate(120 32 32)" />
              <circle cx="32" cy="32" r="4" fill="currentColor" stroke="none" />
            </svg>
          </span>
        ) : Icon ? (
          <Icon strokeWidth={1.8} />
        ) : (
          <span className={`book-symbol ${symbol === 'TS' ? 'typescript-symbol' : ''}`}>
            {symbol}
          </span>
        )}
      </span>
    </div>
  );
}
