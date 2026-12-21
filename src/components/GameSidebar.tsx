import { useEffect, useRef } from 'react';
import { RotateCcw, Trash2, Undo2 } from 'lucide-react';
import { BOARD_THEMES, I18N } from '../chess/i18n';
import type {
  BoardThemeId,
  BotLevel,
  GameOutcome,
  Language,
  MatchLogEntry,
  MoveRecord,
} from '../chess/types';

interface GameSidebarProps {
  lang: Language;
  botLevel: BotLevel;
  boardTheme: BoardThemeId;
  wins: number;
  moveLog: MoveRecord[];
  matchLog: MatchLogEntry[];
  statusText: string;
  isCheck: boolean;
  outcome: GameOutcome;
  canUndo: boolean;
  isBotThinking: boolean;
  onBotLevelChange: (level: BotLevel) => void;
  onBoardThemeChange: (theme: BoardThemeId) => void;
  onUndo: () => void;
  onReset: () => void;
  onClearMatchLog: () => void;
}

interface MovePair {
  num: number;
  white: string;
  black: string;
}

export function GameSidebar({
  lang,
  botLevel,
  boardTheme,
  wins,
  moveLog,
  matchLog,
  statusText,
  isCheck,
  outcome,
  canUndo,
  isBotThinking,
  onBotLevelChange,
  onBoardThemeChange,
  onUndo,
  onReset,
  onClearMatchLog,
}: GameSidebarProps) {
  const t = I18N[lang];
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const pairs: MovePair[] = [];
  for (let i = 0; i < moveLog.length; i += 2) {
    pairs.push({
      num: moveLog[i].moveNumber,
      white: moveLog[i].notation,
      black: moveLog[i + 1]?.notation ?? '',
    });
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [moveLog.length]);

  const statusToneClass =
    outcome.type === 'checkmate' && outcome.winner === 'w'
      ? 'text-emerald-700 dark:text-emerald-400'
      : outcome.type === 'checkmate' || isCheck
        ? 'text-red-700 dark:text-red-400'
        : isBotThinking
          ? 'text-[#9c6a24] dark:text-[#e0b266]'
          : 'text-stone-900 dark:text-slate-100';

  return (
    <aside className="flex flex-col gap-4 w-full min-w-0">
      {/* Unified Control Panel */}
      <div className="rounded-xl bg-white dark:bg-[#161b22] border border-stone-200 dark:border-slate-800/90 shadow-sm p-4 sm:p-5 flex flex-col gap-5">
        {/* Live Status & Stats */}
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-stone-200 dark:border-slate-800">
          <div className="min-w-0">
            <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
              {t.chessStatusLabel}
            </div>
            <div
              data-testid="chess-status"
              className={`mt-1 text-base font-semibold leading-snug ${statusToneClass}`}
            >
              {statusText}
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 text-right">
            <div>
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                {t.chessMovesLabel}
              </div>
              <div
                data-testid="moves-count"
                className="font-mono text-lg font-semibold tabular-nums leading-tight text-stone-900 dark:text-slate-100"
              >
                {moveLog.length}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                {t.chessBestLabel}
              </div>
              <div
                data-testid="wins-count"
                className="font-mono text-lg font-semibold tabular-nums leading-tight text-[#9c6a24] dark:text-[#d4a259]"
              >
                {wins}
              </div>
            </div>
          </div>
        </div>

        {/* Bot Mode + Primary Actions */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-stone-600 dark:text-slate-400 whitespace-nowrap">
              {t.chessLevelLabel}
            </span>
            <div
              className="inline-flex items-center p-1 rounded-lg bg-stone-100 dark:bg-[#202733] border border-stone-200/80 dark:border-slate-700/60"
              role="group"
              aria-label={t.chessLevelLabel}
            >
              <button
                type="button"
                aria-pressed={botLevel === 'medium'}
                onClick={() => onBotLevelChange('medium')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  botLevel === 'medium'
                    ? 'bg-white dark:bg-[#313c4d] text-stone-900 dark:text-slate-50 shadow-sm'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
                }`}
              >
                {t.chessMedium}
              </button>
              <button
                type="button"
                aria-pressed={botLevel === 'pro'}
                onClick={() => onBotLevelChange('pro')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  botLevel === 'pro'
                    ? 'bg-white dark:bg-[#313c4d] text-stone-900 dark:text-slate-50 shadow-sm'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
                }`}
              >
                {t.chessPro}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-stone-300 dark:border-slate-700 bg-stone-50 hover:bg-stone-100 dark:bg-[#1f2632] dark:hover:bg-[#293241] text-stone-800 dark:text-slate-100 text-sm font-semibold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <Undo2 className="w-4 h-4 shrink-0" />
              <span>{t.chessUndoBtn}</span>
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#9c6a24] hover:bg-[#875a1c] dark:bg-[#d4a259] dark:hover:bg-[#e0b069] text-white dark:text-[#15120d] text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{t.chessResetBtn}</span>
            </button>
          </div>
        </div>

        {/* Board Theme Swatches */}
        <div className="pt-4 border-t border-stone-200 dark:border-slate-800 flex flex-col gap-2.5">
          <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
            {t.boardSkinLabel}
          </span>
          <div className="grid grid-cols-4 gap-2">
            {BOARD_THEMES.map((item) => {
              const active = boardTheme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onBoardThemeChange(item.id)}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                    active
                      ? 'bg-amber-50 dark:bg-[#d4a259]/15 border-[#b88232] dark:border-[#d4a259] text-stone-900 dark:text-slate-100'
                      : 'bg-stone-50 dark:bg-[#1c222d] border-stone-200 dark:border-slate-700/70 text-stone-600 dark:text-slate-400 hover:border-stone-300 dark:hover:border-slate-600'
                  }`}
                >
                  <span className="w-7 h-7 rounded-[4px] overflow-hidden grid grid-cols-2 grid-rows-2 border border-black/15">
                    <span style={{ backgroundColor: item.light }} />
                    <span style={{ backgroundColor: item.dark }} />
                    <span style={{ backgroundColor: item.dark }} />
                    <span style={{ backgroundColor: item.light }} />
                  </span>
                  <span className="leading-none truncate max-w-full">{item.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column SAN Move List */}
        <div className="pt-4 border-t border-stone-200 dark:border-slate-800 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
              {t.moveListTitle}
            </span>
            <span className="text-xs font-mono text-stone-500 dark:text-slate-500 tabular-nums">
              {pairs.length > 0 ? `${pairs.length}` : '0'}
            </span>
          </div>

          <div
            ref={scrollRef}
            className="h-[172px] overflow-y-auto rounded-lg bg-stone-50 dark:bg-[#10141a] border border-stone-200/90 dark:border-slate-800/90"
            data-testid="move-list"
          >
            {pairs.length === 0 ? (
              <div className="h-full flex items-center justify-center px-4 text-center text-xs text-stone-500 dark:text-slate-500 leading-relaxed">
                {t.moveListEmpty}
              </div>
            ) : (
              <table className="w-full text-xs font-mono border-collapse">
                <thead className="sticky top-0 bg-stone-100 dark:bg-[#19202a] text-stone-500 dark:text-slate-400">
                  <tr>
                    <th className="w-10 py-1.5 pl-3 text-left font-medium">{t.colMoveNum}</th>
                    <th className="py-1.5 px-2 text-left font-medium">{t.colWhite}</th>
                    <th className="py-1.5 pr-3 text-left font-medium">{t.colBlack}</th>
                  </tr>
                </thead>
                <tbody>
                  {pairs.map((p, idx) => {
                    const isLatestRow = idx === pairs.length - 1;
                    return (
                      <tr
                        key={p.num}
                        className={`border-t border-stone-200/60 dark:border-slate-800/60 ${
                          isLatestRow ? 'bg-amber-50/70 dark:bg-[#d4a259]/10' : ''
                        }`}
                      >
                        <td className="py-1.5 pl-3 text-stone-400 dark:text-slate-500 tabular-nums">
                          {p.num}.
                        </td>
                        <td className="py-1.5 px-2 font-semibold text-stone-800 dark:text-slate-100">
                          {p.white}
                        </td>
                        <td className="py-1.5 pr-3 font-semibold text-stone-700 dark:text-slate-300">
                          {p.black || '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Match Result Log */}
      <div className="rounded-xl bg-white dark:bg-[#161b22] border border-stone-200 dark:border-slate-800/90 shadow-sm p-4 sm:p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold text-stone-600 dark:text-slate-400">
            {t.logTitleLabel}
          </h2>
          {matchLog.length > 0 && (
            <button
              type="button"
              onClick={onClearMatchLog}
              className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 cursor-pointer transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.clearLogBtn}</span>
            </button>
          )}
        </div>

        {matchLog.length === 0 ? (
          <p className="text-xs text-stone-500 dark:text-slate-500 leading-relaxed">
            {t.logEmpty}
          </p>
        ) : (
          <ul className="flex flex-col gap-1.5 max-h-[160px] overflow-y-auto">
            {matchLog.map((entry) => {
              const resultLabel =
                entry.result === 'win'
                  ? t.resultWin
                  : entry.result === 'loss'
                    ? t.resultLoss
                    : t.resultDraw;
              const resultColor =
                entry.result === 'win'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : entry.result === 'loss'
                    ? 'text-red-700 dark:text-red-400'
                    : 'text-stone-600 dark:text-slate-300';
              return (
                <li
                  key={entry.id}
                  className="flex items-center justify-between gap-2 text-xs py-1.5 border-b last:border-b-0 border-stone-100 dark:border-slate-800/70"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-stone-400 dark:text-slate-500 tabular-nums shrink-0">
                      {entry.time}
                    </span>
                    <span className={`font-semibold ${resultColor}`}>{resultLabel}</span>
                    <span className="text-stone-500 dark:text-slate-400">
                      · {entry.level === 'pro' ? t.chessPro : t.chessMedium}
                    </span>
                  </div>
                  <span className="font-mono text-stone-500 dark:text-slate-400 tabular-nums shrink-0">
                    {entry.moves} {lang === 'id' ? 'lkh' : 'mv'}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
