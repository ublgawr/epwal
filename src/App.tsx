import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import {
  applyChessMove,
  chooseBotChessMove,
  cloneChessState,
  createInitialChessState,
  findKing,
  getCapturedSummary,
  getGameOutcome,
  getLegalChessMoves,
  isInCheck,
  moveToAlgebraic,
} from './chess/engine';
import { BOARD_THEME_MAP, I18N } from './chess/i18n';
import { playChessSound, playTestTone, suspendAudio } from './chess/sound';
import type {
  BoardThemeId,
  BotLevel,
  ChessMove,
  ChessState,
  Language,
  MatchLogEntry,
  MoveRecord,
  PageId,
  PieceType,
  SquareCoord,
  ToneType,
} from './chess/types';
import { ChessBoard } from './components/ChessBoard';
import { GameSidebar } from './components/GameSidebar';
import { PlayerBar } from './components/PlayerBar';
import { RulesView } from './components/RulesView';
import { SettingsDrawer } from './components/SettingsDrawer';

const STORAGE_KEYS = {
  wins: 'game_catur_wins',
  level: 'game_catur_level',
  boardTheme: 'game_catur_board_theme',
  theme: 'game_catur_theme',
  lang: 'game_catur_lang',
  tone: 'game_catur_tone',
  volume: 'game_catur_volume',
  log: 'game_catur_match_log',
} as const;

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore quota or private-mode errors
  }
}

function readInitialMatchLog(): MatchLogEntry[] {
  const raw = readStorage(STORAGE_KEYS.log);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, 12);
  } catch {
    return [];
  }
}

function nowClock(): string {
  return new Date().toTimeString().slice(0, 8);
}

export default function App() {
  const [page, setPage] = useState<PageId>('game');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [lang, setLang] = useState<Language>(() =>
    readStorage(STORAGE_KEYS.lang) === 'en' ? 'en' : 'id'
  );
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    readStorage(STORAGE_KEYS.theme) !== 'light'
  );
  const [boardTheme, setBoardTheme] = useState<BoardThemeId>(() => {
    const stored = readStorage(STORAGE_KEYS.boardTheme) as BoardThemeId | null;
    return stored && stored in BOARD_THEME_MAP ? stored : 'slate';
  });
  const [botLevel, setBotLevel] = useState<BotLevel>(() =>
    readStorage(STORAGE_KEYS.level) === 'pro' ? 'pro' : 'medium'
  );
  const [wins, setWins] = useState<number>(() => {
    const n = Number(readStorage(STORAGE_KEYS.wins));
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
  });
  const [tone, setTone] = useState<ToneType>(() => {
    const stored = readStorage(STORAGE_KEYS.tone);
    return stored === 'chime' || stored === 'pulse' || stored === 'siren' ? stored : 'chime';
  });
  const [volume, setVolume] = useState<number>(() => {
    const stored = readStorage(STORAGE_KEYS.volume);
    if (stored === null) return 70;
    const n = Number(stored);
    return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 70;
  });
  const [silentMode, setSilentMode] = useState<boolean>(false);
  const [matchLog, setMatchLog] = useState<MatchLogEntry[]>(() => readInitialMatchLog());

  const [gameState, setGameState] = useState<ChessState>(() => createInitialChessState());
  const [history, setHistory] = useState<ChessState[]>([]);
  const [moveLog, setMoveLog] = useState<MoveRecord[]>([]);
  const [selected, setSelected] = useState<SquareCoord | null>(null);
  const [pendingPromo, setPendingPromo] = useState<{
    fr: number;
    fc: number;
    tr: number;
    tc: number;
  } | null>(null);
  const [lastMove, setLastMove] = useState<ChessMove | null>(null);
  const [lastMoveKey, setLastMoveKey] = useState<string>('init');
  const [botBusy, setBotBusy] = useState<boolean>(false);
  const [showOutcomeModal, setShowOutcomeModal] = useState<boolean>(true);

  const botTimerRef = useRef<number | null>(null);
  const soundConfigRef = useRef({ tone, volume, silentMode });
  soundConfigRef.current = { tone, volume, silentMode };

  const t = I18N[lang];
  const outcome = useMemo(() => getGameOutcome(gameState), [gameState]);
  const inCheck = useMemo(
    () => isInCheck(gameState.board, gameState.turn),
    [gameState]
  );
  const checkSquare = useMemo(
    () => (inCheck ? findKing(gameState.board, gameState.turn) : null),
    [gameState, inCheck]
  );
  const captured = useMemo(() => getCapturedSummary(gameState.board), [gameState.board]);

  const legalMovesForSelected = useMemo(() => {
    if (!selected || gameState.turn !== 'w' || outcome.type !== 'ongoing') return [];
    return getLegalChessMoves(gameState, 'w').filter(
      (m) => m.fr === selected.r && m.fc === selected.c
    );
  }, [selected, gameState, outcome.type]);

  // Sync theme class on <html> for Tailwind v4 custom dark variant
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    writeStorage(STORAGE_KEYS.theme, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = lang;
    writeStorage(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.boardTheme, boardTheme);
  }, [boardTheme]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.level, botLevel);
  }, [botLevel]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.tone, tone);
  }, [tone]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.volume, String(volume));
  }, [volume]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.log, JSON.stringify(matchLog));
  }, [matchLog]);

  useEffect(() => {
    document.body.dataset.state = outcome.type === 'ongoing' ? 'playing' : 'gameover';
  }, [outcome.type]);

  const clearBotTimer = useCallback(() => {
    if (botTimerRef.current !== null) {
      window.clearTimeout(botTimerRef.current);
      botTimerRef.current = null;
    }
    setBotBusy(false);
  }, []);

  useEffect(() => {
    return () => clearBotTimer();
  }, [clearBotTimer]);

  // Escape closes drawer or promotion dialog
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (pendingPromo) {
          setPendingPromo(null);
        } else if (drawerOpen) {
          setDrawerOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, pendingPromo]);

  const commitMove = useCallback(
    (current: ChessState, mv: ChessMove, activeLevel: BotLevel, currentMoveCount: number) => {
      const mover = current.turn;
      const moveNumber = current.fullMove;
      const next = applyChessMove(current, mv);
      const notation = moveToAlgebraic(current, mv, next);
      const isCapture = Boolean(current.board[mv.tr][mv.tc] || mv.enPassant);
      const nextOutcome = getGameOutcome(next);
      const nextCheck = isInCheck(next.board, next.turn);

      const sc = soundConfigRef.current;
      if (nextOutcome.type !== 'ongoing') {
        playChessSound('gameover', sc.tone, sc.volume, sc.silentMode);
      } else if (nextCheck) {
        playChessSound('check', sc.tone, sc.volume, sc.silentMode);
      } else if (mv.castle) {
        playChessSound('castle', sc.tone, sc.volume, sc.silentMode);
      } else if (isCapture) {
        playChessSound('capture', sc.tone, sc.volume, sc.silentMode);
      } else {
        playChessSound('move', sc.tone, sc.volume, sc.silentMode);
      }

      setHistory((prev) => [...prev, cloneChessState(current)]);
      setGameState(next);
      setMoveLog((prev) => [...prev, { moveNumber, color: mover, notation, move: mv }]);
      setLastMove(mv);
      setLastMoveKey(`${mover}-${moveNumber}-${mv.tr}-${mv.tc}-${Date.now()}`);
      setSelected(null);
      setPendingPromo(null);

      if (nextOutcome.type !== 'ongoing') {
        setShowOutcomeModal(true);
        const totalMovesNow = currentMoveCount + 1;
        const result: 'win' | 'loss' | 'draw' =
          nextOutcome.type === 'stalemate'
            ? 'draw'
            : nextOutcome.winner === 'w'
              ? 'win'
              : 'loss';

        if (result === 'win') {
          setWins((prev) => {
            const updated = prev + 1;
            writeStorage(STORAGE_KEYS.wins, String(updated));
            return updated;
          });
        }

        setMatchLog((prev) =>
          [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              time: nowClock(),
              level: activeLevel,
              result,
              moves: totalMovesNow,
            },
            ...prev,
          ].slice(0, 12)
        );
        return { next, finished: true };
      }

      return { next, finished: false };
    },
    []
  );

  // Trigger Bot move whenever it's Black's turn and the game is ongoing
  useEffect(() => {
    if (outcome.type !== 'ongoing' || gameState.turn !== 'b') return;
    if (botTimerRef.current !== null) return;

    setBotBusy(true);
    const delay = botLevel === 'pro' ? 220 : 380;

    botTimerRef.current = window.setTimeout(() => {
      botTimerRef.current = null;
      const chosen =
        chooseBotChessMove(gameState, botLevel) ?? getLegalChessMoves(gameState, 'b')[0];
      setBotBusy(false);
      if (chosen) {
        commitMove(gameState, chosen, botLevel, moveLog.length);
      }
    }, delay);
  }, [gameState, outcome.type, botLevel, moveLog.length, commitMove]);

  const handleSquareClick = useCallback(
    (r: number, c: number) => {
      if (outcome.type !== 'ongoing' || botBusy || pendingPromo || gameState.turn !== 'w') {
        return;
      }

      const clickedPiece = gameState.board[r][c];
      if (selected) {
        const matchingMoves = legalMovesForSelected.filter((m) => m.tr === r && m.tc === c);
        if (matchingMoves.length > 0) {
          if (matchingMoves.some((m) => m.promo)) {
            setPendingPromo({ fr: selected.r, fc: selected.c, tr: r, tc: c });
            return;
          }
          commitMove(gameState, matchingMoves[0], botLevel, moveLog.length);
          return;
        }
      }

      if (clickedPiece && clickedPiece[0] === 'w') {
        if (selected && selected.r === r && selected.c === c) {
          setSelected(null);
        } else {
          setSelected({ r, c });
        }
      } else {
        setSelected(null);
      }
    },
    [
      outcome.type,
      botBusy,
      pendingPromo,
      gameState,
      selected,
      legalMovesForSelected,
      commitMove,
      botLevel,
      moveLog.length,
    ]
  );

  const handlePromote = useCallback(
    (promo: Exclude<PieceType, 'P' | 'K'>) => {
      if (!pendingPromo) return;
      const mv: ChessMove = { ...pendingPromo, promo };
      commitMove(gameState, mv, botLevel, moveLog.length);
    },
    [pendingPromo, commitMove, gameState, botLevel, moveLog.length]
  );

  const handleUndo = useCallback(() => {
    if (botBusy || history.length < 1) return;
    clearBotTimer();

    // Step back a full pair (White + Bot) when possible
    const stepsBack = gameState.turn === 'w' && history.length >= 2 ? 2 : 1;
    const targetState = history[history.length - stepsBack];
    const nextHistory = history.slice(0, history.length - stepsBack);
    const nextMoveLog = moveLog.slice(0, Math.max(0, moveLog.length - stepsBack));

    setGameState(cloneChessState(targetState));
    setHistory(nextHistory);
    setMoveLog(nextMoveLog);
    setLastMove(nextMoveLog.length > 0 ? nextMoveLog[nextMoveLog.length - 1].move : null);
    setSelected(null);
    setPendingPromo(null);
    setShowOutcomeModal(true);
  }, [botBusy, history, gameState.turn, moveLog, clearBotTimer]);

  const handleReset = useCallback(() => {
    clearBotTimer();
    setGameState(createInitialChessState());
    setHistory([]);
    setMoveLog([]);
    setSelected(null);
    setPendingPromo(null);
    setLastMove(null);
    setLastMoveKey(`reset-${Date.now()}`);
    setShowOutcomeModal(true);
  }, [clearBotTimer]);

  const handleToggleSilent = useCallback(() => {
    setSilentMode((prev) => {
      const next = !prev;
      if (next) suspendAudio();
      return next;
    });
  }, []);

  const handleVolumeChange = useCallback((val: number) => {
    setVolume(val);
    if (val > 0) setSilentMode(false);
  }, []);

  const handleTestTone = useCallback(() => {
    const nextVol = volume === 0 ? 70 : volume;
    if (volume === 0) setVolume(70);
    setSilentMode(false);
    playTestTone(tone, nextVol, false);
  }, [tone, volume]);

  const statusText = useMemo(() => {
    if (outcome.type === 'checkmate') {
      return outcome.winner === 'w'
        ? t.chessCheckmateTitleWhite
        : t.chessCheckmateTitleBlack;
    }
    if (outcome.type === 'stalemate') {
      return t.chessStalemateTitle;
    }
    const turnStr = gameState.turn === 'b' ? t.chessTurnBot : t.chessTurnWhite;
    return inCheck ? `${t.chessCheck} ${turnStr}` : turnStr;
  }, [outcome, gameState.turn, inCheck, t]);

  const canUndo = !botBusy && history.length >= 1;

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f2ed] dark:bg-[#0e1116] text-[#181c22] dark:text-[#f1f5f9]">
      {/* Single-Row Top Bar (3-zone contract) */}
      <header className="sticky top-0 z-30 bg-[#f4f2ed]/92 dark:bg-[#0e1116]/92 border-b border-stone-200/90 dark:border-slate-800/90">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Zone 1: Menu + Wordmark */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.menuAria}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-200/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 cursor-pointer transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight text-stone-900 dark:text-slate-50 whitespace-nowrap shrink-0">
              {t.appName}
            </h1>
          </div>

          {/* Zone 2: Clean single-line text navigation */}
          <nav
            aria-label={t.drawerNavLabel}
            className="hidden sm:flex items-center gap-6"
          >
            <button
              type="button"
              onClick={() => setPage('game')}
              className={`py-1 text-sm font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                page === 'game'
                  ? 'border-[#9c6a24] dark:border-[#d4a259] text-stone-950 dark:text-slate-50'
                  : 'border-transparent text-stone-600 dark:text-slate-400 hover:text-stone-950 dark:hover:text-slate-100'
              }`}
            >
              {t.tabGame}
            </button>
            <button
              type="button"
              onClick={() => setPage('rules')}
              className={`py-1 text-sm font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                page === 'rules'
                  ? 'border-[#9c6a24] dark:border-[#d4a259] text-stone-950 dark:text-slate-50'
                  : 'border-transparent text-stone-600 dark:text-slate-400 hover:text-stone-950 dark:hover:text-slate-100'
              }`}
            >
              {t.tabRules}
            </button>
          </nav>

          {/* Zone 3: Quick utility controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleSilent}
              aria-label={silentMode ? t.soundOn : t.soundOff}
              title={silentMode ? t.soundOff : t.soundOn}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-200/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 cursor-pointer transition-colors"
            >
              {silentMode ? <VolumeX className="w-[18px] h-[18px]" /> : <Volume2 className="w-[18px] h-[18px]" />}
            </button>
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? t.themeLight : t.themeDark}
              title={darkMode ? t.themeLight : t.themeDark}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-700 hover:text-stone-950 hover:bg-stone-200/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 cursor-pointer transition-colors"
            >
              {darkMode ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 py-4 sm:py-7">
        {/* Mobile page switch (only shown on <sm screens) */}
        <div className="sm:hidden mb-4 grid grid-cols-2 gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-[#161b22] border border-stone-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setPage('game')}
            className={`py-2 px-3 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              page === 'game'
                ? 'bg-white dark:bg-[#252d3a] text-stone-900 dark:text-slate-50 shadow-sm'
                : 'text-stone-600 dark:text-slate-400'
            }`}
          >
            {t.tabGame}
          </button>
          <button
            type="button"
            onClick={() => setPage('rules')}
            className={`py-2 px-3 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
              page === 'rules'
                ? 'bg-white dark:bg-[#252d3a] text-stone-900 dark:text-slate-50 shadow-sm'
                : 'text-stone-600 dark:text-slate-400'
            }`}
          >
            {t.tabRules}
          </button>
        </div>

        {page === 'game' ? (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,560px)_minmax(320px,380px)] justify-center items-start gap-6 lg:gap-8">
            {/* Primary Arena: Bot Bar + Framed Board + Player Bar */}
            <section className="flex flex-col gap-2.5 w-full max-w-[560px] mx-auto">
              <PlayerBar
                name={t.playerBot}
                sideLabel={t.playerBotSide}
                subtitle={botLevel === 'pro' ? t.chessPro : t.chessMedium}
                color="b"
                isActive={outcome.type === 'ongoing' && gameState.turn === 'b'}
                activeLabel={botBusy ? (lang === 'id' ? 'Berpikir...' : 'Thinking...') : undefined}
                capturedPieces={captured.blackCaptured}
                materialAdvantage={captured.materialDiff < 0 ? Math.abs(captured.materialDiff) : 0}
              />

              <ChessBoard
                state={gameState}
                boardTheme={boardTheme}
                selected={selected}
                legalMoves={legalMovesForSelected}
                lastMove={lastMove}
                checkSquare={checkSquare}
                pendingPromo={pendingPromo}
                outcome={outcome}
                showOutcomeModal={showOutcomeModal}
                totalMoves={moveLog.length}
                wins={wins}
                lang={lang}
                lastMoveKey={lastMoveKey}
                onSquareClick={handleSquareClick}
                onPromote={handlePromote}
                onCancelPromo={() => setPendingPromo(null)}
                onRestart={handleReset}
                onDismissOutcome={() => setShowOutcomeModal(false)}
              />

              <PlayerBar
                name={t.playerWhite}
                sideLabel={t.playerWhiteSide}
                color="w"
                isActive={outcome.type === 'ongoing' && gameState.turn === 'w'}
                activeLabel={lang === 'id' ? 'Giliranmu' : 'Your turn'}
                capturedPieces={captured.whiteCaptured}
                materialAdvantage={captured.materialDiff > 0 ? captured.materialDiff : 0}
              />
            </section>

            {/* Right Control & Move List Sidebar */}
            <GameSidebar
              lang={lang}
              botLevel={botLevel}
              boardTheme={boardTheme}
              wins={wins}
              moveLog={moveLog}
              matchLog={matchLog}
              statusText={statusText}
              isCheck={inCheck}
              outcome={outcome}
              canUndo={canUndo}
              isBotThinking={botBusy}
              onBotLevelChange={setBotLevel}
              onBoardThemeChange={setBoardTheme}
              onUndo={handleUndo}
              onReset={handleReset}
              onClearMatchLog={() => setMatchLog([])}
            />
          </div>
        ) : (
          <RulesView lang={lang} onBackToGame={() => setPage('game')} />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="mt-auto border-t border-stone-200/80 dark:border-slate-800/80">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span>{t.devRole}</span>
            <span aria-hidden="true">·</span>
            <span>{t.offlineMode}</span>
          </div>
          <span>{t.copyright}</span>
        </div>
      </footer>

      {/* Settings Drawer */}
      <SettingsDrawer
        open={drawerOpen}
        lang={lang}
        page={page}
        boardTheme={boardTheme}
        darkMode={darkMode}
        botLevel={botLevel}
        wins={wins}
        silentMode={silentMode}
        tone={tone}
        volume={volume}
        onClose={() => setDrawerOpen(false)}
        onNavigate={setPage}
        onBoardThemeChange={setBoardTheme}
        onLanguageChange={setLang}
        onThemeChange={setDarkMode}
        onToggleSilent={handleToggleSilent}
        onToneChange={setTone}
        onVolumeChange={handleVolumeChange}
        onTestTone={handleTestTone}
      />
    </div>
  );
}
