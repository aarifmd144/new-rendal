import React from 'react';
import { cn } from '../utils/cn';

const Loader = ({ className }) => {
  return (
    <div className={cn('flex items-center justify-center', className)}>
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
    </div>
  );
};

export default Loader;
