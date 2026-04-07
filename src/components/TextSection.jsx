'use client';
import { motion } from 'framer-motion';

export default function TextSection({ children, align = 'center', spacer = false }) {
  if (spacer) {
    return <div style={{ height: '50vh', pointerEvents: 'none' }}></div>;
  }
  return (
    <section 
      className="story-section" 
      style={{ 
        alignItems: align === 'center' ? 'center' : (align === 'left' ? 'flex-start' : 'flex-end'), 
        textAlign: align 
      }}
    >
      <motion.div 
        className="text-wrapper"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-20%", once: false, amount: 0.5 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} 
      >
        {children}
      </motion.div>
    </section>
  );
}
