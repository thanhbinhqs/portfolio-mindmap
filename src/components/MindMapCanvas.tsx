import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReactFlow, {
  Node,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
  ReactFlowInstance,
  Background,
  BackgroundVariant,
  useReactFlow,
  SelectionMode,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';

import CustomNode from './CustomNode';
import StarField from './StarField';
import { allNodes, allEdges } from '../data/mindmap-data';
import { MindMapNodeData } from '../types';

/* =============================================
   Node Types
   ============================================= */
const nodeTypes = {
  customNode: CustomNode,
};

/* =============================================
   Flow Inner — uses ReactFlow hooks
   ============================================= */
const FlowInner: React.FC<{
  onNodeSelect: (node: MindMapNodeData | null) => void;
}> = ({ onNodeSelect }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(allNodes);
  const [edges, , onEdgesChange] = useEdgesState(allEdges);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const rfInstance = useReactFlow();
  const initialAnimationDone = useRef(false);
  const [isLoading, setIsLoading] = useState(true);

  /* ─── Mouse tracking for parallax ─────── */
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  /* ─── Initialize handlers in node data on mount ─── */
  useEffect(() => {
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: {
          ...n.data,
          hoveredNodeId: null,
        },
      })),
    );
    // Only on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ─── Sync hoveredNodeId to nodes ─────── */
  useEffect(() => {
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: {
          ...n.data,
          hoveredNodeId,
        },
      })),
    );
  }, [hoveredNodeId, setNodes]);

  /* ─── Initial GSAP Stagger Animation ─────── */
  useEffect(() => {
    if (initialAnimationDone.current) return;
    initialAnimationDone.current = true;

    const timer = setTimeout(() => {
      const nodeEls = document.querySelectorAll('.react-flow__node');
      const edgePaths = document.querySelectorAll('.react-flow__edge-path');

      if (nodeEls.length === 0) {
        requestAnimationFrame(() => {
          const retryNodes = document.querySelectorAll('.react-flow__node');
          const retryEdges = document.querySelectorAll('.react-flow__edge-path');
          if (retryNodes.length === 0) {
            setIsLoading(false);
            return;
          }
          runAnimation(retryNodes, retryEdges);
        });
        return;
      }

      runAnimation(nodeEls, edgePaths);
    }, 100);

    function runAnimation(
      nodeElements: NodeListOf<Element>,
      edgePathElements: NodeListOf<Element>,
    ) {
      const tl = gsap.timeline({
        onComplete: () => setIsLoading(false),
      });

      tl.set(nodeElements, {
        scale: 0,
        opacity: 0,
        transformOrigin: 'center center',
      });

      tl.to(nodeElements, {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.04,
        ease: 'back.out(1.7)',
      });

      edgePathElements.forEach((path) => {
        const el = path as SVGPathElement;
        const length = el.getTotalLength ? el.getTotalLength() : 200;
        tl.set(el, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 0.4,
        }, 0);
        tl.to(el, {
          strokeDashoffset: 0,
          duration: 0.5,
          ease: 'power2.out',
        }, 0.35);
      });
    }

    return () => clearTimeout(timer);
  }, []);

  /* ─── React Flow Node Click Handler ─────── */
  const onFlowNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node<MindMapNodeData>) => {
      const nodeData = node.data;

      // Center the view on the clicked node with smooth animation
      rfInstance.setCenter(node.position.x, node.position.y, {
        zoom: 1.2,
        duration: 600,
      });

      // Update selected state
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          selected: n.id === node.id,
          data: { ...n.data, selected: n.id === node.id, hoveredNodeId },
        })),
      );

      // Show detail panel
      onNodeSelect(nodeData);
    },
    [rfInstance, onNodeSelect, hoveredNodeId, setNodes],
  );

  /* ─── React Flow Hover Handlers ─────── */
  const onFlowNodeMouseEnter = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      setHoveredNodeId(node.id);
    },
    [],
  );

  const onFlowNodeMouseLeave = useCallback(() => {
    setHoveredNodeId(null);
  }, []);

  /* ─── Pane click: deselect ─────── */
  const onPaneClick = useCallback(() => {
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        selected: false,
        data: { ...n.data, selected: false, hoveredNodeId: null },
      })),
    );
    setHoveredNodeId(null);
    onNodeSelect(null);
  }, [setNodes, onNodeSelect]);

  /* ─── Fit view after animation ─────── */
  const onInit = useCallback((_instance: ReactFlowInstance) => {
    setTimeout(() => {
      _instance.fitView({ padding: 0.18, duration: 400 });
    }, 1800);
  }, []);

  return (
    <div className="w-full h-full relative">
      {/* Star Field Background */}
      <StarField mouseX={mousePos.x} mouseY={mousePos.y} />

      {/* Vignette & Ambient Depth Overlay */}
      <div className="vignette-overlay" />

      {/* Loading Overlay */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="loading-ring" />
            <span className="text-xs font-mono text-white/30 tracking-widest uppercase">
              Initializing Network
            </span>
          </div>
        </motion.div>
      )}

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        onInit={onInit}
        onNodeClick={onFlowNodeClick}
        onNodeMouseEnter={onFlowNodeMouseEnter}
        onNodeMouseLeave={onFlowNodeMouseLeave}
        onPaneClick={onPaneClick}
        fitView={false}
        minZoom={0.2}
        maxZoom={2.5}
        defaultViewport={{ x: 0, y: 0, zoom: 0.65 }}
        selectionMode={SelectionMode.Partial}
        deleteKeyCode={null}
        multiSelectionKeyCode={null}
        snapToGrid={false}
        className="cyber-bg"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.5}
          color="rgba(0, 240, 255, 0.08)"
        />
      </ReactFlow>

      {/* Hint text */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-white/20 z-10 pointer-events-none select-none">
        Click a node to explore · Scroll to zoom · Drag to pan
      </div>
    </div>
  );
};

/* =============================================
   MindMapCanvas — wraps with provider
   ============================================= */
const MindMapCanvas: React.FC<{
  onNodeSelect: (node: MindMapNodeData | null) => void;
}> = ({ onNodeSelect }) => {
  return (
    <ReactFlowProvider>
      <FlowInner onNodeSelect={onNodeSelect} />
    </ReactFlowProvider>
  );
};

export default MindMapCanvas;
