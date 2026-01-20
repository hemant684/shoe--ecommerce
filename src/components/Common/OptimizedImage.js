import React, { useState } from 'react';

const OptimizedImage = ({ src, alt, className = '', onLoad, onError, hoverZoom = false, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(true);
    onError?.();
  };

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!isLoaded && (
        <div className={`bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse absolute inset-0`} />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={handleLoad}
        onError={handleError}
        className={`${className} transition-all duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${hoverZoom && isHovered ? 'scale-110' : 'scale-100'}`}
        {...props}
      />
      {hasError && (
        <div className={`bg-gray-300 flex items-center justify-center text-gray-500 absolute inset-0`}>
          📷 Image not available
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;
