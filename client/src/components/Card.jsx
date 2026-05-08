import React from 'react';
import { cn } from '../utils/cn';

// Memoize Card component to prevent unnecessary re-renders when parent state changes
const Card = React.memo(({ children, className }) => {
  return (
    <div className={cn('bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden', className)}>
      {children}
    </div>
  );
});

export default Card;
