import { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, padding = true, onClick }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-gray-800 border border-gray-700 rounded-lg shadow-lg',
        padding && 'p-6',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
