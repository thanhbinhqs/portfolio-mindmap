import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DetailPanelProps } from '../types';

/* =============================================
   Detail Panel — Glassmorphism Side Panel
   ============================================= */
const DetailPanel: React.FC<DetailPanelProps> = ({ node, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (node) {
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [node, onClose]);

  // Close on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        (e.target as HTMLElement).closest('.react-flow__node') == null
      ) {
        // Don't auto-close; let user interact with graph
      }
    };
    if (node) {
      window.addEventListener('mousedown', handleClick);
      return () => window.removeEventListener('mousedown', handleClick);
    }
  }, [node]);

  if (!node) return null;

  const { detail } = node;
  if (!detail) {
    return (
      <AnimatePresence>
        <motion.div
          key="no-detail"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="glass-panel rounded-2xl p-6 text-center font-mono text-sm text-white/40"
          style={{
            position: 'fixed',
            ...(isMobile ? { bottom: 20, left: 16, right: 16 } : { right: 24, top: '50%', transform: 'translateY(-50%)', width: 400 }),
            zIndex: 40,
          }}
        >
          Select a node to explore
        </motion.div>
      </AnimatePresence>
    );
  }

  // Mobile: bottom sheet; Desktop: side panel
  const panelVariants = isMobile
    ? {
        initial: { y: '100%', opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: '100%', opacity: 0 },
      }
    : {
        initial: { x: 420, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: 420, opacity: 0 },
      };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={node.id}
        ref={panelRef}
        variants={panelVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 260,
          mass: 0.8,
        }}
        className={isMobile ? 'bottom-sheet glass-panel-strong p-6 pt-4' : 'glass-panel-strong rounded-2xl p-6'}
        style={
          isMobile
            ? { zIndex: 40 }
            : {
                position: 'fixed',
                right: 24,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 420,
                maxHeight: '85vh',
                overflowY: 'auto',
                zIndex: 40,
                borderRadius: 20,
              }
        }
      >
        {/* Mobile drag handle */}
        {isMobile && <div className="bottom-sheet-handle" />}

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full
                     bg-white/5 hover:bg-white/10 border border-white/10
                     text-white/60 hover:text-white transition-all duration-200
                     font-mono text-sm"
          aria-label="Close panel"
        >
          ✕
        </button>

        {/* Accent color bar */}
        <div
          className="absolute top-0 left-6 right-6 h-0.5 rounded-full"
          style={{ background: node.color, opacity: 0.6 }}
        />

        {/* Title & Subtitle */}
        <div className="mb-5 mt-1">
          <h2
            className="text-xl font-bold leading-tight"
            style={{ color: node.color }}
          >
            {detail.title}
          </h2>
          {detail.subtitle && (
            <p className="text-sm font-mono text-white/50 mt-1">
              {detail.subtitle}
            </p>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-white/70 leading-relaxed mb-5 font-light">
          {detail.description}
        </p>

        {/* Technologies */}
        <div className="mb-5">
          <h3 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3">
            Technologies
          </h3>
          <div className="flex flex-wrap gap-2">
            {detail.technologies.map((tech) => (
              <span
                key={tech}
                className="tech-badge"
                style={{
                  borderColor: `${node.color}44`,
                  color: node.color,
                  background: `${node.color}0a`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3">
            Key Highlights
          </h3>
          <ul className="space-y-2">
            {detail.highlights.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="flex items-start gap-3 text-sm text-white/70"
              >
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: node.color }}
                />
                {item}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Node type indicator */}
        <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2">
          <span
            className="text-[10px] font-mono uppercase tracking-widest"
            style={{ color: `${node.color}88` }}
          >
            {node.type === 'root'
              ? '● Root Node'
              : node.type === 'branch'
                ? '◆ Branch Node'
                : '◇ Leaf Node'}
          </span>
          <span className="text-white/20 mx-1">·</span>
          <span className="text-[10px] font-mono text-white/30">
            Click graph to explore
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DetailPanel;
