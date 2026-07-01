import React from 'react';
import { ShieldCheck, ShieldAlert, FileCode } from 'lucide-react';
import type { Evidence } from '../types';

interface EvidenceRowProps {
  evidence: Evidence;
}

export const EvidenceRow: React.FC<EvidenceRowProps> = ({ evidence }) => {
  const { skill, proof, confidence } = evidence;

  // Determine confidence status and colors
  const isHigh = confidence >= 80;
  const isLow = confidence < 50;

  const confidenceColor = isHigh
    ? 'text-rust font-bold'
    : isLow
    ? 'text-stone-400 font-medium line-through'
    : 'text-stone-600 font-semibold';

  return (
    <div className="py-4 border-b border-stone-200/60 last:border-b-0">
      {/* Header Line (Claim + Dot Leader + Confidence) */}
      <div className="flex items-center justify-between text-sm md:text-base mb-2">
        <span className="font-serif font-bold text-navy-dark tracking-wide flex items-center gap-2">
          {isHigh ? (
            <ShieldCheck className="w-4 h-4 text-rust flex-shrink-0" />
          ) : isLow ? (
            <ShieldAlert className="w-4 h-4 text-stone-400 flex-shrink-0" />
          ) : (
            <FileCode className="w-4 h-4 text-stone-500 flex-shrink-0" />
          )}
          {skill}
        </span>
        <div className="dot-leader hidden sm:block"></div>
        <span className={`mono-data text-right ${confidenceColor}`}>
          {confidence}% CONFIDENCE
        </span>
      </div>

      {/* Audit Receipt Block */}
      <div className="bg-paper-dark/80 border border-stone-200/80 p-3.5 rounded-sm shadow-inner relative overflow-hidden">
        {/* Subtle background watermark for a receipt stamp */}
        <div className="absolute right-2 bottom-2 text-stone-300/30 font-mono text-[10px] pointer-events-none select-none tracking-widest uppercase">
          VERIFIED SECURE
        </div>
        
        {/* Monospace Code Citation */}
        <div className="text-xs md:text-sm font-mono text-stone-700 leading-relaxed break-words whitespace-pre-wrap">
          <span className="text-rust/80 font-bold block mb-1">EVIDENCE AUDIT RECORD:</span>
          {proof}
        </div>
        
        {/* Lower confidence flag */}
        {isLow && (
          <div className="mt-2 text-[10px] uppercase font-mono tracking-wider text-amber-700 bg-amber-50 border border-amber-200/55 px-2 py-0.5 rounded-sm inline-block">
            ⚠ Flagged: Insufficient original contributions. Repository may be cloned or boilerplate.
          </div>
        )}
      </div>
    </div>
  );
};
