import type { ReactNode } from 'react';

export function NavGroup({
  title,
  children,
  className = '',
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`nav-group ${className}`}>
      <p className="nav-group-title">{title}</p>
      {children}
    </div>
  );
}
