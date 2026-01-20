import React from 'react';

const Skeleton = ({ className = '', style = {} }) => {
  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded-md ${className}`}
      style={style}
      aria-hidden
    />
  );
};

export default Skeleton;
