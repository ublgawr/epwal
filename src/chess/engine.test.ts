import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyChessMove,
  chooseBotChessMove,
  createInitialChessState,
  getCapturedSummary,
  getGameOutcome,
  getLegalChessMoves,
  isInCheck,
  moveToAlgebraic,
} from './engine';
import type { ChessState } from './types';

function emptyState(turn: 'w' | 'b' = 'w'): ChessState {
  return {
    board: Array.from({ length: 8 }, () => Array(8).fill(null)),
    turn,
    castling: { wK: false, wQ: false, bK: false, bQ: false },
    enPassant: null,
    fullMove: 1,
  };
}

test('initial position has 32 pieces and 20 legal moves for White', () => {
  const st = createInitialChessState();
  const count = st.board.flat().filter(Boolean).length;
  assert.equal(count, 32);
  const legal = getLegalChessMoves(st, 'w');
  assert.equal(legal.length, 20);
  assert.equal(isInCheck(st.board, 'w'), false);
  assert.equal(getCapturedSummary(st.board).materialDiff, 0);
});

test('pawn double push sets enPassant and allows en passant capture', () => {
  let st = createInitialChessState();
  // 1. e4
  st = applyChessMove(st, { fr: 6, fc: 4, tr: 4, tc: 4, doublePush: true });
  assert.deepEqual(st.enPassant, { r: 5, c: 4 });
  // 1... a6
  st = applyChessMove(st, { fr: 1, fc: 0, tr: 2, tc: 0 });
  // 2. e5
  st = applyChessMove(st, { fr: 4, fc: 4, tr: 3, tc: 4 });
  // 2... d5
  st = applyChessMove(st, { fr: 1, fc: 3, tr: 3, tc: 3, doublePush: true });
  assert.deepEqual(st.enPassant, { r: 2, c: 3 });

  const legal = getLegalChessMoves(st, 'w');
  const ep = legal.find((m) => m.enPassant && m.fr === 3 && m.fc === 4 && m.tr === 2 && m.tc === 3);
  assert.ok(ep, 'En passant move should be legal');
  const after = applyChessMove(st, ep!);
  assert.equal(after.board[3][3], null);
  assert.equal(after.board[2][3], 'wP');
});

test('castling kingside and queenside follow safety rules', () => {
  const st = emptyState('w');
  st.board[7][4] = 'wK';
  st.board[7][7] = 'wR';
  st.board[7][0] = 'wR';
  st.board[0][4] = 'bK';
  st.castling = { wK: true, wQ: true, bK: false, bQ: false };

  const legal = getLegalChessMoves(st, 'w');
  assert.ok(legal.some((m) => m.castle === 'K'));
  assert.ok(legal.some((m) => m.castle === 'Q'));

  const ks = legal.find((m) => m.castle === 'K')!;
  assert.equal(moveToAlgebraic(st, ks), 'O-O');

  // Block kingside castling through check with a Black rook attacking f1
  st.board[0][5] = 'bR';
  const legalBlocked = getLegalChessMoves(st, 'w');
  assert.equal(legalBlocked.some((m) => m.castle === 'K'), false);
  assert.equal(legalBlocked.some((m) => m.castle === 'Q'), true);
});

test('checkmate (Fool’s mate) and stalemate detection work accurately', () => {
  let st = createInitialChessState();
  // 1. f3 e5 2. g4 Qh4#
  st = applyChessMove(st, { fr: 6, fc: 5, tr: 5, tc: 5 });
  st = applyChessMove(st, { fr: 1, fc: 4, tr: 3, tc: 4, doublePush: true });
  st = applyChessMove(st, { fr: 6, fc: 6, tr: 4, tc: 6, doublePush: true });
  const mateMv = { fr: 0, fc: 3, tr: 4, tc: 7 };
  assert.equal(moveToAlgebraic(st, mateMv), 'Qh4#');
  st = applyChessMove(st, mateMv);
  assert.deepEqual(getGameOutcome(st), { type: 'checkmate', winner: 'b' });

  // Stalemate: Black king on a8, White king on c7, White queen on b6
  const stale = emptyState('b');
  stale.board[0][0] = 'bK';
  stale.board[1][2] = 'wK';
  stale.board[2][1] = 'wQ';
  assert.deepEqual(getGameOutcome(stale), { type: 'stalemate' });
});

test('bot selects valid legal moves in both medium and pro modes', () => {
  let st = createInitialChessState();
  st = applyChessMove(st, { fr: 6, fc: 4, tr: 4, tc: 4, doublePush: true });
  const legal = getLegalChessMoves(st, 'b');

  const mvMed = chooseBotChessMove(st, 'medium', () => 0.1);
  assert.ok(mvMed && legal.some((m) => m.fr === mvMed.fr && m.fc === mvMed.fc && m.tr === mvMed.tr && m.tc === mvMed.tc));

  const mvPro = chooseBotChessMove(st, 'pro', () => 0.1);
  assert.ok(mvPro && legal.some((m) => m.fr === mvPro.fr && m.fc === mvPro.fc && m.tr === mvPro.tr && m.tc === mvPro.tc));
});

test('pawn promotion and captured summary work accurately', () => {
  const st = emptyState('w');
  st.board[1][0] = 'wP';
  st.board[7][4] = 'wK';
  st.board[0][7] = 'bK';

  const legal = getLegalChessMoves(st, 'w');
  const promos = legal.filter((m) => m.promo);
  assert.equal(promos.length, 4);

  const after = applyChessMove(st, promos.find((m) => m.promo === 'Q')!);
  assert.equal(after.board[0][0], 'wQ');
  const summary = getCapturedSummary(after.board);
  assert.equal(summary.materialDiff > 0, true);
});
