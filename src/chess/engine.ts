import type {
  BoardGrid,
  BotLevel,
  CapturedSummary,
  ChessMove,
  ChessState,
  GameOutcome,
  PieceColor,
  PieceType,
  SquareCoord,
} from './types';

export const PIECE_VAL: Record<PieceType, number> = {
  P: 100,
  N: 320,
  B: 330,
  R: 500,
  Q: 900,
  K: 20000,
};

const MATERIAL_POINTS: Record<Exclude<PieceType, 'K'>, number> = {
  P: 1,
  N: 3,
  B: 3,
  R: 5,
  Q: 9,
};

const PST: Record<PieceType, number[][]> = {
  P: [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [50, 50, 50, 50, 50, 50, 50, 50],
    [10, 10, 20, 30, 30, 20, 10, 10],
    [5, 5, 10, 25, 25, 10, 5, 5],
    [0, 0, 0, 20, 20, 0, 0, 0],
    [5, -5, -10, 0, 0, -10, -5, 5],
    [5, 10, 10, -20, -20, 10, 10, 5],
    [0, 0, 0, 0, 0, 0, 0, 0],
  ],
  N: [
    [-50, -40, -30, -30, -30, -30, -40, -50],
    [-40, -20, 0, 0, 0, 0, -20, -40],
    [-30, 0, 10, 15, 15, 10, 0, -30],
    [-30, 5, 15, 20, 20, 15, 5, -30],
    [-30, 0, 15, 20, 20, 15, 0, -30],
    [-30, 5, 10, 15, 15, 10, 5, -30],
    [-40, -20, 0, 5, 5, 0, -20, -40],
    [-50, -40, -30, -30, -30, -30, -40, -50],
  ],
  B: [
    [-20, -10, -10, -10, -10, -10, -10, -20],
    [-10, 0, 0, 0, 0, 0, 0, -10],
    [-10, 0, 5, 10, 10, 5, 0, -10],
    [-10, 5, 5, 10, 10, 5, 5, -10],
    [-10, 0, 10, 10, 10, 10, 0, -10],
    [-10, 10, 10, 10, 10, 10, 10, -10],
    [-10, 5, 0, 0, 0, 0, 5, -10],
    [-20, -10, -10, -10, -10, -10, -10, -20],
  ],
  R: [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [5, 10, 10, 10, 10, 10, 10, 5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [-5, 0, 0, 0, 0, 0, 0, -5],
    [0, 0, 0, 5, 5, 0, 0, 0],
  ],
  Q: [
    [-20, -10, -10, -5, -5, -10, -10, -20],
    [-10, 0, 0, 0, 0, 0, 0, -10],
    [-10, 0, 5, 5, 5, 5, 0, -10],
    [-5, 0, 5, 5, 5, 5, 0, -5],
    [0, 0, 5, 5, 5, 5, 0, -5],
    [-10, 5, 5, 5, 5, 5, 0, -10],
    [-10, 0, 5, 0, 0, 0, 0, -10],
    [-20, -10, -10, -5, -5, -10, -10, -20],
  ],
  K: [
    [-30, -40, -40, -50, -50, -40, -40, -30],
    [-30, -40, -40, -50, -50, -40, -40, -30],
    [-30, -40, -40, -50, -50, -40, -40, -30],
    [-30, -40, -40, -50, -50, -40, -40, -30],
    [-20, -30, -30, -40, -40, -30, -30, -20],
    [-10, -20, -20, -20, -20, -20, -20, -10],
    [20, 20, 0, 0, 0, 0, 20, 20],
    [20, 30, 10, 0, 0, 10, 30, 20],
  ],
};

const FILES = 'abcdefgh';

export function createInitialChessState(): ChessState {
  return {
    board: [
      ['bR', 'bN', 'bB', 'bQ', 'bK', 'bB', 'bN', 'bR'],
      ['bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP'],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      ['wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP'],
      ['wR', 'wN', 'wB', 'wQ', 'wK', 'wB', 'wN', 'wR'],
    ],
    turn: 'w',
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    enPassant: null,
    fullMove: 1,
  };
}

export function cloneChessState(st: ChessState): ChessState {
  return {
    board: st.board.map((r) => r.slice()),
    turn: st.turn,
    castling: { ...st.castling },
    enPassant: st.enPassant ? { ...st.enPassant } : null,
    fullMove: st.fullMove,
  };
}

export function inBounds(r: number, c: number): boolean {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

export function findKing(board: BoardGrid, color: PieceColor): SquareCoord | null {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === `${color}K`) return { r, c };
    }
  }
  return null;
}

export function isSquareAttacked(
  board: BoardGrid,
  tr: number,
  tc: number,
  byColor: PieceColor
): boolean {
  const pawnDir = byColor === 'w' ? -1 : 1;
  for (const dc of [-1, 1]) {
    const pr = tr - pawnDir;
    const pc = tc - dc;
    if (inBounds(pr, pc) && board[pr][pc] === `${byColor}P`) return true;
  }
  for (const [dr, dc] of [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ]) {
    const nr = tr + dr;
    const nc = tc + dc;
    if (inBounds(nr, nc) && board[nr][nc] === `${byColor}N`) return true;
  }
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const nr = tr + dr;
      const nc = tc + dc;
      if (inBounds(nr, nc) && board[nr][nc] === `${byColor}K`) return true;
    }
  }
  for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    let nr = tr + dr;
    let nc = tc + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) {
        if (p[0] === byColor && (p[1] === 'R' || p[1] === 'Q')) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }
  for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
    let nr = tr + dr;
    let nc = tc + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) {
        if (p[0] === byColor && (p[1] === 'B' || p[1] === 'Q')) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }
  return false;
}

export function isInCheck(board: BoardGrid, color: PieceColor): boolean {
  const k = findKing(board, color);
  return k ? isSquareAttacked(board, k.r, k.c, color === 'w' ? 'b' : 'w') : false;
}

export function generatePseudoMoves(
  st: ChessState,
  color: PieceColor = st.turn
): ChessMove[] {
  const moves: ChessMove[] = [];
  const enemy: PieceColor = color === 'w' ? 'b' : 'w';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = st.board[r][c];
      if (!piece || piece[0] !== color) continue;
      const type = piece[1] as PieceType;

      if (type === 'P') {
        const dir = color === 'w' ? -1 : 1;
        const startRow = color === 'w' ? 6 : 1;
        const promoRow = color === 'w' ? 0 : 7;
        const nr = r + dir;
        if (inBounds(nr, c) && !st.board[nr][c]) {
          if (nr === promoRow) {
            for (const pr of ['Q', 'R', 'B', 'N'] as const) {
              moves.push({ fr: r, fc: c, tr: nr, tc: c, promo: pr });
            }
          } else {
            moves.push({ fr: r, fc: c, tr: nr, tc: c });
            const nr2 = r + dir * 2;
            if (r === startRow && !st.board[nr2][c]) {
              moves.push({ fr: r, fc: c, tr: nr2, tc: c, doublePush: true });
            }
          }
        }
        for (const dc of [-1, 1]) {
          const nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          const target = st.board[nr][nc];
          if (target && target[0] === enemy) {
            if (nr === promoRow) {
              for (const pr of ['Q', 'R', 'B', 'N'] as const) {
                moves.push({ fr: r, fc: c, tr: nr, tc: nc, promo: pr });
              }
            } else {
              moves.push({ fr: r, fc: c, tr: nr, tc: nc });
            }
          } else if (st.enPassant && st.enPassant.r === nr && st.enPassant.c === nc) {
            moves.push({ fr: r, fc: c, tr: nr, tc: nc, enPassant: true });
          }
        }
      } else if (type === 'N') {
        for (const [dr, dc] of [
          [-2, -1], [-2, 1], [-1, -2], [-1, 2],
          [1, -2], [1, 2], [2, -1], [2, 1],
        ]) {
          const nr = r + dr;
          const nc = c + dc;
          if (inBounds(nr, nc) && (!st.board[nr][nc] || st.board[nr][nc]![0] === enemy)) {
            moves.push({ fr: r, fc: c, tr: nr, tc: nc });
          }
        }
      } else if (type === 'K') {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (!dr && !dc) continue;
            const nr = r + dr;
            const nc = c + dc;
            if (inBounds(nr, nc) && (!st.board[nr][nc] || st.board[nr][nc]![0] === enemy)) {
              moves.push({ fr: r, fc: c, tr: nr, tc: nc });
            }
          }
        }
        const homeRow = color === 'w' ? 7 : 0;
        if (r === homeRow && c === 4 && !isSquareAttacked(st.board, r, c, enemy)) {
          if (
            st.castling[`${color}K` as keyof typeof st.castling] &&
            !st.board[r][5] &&
            !st.board[r][6] &&
            st.board[r][7] === `${color}R` &&
            !isSquareAttacked(st.board, r, 5, enemy) &&
            !isSquareAttacked(st.board, r, 6, enemy)
          ) {
            moves.push({ fr: r, fc: 4, tr: r, tc: 6, castle: 'K' });
          }
          if (
            st.castling[`${color}Q` as keyof typeof st.castling] &&
            !st.board[r][3] &&
            !st.board[r][2] &&
            !st.board[r][1] &&
            st.board[r][0] === `${color}R` &&
            !isSquareAttacked(st.board, r, 3, enemy) &&
            !isSquareAttacked(st.board, r, 2, enemy)
          ) {
            moves.push({ fr: r, fc: 4, tr: r, tc: 2, castle: 'Q' });
          }
        }
      } else {
        const dirs =
          type === 'B'
            ? [[-1, -1], [-1, 1], [1, -1], [1, 1]]
            : type === 'R'
              ? [[-1, 0], [1, 0], [0, -1], [0, 1]]
              : [
                  [-1, -1], [-1, 1], [1, -1], [1, 1],
                  [-1, 0], [1, 0], [0, -1], [0, 1],
                ];
        for (const [dr, dc] of dirs) {
          let nr = r + dr;
          let nc = c + dc;
          while (inBounds(nr, nc)) {
            const t = st.board[nr][nc];
            if (!t) {
              moves.push({ fr: r, fc: c, tr: nr, tc: nc });
            } else {
              if (t[0] === enemy) moves.push({ fr: r, fc: c, tr: nr, tc: nc });
              break;
            }
            nr += dr;
            nc += dc;
          }
        }
      }
    }
  }
  return moves;
}

export function applyChessMove(st: ChessState, mv: ChessMove): ChessState {
  const next = cloneChessState(st);
  const piece = next.board[mv.fr][mv.fc];
  if (!piece) return next;
  const color = piece[0] as PieceColor;
  next.board[mv.fr][mv.fc] = null;
  next.enPassant = null;
  if (mv.enPassant) {
    next.board[color === 'w' ? mv.tr + 1 : mv.tr - 1][mv.tc] = null;
  }
  next.board[mv.tr][mv.tc] = mv.promo ? (`${color}${mv.promo}` as const) : piece;
  if (mv.castle) {
    const row = color === 'w' ? 7 : 0;
    if (mv.castle === 'K') {
      next.board[row][5] = `${color}R`;
      next.board[row][7] = null;
    } else {
      next.board[row][3] = `${color}R`;
      next.board[row][0] = null;
    }
  }
  if (mv.doublePush) {
    next.enPassant = { r: (mv.fr + mv.tr) / 2, c: mv.fc };
  }
  if (piece === 'wK') {
    next.castling.wK = false;
    next.castling.wQ = false;
  }
  if (piece === 'bK') {
    next.castling.bK = false;
    next.castling.bQ = false;
  }
  if ((mv.fr === 7 && mv.fc === 0) || (mv.tr === 7 && mv.tc === 0)) next.castling.wQ = false;
  if ((mv.fr === 7 && mv.fc === 7) || (mv.tr === 7 && mv.tc === 7)) next.castling.wK = false;
  if ((mv.fr === 0 && mv.fc === 0) || (mv.tr === 0 && mv.tc === 0)) next.castling.bQ = false;
  if ((mv.fr === 0 && mv.fc === 7) || (mv.tr === 0 && mv.tc === 7)) next.castling.bK = false;
  if (color === 'b') next.fullMove += 1;
  next.turn = color === 'w' ? 'b' : 'w';
  return next;
}

export function getLegalChessMoves(
  st: ChessState,
  color: PieceColor = st.turn
): ChessMove[] {
  return generatePseudoMoves(st, color).filter(
    (mv) => !isInCheck(applyChessMove(st, mv).board, color)
  );
}

export function getGameOutcome(st: ChessState): GameOutcome {
  const legal = getLegalChessMoves(st, st.turn);
  if (legal.length > 0) return { type: 'ongoing' };
  if (isInCheck(st.board, st.turn)) {
    return { type: 'checkmate', winner: st.turn === 'w' ? 'b' : 'w' };
  }
  return { type: 'stalemate' };
}

export function evaluateBoardForBot(board: BoardGrid): number {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const type = p[1] as PieceType;
      const pstRow = p[0] === 'w' ? r : 7 - r;
      const val = (PIECE_VAL[type] || 0) + (PST[type]?.[pstRow]?.[c] || 0);
      score += p[0] === 'b' ? val : -val;
    }
  }
  return score;
}

export function chooseBotChessMove(
  st: ChessState,
  mode: BotLevel,
  rng: () => number = Math.random
): ChessMove | null {
  const legal = getLegalChessMoves(st, 'b');
  if (!legal.length) return null;

  if (mode === 'medium') {
    const scored = legal.map((mv) => {
      const next = applyChessMove(st, mv);
      const target = st.board[mv.tr][mv.tc];
      const mover = st.board[mv.fr][mv.fc];
      const cap = target ? PIECE_VAL[target[1] as PieceType] : 0;
      const danger = isSquareAttacked(next.board, mv.tr, mv.tc, 'w')
        ? (mover ? PIECE_VAL[mover[1] as PieceType] : 100) * 0.5
        : 0;
      return {
        mv,
        val: evaluateBoardForBot(next.board) + cap * 0.35 - danger + rng() * 65,
      };
    });
    scored.sort((a, b) => b.val - a.val);
    const pool = scored.slice(0, Math.min(3, scored.length));
    return pool[Math.floor(rng() * pool.length)].mv;
  }

  let bestMv = legal[0];
  let bestVal = -Infinity;
  for (const mv of legal) {
    const next = applyChessMove(st, mv);
    let val = evaluateBoardForBot(next.board);
    const target = st.board[mv.tr][mv.tc];
    const mover = st.board[mv.fr][mv.fc];
    if (target) val += PIECE_VAL[target[1] as PieceType] * 0.5;
    if (mv.promo) val += PIECE_VAL[mv.promo] * 0.5;
    if (isInCheck(next.board, 'w')) val += 45;
    if (getLegalChessMoves(next, 'w').length === 0 && isInCheck(next.board, 'w')) {
      val += 100000;
    }
    if (isSquareAttacked(next.board, mv.tr, mv.tc, 'w')) {
      val -= (mover ? PIECE_VAL[mover[1] as PieceType] : 100) * 0.75;
    }
    val += rng() * 12;
    if (val > bestVal) {
      bestVal = val;
      bestMv = mv;
    }
  }
  return bestMv;
}

export function moveToAlgebraic(st: ChessState, mv: ChessMove, nextState?: ChessState): string {
  const after = nextState ?? applyChessMove(st, mv);
  const outcome = getGameOutcome(after);
  const suffix =
    outcome.type === 'checkmate'
      ? '#'
      : isInCheck(after.board, after.turn)
        ? '+'
        : '';

  if (mv.castle === 'K') return `O-O${suffix}`;
  if (mv.castle === 'Q') return `O-O-O${suffix}`;

  const piece = st.board[mv.fr][mv.fc];
  const isCapture = Boolean(st.board[mv.tr][mv.tc] || mv.enPassant);
  const prefix =
    piece && piece[1] !== 'P'
      ? piece[1]
      : isCapture
        ? FILES[mv.fc]
        : '';
  const cap = isCapture ? 'x' : '';
  const promo = mv.promo ? `=${mv.promo}` : '';
  return `${prefix}${cap}${FILES[mv.tc]}${8 - mv.tr}${promo}${suffix}`;
}

export function getCapturedSummary(board: BoardGrid): CapturedSummary {
  const startingCounts: Record<Exclude<PieceType, 'K'>, number> = {
    Q: 1,
    R: 2,
    B: 2,
    N: 2,
    P: 8,
  };
  const presentW: Record<Exclude<PieceType, 'K'>, number> = { Q: 0, R: 0, B: 0, N: 0, P: 0 };
  const presentB: Record<Exclude<PieceType, 'K'>, number> = { Q: 0, R: 0, B: 0, N: 0, P: 0 };

  let scoreW = 0;
  let scoreB = 0;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || p[1] === 'K') continue;
      const t = p[1] as Exclude<PieceType, 'K'>;
      if (p[0] === 'w') {
        presentW[t] += 1;
        scoreW += MATERIAL_POINTS[t];
      } else {
        presentB[t] += 1;
        scoreB += MATERIAL_POINTS[t];
      }
    }
  }

  const order: Exclude<PieceType, 'K'>[] = ['Q', 'R', 'B', 'N', 'P'];
  const whiteCaptured: PieceType[] = [];
  const blackCaptured: PieceType[] = [];

  for (const t of order) {
    const missingB = Math.max(0, startingCounts[t] - presentB[t]);
    for (let i = 0; i < missingB; i++) whiteCaptured.push(t);
    const missingW = Math.max(0, startingCounts[t] - presentW[t]);
    for (let i = 0; i < missingW; i++) blackCaptured.push(t);
  }

  return {
    whiteCaptured,
    blackCaptured,
    materialDiff: scoreW - scoreB,
  };
}
