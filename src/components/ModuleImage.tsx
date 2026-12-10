import { forwardRef, useState, type ImgHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface ModuleImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export const ModuleImage = forwardRef<HTMLImageElement, ModuleImageProps>(
  function ModuleImage({ src, srcSet, sizes, fallbackSrc, onError, ...props }, ref) {
    const [failedSource, setFailedSource] = useState<string>();
    const showFallback = Boolean(fallbackSrc && src && src === failedSource);

    return (
      <img
        {...props}
        ref={ref}
        src={showFallback ? fallbackSrc : src}
        srcSet={showFallback ? undefined : srcSet}
        sizes={showFallback ? undefined : sizes}
        onError={fallbackSrc ? (event) => {
          if (!showFallback) setFailedSource(src);
          onError?.(event);
        } : onError}
      />
    );
  },
);

export const MotionModuleImage = motion.create(ModuleImage);
