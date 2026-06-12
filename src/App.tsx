import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MindMapCanvas from './components/MindMapCanvas';
import DetailPanel from './components/DetailPanel';
import { MindMapNodeData } from './types';

/* =============================================
   App — Root Component
   ============================================= */
const App: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<MindMapNodeData | null>(null);
  const [isIntroDone, setIsIntroDone] = useState(false);

  // Show intro screen for a moment, then fade out
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsIntroDone(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleNodeSelect = useCallback((node: MindMapNodeData | null) => {
    setSelectedNode(node);
  }, []);

  const handleClosePanel = useCallback(() => {
    setSelectedNode(null);
  }, []);

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-surface-dark">
      {/* ─── Intro Overlay ─── */}
      <AnimatePresence>
        {!isIntroDone && (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface-dark"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-center"
            >
              <h1
                className="text-4xl md:text-5xl font-bold mb-3 tracking-tight"
                style={{ color: '#00f0ff', textShadow: '0 0 30px rgba(0,240,255,0.3)' }}
              >
                Phạm Đình Bình
              </h1>
              <p className="text-sm font-mono text-white/40 tracking-widest uppercase">
                Product Development &bull; Production Engineer
              </p>
              <div className="mt-8 flex items-center gap-3">
                <div className="loading-ring" />
                <span className="text-xs font-mono text-white/20">
                  Mapping the mind...
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Main Canvas ─── */}
      <MindMapCanvas onNodeSelect={handleNodeSelect} />

      {/* ─── Detail Panel ─── */}
      <DetailPanel node={selectedNode} onClose={handleClosePanel} />

      {/* ─── Corner branding ─── */}
      <div className="fixed top-6 left-6 z-10 pointer-events-none select-none">
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full animate-pulse"
            style={{
              background: '#00f0ff',
              boxShadow: '0 0 6px rgba(0,240,255,0.6)',
            }}
          />
          <span className="text-xs font-mono text-white/30 tracking-widest">
            PORTFOLIO v1.0
          </span>
        </div>
      </div>

      {/* ─── Bottom-left social links ─── */}
      <div className="fixed bottom-6 left-6 z-10">
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/thanhbinhqs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/30 hover:text-white/60 transition-colors duration-200 text-sm font-mono"
          >
            GitHub
          </a>
          <span className="text-white/10">/</span>
          <a
            href="#"
            className="text-white/30 hover:text-white/60 transition-colors duration-200 text-sm font-mono"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};

export default App;
