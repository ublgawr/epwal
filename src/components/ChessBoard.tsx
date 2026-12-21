import { BOARD_THEME_MAP, I18N } from '../chess/i18n';
import type {
  BoardThemeId,
  ChessMove,
  ChessState,
  GameOutcome,
  Language,
  PieceType,
  SquareCoord,
} from '../chess/types';
import { ChessPiece } from './ChessPiece';

interface ChessBoardProps {
  state: ChessState;
  boardTheme: BoardThemeId;
  selected: SquareCoord | null;
  legalMoves: ChessMove[];
  lastMove: ChessMove | null;
  checkSquare: SquareCoord | null;
  pendingPromo: { fr: number; fc: number; tr: number; tc: number } | null;
  outcome: GameOutcome;
  showOutcomeModal: boolean;
  totalMoves: number;
  wins: number;
  lang: Language;
  lastMoveKey: string;
  onSquareClick: (r: number, c: number) => void;
  onPromote: (promo: Exclude<PieceType, 'P' | 'K'>) => void;
  onCancelPromo: () => void;
  onRestart: () => void;
  onDismissOutcome: () => void;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const PROMO_PIECES: Array<Exclude<PieceType, 'P' | 'K'>> = ['Q', 'R', 'B', 'N'];

export function ChessBoard({
  state,
  boardTheme,
  selected,
  legalMoves,
  lastMove,
  checkSquare,
  pendingPromo,
  outcome,
  showOutcomeModal,
  totalMoves,
  wins,
  lang,
  lastMoveKey,
  onSquareClick,
  onPromote,
  onCancelPromo,
  onRestart,
  onDismissOutcome,
}: ChessBoardProps) {
  const theme = BOARD_THEME_MAP[boardTheme];
  const t = I18N[lang];

  return (
    <div
      className="relative w-full aspect-square rounded-xl p-2 sm:p-2.5 shadow-xl select-none"
      style={{ backgroundColor: theme.frame }}
    >
      <div
        className="relative w-full h-full grid grid-cols-8 grid-rows-8 rounded-[6px] overflow-hidden"
        role="grid"
        aria-label={lang === 'id' ? 'Papan Catur' : 'Chess Board'}
        data-testid="chess-board"
      >
        {state.board.map((row, r) =>
          row.map((piece, c) => {
            const isLight = (r + c) % 2 === 0;
            const isSelected = selected !== null && selected.r === r && selected.c === c;
            const legalMatch = legalMoves.find((m) => m.tr === r && m.tc === c);
            const isLegal = Boolean(legalMatch);
            const isCapture = isLegal && (Boolean(piece) || Boolean(legalMatch?.enPassant));
            const isLastFrom = lastMove !== null && lastMove.fr === r && lastMove.fc === c;
            const isLastTo = lastMove !== null && lastMove.tr === r && lastMove.tc === c;
            const isCheck = checkSquare !== null && checkSquare.r === r && checkSquare.c === c;
            const squareName = `${FILES[c]}${8 - r}`;

            const bg = isLight ? theme.light : theme.dark;
            const coordColor = isLight ? theme.coordLight : theme.coordDark;
            const pieceLabel = piece
              ? ` ${piece[0] === 'w' ? (lang === 'id' ? 'Putih' : 'White') : (lang === 'id' ? 'Hitam' : 'Black')} ${piece[1]}`
              : '';

            return (
              <button
                key={squareName}
                type="button"
                role="gridcell"
                data-square={squareName}
                aria-label={`${squareName}${pieceLabel}${isCapture ? (lang === 'id' ? ' (makan)' : ' (capture)') : isLegal ? (lang === 'id' ? ' (tujuan)' : ' (legal move)') : ''}`}
                onClick={() => onSquareClick(r, c)}
                className="relative flex items-center justify-center w-full h-full p-0 border-0 cursor-pointer transition-transform duration-100 focus-visible:z-30 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber-400"
                style={{ backgroundColor: bg }}
              >
                {/* Last move highlight tint */}
                {(isLastFrom || isLastTo) && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundColor: isLastTo
                        ? 'rgba(234, 179, 8, 0.36)'
                        : 'rgba(234, 179, 8, 0.24)',
                    }}
                  />
                )}

                {/* Selected square tint */}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundColor: 'rgba(217, 155, 56, 0.44)',
                      boxShadow: 'inset 0 0 0 3px rgba(245, 194, 102, 0.9)',
                    }}
                  />
                )}

                {/* Check radial glow */}
                {isCheck && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(220, 38, 38, 0.88) 0%, rgba(185, 28, 28, 0.58) 58%, rgba(185, 28, 28, 0.05) 100%)',
                    }}
                  />
                )}

                {/* Rank coordinate (left column) */}
                {c === 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-[2px] left-[3px] text-[9px] sm:text-[10px] font-mono font-semibold leading-none pointer-events-none opacity-85 z-10"
                    style={{ color: coordColor }}
                  >
                    {8 - r}
                  </span>
                )}

                {/* File coordinate (bottom row) */}
                {r === 7 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[2px] right-[3px] text-[9px] sm:text-[10px] font-mono font-semibold leading-none pointer-events-none opacity-85 z-10"
                    style={{ color: coordColor }}
                  >
                    {FILES[c]}
                  </span>
                )}

                {/* Chess piece vector */}
                {piece && (
                  <ChessPiece
                    key={isLastTo ? `${squareName}-${lastMoveKey}` : squareName}
                    piece={piece}
                    className={`relative z-10 w-[81%] h-[81%] pointer-events-none ${
                      isLastTo ? 'animate-piece-pop' : ''
                    } ${isSelected ? 'scale-105 transition-transform duration-150' : ''}`}
                  />
                )}

                {/* Legal empty square indicator dot */}
                {isLegal && !isCapture && (
                  <span
                    aria-hidden="true"
                    className="relative z-20 w-[26%] h-[26%] rounded-full pointer-events-none"
                    style={{
                      backgroundColor: 'rgba(16, 185, 129, 0.78)',
                    }}
                  />
                )}

                {/* Legal capture indicator ring */}
                {isCapture && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-[5%] z-20 rounded-full pointer-events-none"
                    style={{
                      border: '3.5px solid rgba(220, 38, 38, 0.85)',
                    }}
                  />
                )}
              </button>
            );
          })
        )}

        {/* Pawn promotion picker overlay */}
        {pendingPromo && (
          <div
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/55 p-4 animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-label={t.chessPromoTitle}
          >
            <div className="w-full max-w-[300px] rounded-xl bg-white dark:bg-[#1a2029] border border-stone-200 dark:border-slate-700/80 shadow-2xl p-4 text-center animate-modal-rise">
              <p className="text-sm font-semibold text-stone-900 dark:text-slate-100 mb-3">
                {t.chessPromoTitle}
              </p>
              <div className="grid grid-cols-4 gap-2">
                {PROMO_PIECES.map((pr) => (
                  <button
                    key={pr}
                    type="button"
                    data-promo={pr}
                    aria-label={t.promoNames[pr]}
                    onClick={() => onPromote(pr)}
                    className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg bg-stone-100 hover:bg-amber-100 dark:bg-[#252d3a] dark:hover:bg-[#323d4f] border border-stone-200 dark:border-slate-600/60 cursor-pointer transition-colors"
                  >
                    <ChessPiece piece={`w${pr}`} className="w-10 h-10" />
                    <span className="text-[11px] font-medium text-stone-700 dark:text-slate-300">
                      {t.promoNames[pr]}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onCancelPromo}
                className="mt-3 text-xs font-medium text-stone-500 hover:text-stone-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        )}

        {/* Game Over overlay */}
        {outcome.type !== 'ongoing' && showOutcomeModal && (
          <div
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 p-4 animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="outcome-title"
          >
            <div className="w-full max-w-[320px] rounded-xl bg-white dark:bg-[#181e26] border border-stone-200 dark:border-slate-700/80 shadow-2xl p-6 text-center animate-modal-rise">
              <div className="mx-auto mb-3 w-14 h-14 flex items-center justify-center rounded-full bg-amber-50 dark:bg-amber-500/15">
                <ChessPiece
                  piece={
                    outcome.type === 'checkmate'
                      ? outcome.winner === 'w'
                        ? 'wK'
                        : 'bK'
                      : 'wQ'
                  }
                  className="w-11 h-11"
                />
              </div>
              <h2
                id="outcome-title"
                className="font-display text-xl font-bold text-stone-900 dark:text-slate-50 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {outcome.type === 'checkmate'
                  ? outcome.winner === 'w'
                    ? t.chessCheckmateTitleWhite
                    : t.chessCheckmateTitleBlack
                  : t.chessStalemateTitle}
              </h2>
              <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-400">
                {outcome.type === 'checkmate'
                  ? outcome.winner === 'w'
                    ? t.chessCheckmateWhiteSub
                    : t.chessCheckmateBlackSub
                  : t.chessStalemateSub}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-lg bg-stone-100 dark:bg-[#232b36] py-2.5 px-3">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                    {t.chessBestLabel}
                  </div>
                  <div className="mt-0.5 text-lg font-mono font-semibold tabular-nums text-stone-900 dark:text-slate-100">
                    {wins}
                  </div>
                </div>
                <div className="rounded-lg bg-stone-100 dark:bg-[#232b36] py-2.5 px-3">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                    {t.chessMovesLabel}
                  </div>
                  <div className="mt-0.5 text-lg font-mono font-semibold tabular-nums text-stone-900 dark:text-slate-100">
                    {totalMoves}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2">
                <button
                  type="button"
                  data-start="true"
                  onClick={onRestart}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-[#9c6a24] hover:bg-[#875a1c] dark:bg-[#d4a259] dark:hover:bg-[#e0b069] text-white dark:text-[#15120d] text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap"
                >
                  {t.playAgainBtn}
                </button>
                <button
                  type="button"
                  onClick={onDismissOutcome}
                  className="py-2.5 px-4 rounded-lg border border-stone-300 dark:border-slate-600/80 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 text-sm font-medium cursor-pointer transition-colors whitespace-nowrap"
                >
                  {t.inspectBoardBtn}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
