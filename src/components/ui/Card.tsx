import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'glass' | 'dark';
}

export const Card = ({ children, className = '', variant = 'glass' }: CardProps) => {
  const styles = variant === 'glass' ? 'glass' : 'glass-dark';
  return (
    <div className={`${styles} rounded-3xl p-6 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${className}`}>
      {children}
    </div>
  );
};
