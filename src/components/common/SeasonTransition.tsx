import React from 'react';
import { motion } from 'framer-motion';
import { useExperience } from '@/context/ExperienceContext';

/**
 * Wraps each page with a tailored GPU-friendly enter/exit transition.
 */
export const SeasonTransition: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const { performance } = useExperience();

  if (performance.reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
