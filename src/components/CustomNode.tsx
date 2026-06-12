import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { motion } from 'framer-motion';
import { MindMapNodeData } from '../types';

/* =============================================
   Size Map
   ============================================= */
const SIZES = {
  root: { w: 220, h: 90, fontSize: 18, subSize: 12, radius: 16 },
  branch: { w: 180, h: 70, fontSize: 14, subSize: 11, radius: 14 },
  child: { w: 170, h: 64, fontSize: 13, subSize: 10, radius: 12 },
} as const;

/* =============================================
   Custom Node Component
   ============================================= */
const CustomNode: React.FC<{ data: MindMapNodeData }> = ({ data }) => {
  const { type, label, subtitle, color, glowColor, branchId, hoveredNodeId } =
    data;

  const size = SIZES[type];
  const isRoot = type === 'root';
  const isBranch = type === 'branch';

  // Determine dim state for hover effect
  const isDimmed =
    hoveredNodeId != null &&
    hoveredNodeId !== data.id &&
    branchId !== 0;

  // Determine if this node shares the same branch as the hovered node
  const hoveredNodeBranch =
    hoveredNodeId != null
      ? // Derive from id prefix: 'b1*' → 1, 'b2*' → 2, etc.
        hoveredNodeId.startsWith('b')
        ? parseInt(hoveredNodeId[1], 10)
        : 0
      : 0;

  const isRelatedBranch =
    hoveredNodeId != null &&
    branchId > 0 &&
    branchId === hoveredNodeBranch;

  return (
    <motion.div
      initial={false}
      animate={{
        opacity: isDimmed ? 0.2 : 1,
        scale: isRoot ? 1 : isRelatedBranch ? 1.05 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`
        relative flex flex-col items-center justify-center
        text-center cursor-pointer select-none
        ${isRoot ? 'pulse-root' : ''}
      `}
      style={{
        width: size.w,
        height: size.h,
        borderRadius: size.radius,
        background: isRoot
          ? `linear-gradient(135deg, ${color}cc, ${color}99)`
          : isBranch
            ? `linear-gradient(135deg, ${color}15, ${color}30)`
            : `linear-gradient(135deg, rgba(26,26,46,0.8), rgba(26,26,46,0.95))`,
        border: `1.5px solid ${color}`,
        borderColor: isDimmed
          ? `${color}20`
          : hoveredNodeId === data.id
            ? color
            : `${color}60`,
        boxShadow: isRoot
          ? undefined
          : hoveredNodeId === data.id
            ? `0 0 25px ${color}55, inset 0 1px 0 ${color}44`
            : `0 0 15px ${color}22, inset 0 1px 0 ${color}22`,
        backdropFilter: 'blur(8px)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Root glow ring */}
      {isRoot && (
        <div
          className="absolute inset-0 rounded-[inherit] opacity-60"
          style={{
            boxShadow: `0 0 30px ${glowColor}44, 0 0 60px ${glowColor}22, 0 0 90px ${glowColor}11`,
          }}
        />
      )}

      {/* "ENGINEER" badge above root */}
      {isRoot && (
        <div
          className="absolute"
          style={{
            top: -10,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 10,
            color: glowColor,
            opacity: 0.5,
            letterSpacing: 2,
            textTransform: 'uppercase',
            fontFamily: 'JetBrains Mono, monospace',
            textShadow: `0 0 10px ${glowColor}66`,
          }}
        >
          ENGINEER
        </div>
      )}

      {/* Label */}
      <span
        className={`font-semibold leading-tight ${isRoot ? 'tracking-wide' : ''}`}
        style={{
          fontSize: size.fontSize,
          color: isRoot ? '#0a0a0f' : '#e2e8f0',
          textShadow: isRoot ? `0 0 10px ${glowColor}aa` : undefined,
        }}
      >
        {label}
      </span>

      {/* Subtitle */}
      {subtitle && (
        <span
          className="font-mono mt-0.5 opacity-70"
          style={{
            fontSize: size.subSize,
            color: isRoot ? '#1a1a2e' : '#94a3b8',
          }}
        >
          {subtitle}
        </span>
      )}

      {/* Decorative bottom line for branch nodes */}
      {isBranch && (
        <div
          className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: 24,
            height: 2,
            background: color,
            opacity: 0.5,
          }}
        />
      )}

      {/* Connection Handles */}
      {isRoot && (
        <Handle
          type="source"
          position={Position.Bottom}
          style={{
            background: 'transparent',
            border: 'none',
            width: 0,
            height: 0,
          }}
        />
      )}
      {!isRoot && (
        <Handle
          type="target"
          position={Position.Top}
          style={{
            background: color,
            border: `2px solid ${color}`,
            width: 8,
            height: 8,
            opacity: 0.6,
          }}
        />
      )}
      {!isRoot && (
        <Handle
          type="source"
          position={Position.Bottom}
          style={{
            background: 'transparent',
            border: 'none',
            width: 0,
            height: 0,
          }}
        />
      )}
    </motion.div>
  );
};

export default memo(CustomNode);
