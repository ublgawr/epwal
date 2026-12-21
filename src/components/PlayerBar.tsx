import type { PieceColor, PieceType } from '../chess/types';
import { ChessPiece } from './ChessPiece';

interface PlayerBarProps {
  name: string;
  sideLabel: string;
  color: PieceColor;
  isActive: boolean;
  activeLabel?: string;
  capturedPieces: PieceType[];
  materialAdvantage: number;
  subtitle?: string;
}

export function PlayerBar({
  name,
  sideLabel,
  color,
  isActive,
  activeLabel,
  capturedPieces,
  materialAdvantage,
  subtitle,
}: PlayerBarProps) {
  const capturedColor: PieceColor = color === 'w' ? 'b' : 'w';

  return (
    <div
      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-colors ${
        isActive
          ? 'bg-white dark:bg-[#19202a] border-[#c49245]/60 dark:border-[#d4a259]/55 shadow-sm'
          : 'bg-stone-100/80 dark:bg-[#141921] border-stone-200/90 dark:border-slate-800/90'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
            color === 'w'
              ? 'bg-stone-50 dark:bg-[#232b36] border-stone-200 dark:border-slate-600/80'
              : 'bg-stone-200/90 dark:bg-[#313b4b] border-stone-300 dark:border-slate-500/50'
          }`}
        >
          <ChessPiece piece={`${color}K`} className="w-7 h-7" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-stone-900 dark:text-slate-100 leading-tight truncate">
            <span>{name}</span>
            <span className="text-xs font-normal text-stone-500 dark:text-slate-400">
              · {sideLabel}
            </span>
            {subtitle && (
              <span className="text-xs font-normal text-stone-500 dark:text-slate-400">
                · {subtitle}
              </span>
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-0.5 min-h-[18px] flex-wrap">
            {capturedPieces.map((pt, idx) => (
              <ChessPiece
                key={`${pt}-${idx}`}
                piece={`${capturedColor}${pt}`}
                className="w-4 h-4 -mr-1 opacity-90"
              />
            ))}
            {materialAdvantage > 0 && (
              <span className="ml-2 text-xs font-mono font-semibold tabular-nums text-stone-600 dark:text-slate-300">
                +{materialAdvantage}
              </span>
            )}
          </div>
        </div>
      </div>

      {isActive && activeLabel && (
        <span className="text-xs font-semibold text-[#9c6a24] dark:text-[#e0b266] whitespace-nowrap shrink-0">
          {activeLabel}
        </span>
      )}
    </div>
  );
}
