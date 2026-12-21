const GAME_NAME = 'Game Catur';
const RULES_NAME = 'Aturan & Cara Main';
const BOARD_THEMES = ['slate', 'wood', 'emerald', 'ice'];

function hideSplashNow() {
  const splash = document.getElementById('splash');
  if (!splash) return;
  splash.classList.add('hide');
  setTimeout(() => splash.remove(), 300);
}
window.addEventListener('DOMContentLoaded', () => setTimeout(hideSplashNow, 500));
setTimeout(hideSplashNow, 1500);

const I18N = {
  id: {
    drawerTitle: 'Menu & Pengaturan',
    closeBtn: 'Tutup',
    drawerNavLabel: 'Halaman Fitur',
    boardThemeDrawerLabel: 'Tema Papan Catur',
    boardSkinLabel: 'Papan',
    tabGame: GAME_NAME,
    tabRules: RULES_NAME,
    gameGuide: '<strong>Game Catur:</strong> Pilih mode bot <strong>Santai</strong> atau <strong>Cepat</strong>, ganti tema papan, lalu mainkan bidak Putih melawan Bot.',
    chessLevelLabel: 'Mode Bot',
    chessMedium: 'Santai',
    chessPro: 'Cepat',
    chessResetBtn: 'Main Ulang',
    chessUndoBtn: 'Undo',
    chessTurnWhite: 'Giliran kamu (Putih).',
    chessTurnBot: 'Bot (Hitam) melangkah...',
    chessCheck: 'Skak!',
    chessCheckmateWhite: 'Skakmat! Kamu menang 🎉',
    chessCheckmateBlack: 'Skakmat! Bot menang.',
    chessStalemate: 'Remis (Stalemate).',
    chessPromoTitle: 'Pilih promosi bidak:',
    chessBestLabel: 'Menang vs Bot',
    chessMovesLabel: 'Langkah',
    chessStatusLabel: 'Status',
    horizonInfo: 'Mode: Game Catur vs Bot (Offline)',
    gameKicker: 'Catur vs Bot • Papan Kustom',
    rulesKicker: 'Panduan • Offline Ready',
    rulesTitle: 'Aturan & Cara Main',
    rulesIntro: 'Kamu bermain sebagai <strong>Putih</strong> melawan <strong>Bot (Hitam)</strong> secara 100% offline.',
    howToPlayTitle: 'Cara Main',
    howToPlay: [
      'Ketuk bidak Putih untuk melihat kotak tujuan (hijau = jalan, merah = makan).',
      'Ketuk kotak tujuan untuk melangkah. Bot akan membalas otomatis.',
      'Gunakan <strong>Undo</strong> untuk menarik 1 giliran penuh, atau <strong>Main Ulang</strong> untuk reset papan.',
      'Ganti tema papan (<strong>Slate</strong>, <strong>Kayu</strong>, <strong>Zamrud</strong>, <strong>Es</strong>) kapan saja dari bar papan atau menu ☰.'
    ],
    coreRulesTitle: 'Aturan Utama',
    coreRules: [
      '<strong>Pion:</strong> Maju 1 petak (2 petak dari posisi awal), makan menyilang, dan bisa promosi saat sampai baris terakhir.',
      '<strong>Benteng & Gajah:</strong> Lurus (horizontal/vertikal) untuk Benteng, diagonal untuk Gajah.',
      '<strong>Kuda:</strong> Melompat berbentuk L dan bisa melewati bidak lain.',
      '<strong>Menteri:</strong> Gabungan lurus dan diagonal.',
      '<strong>Raja & Rokade:</strong> Jalan 1 petak ke segala arah; rokade tersedia jika Raja & Benteng belum bergerak dan jalur aman.',
      '<strong>Skak, Skakmat & Remis:</strong> Lindungi Raja saat skak. Permainan selesai saat skakmat atau tidak ada langkah legal (stalemate).'
    ],
    langLabel: 'Bahasa / Language',
    themeLabel: 'Tema Tampilan',
    themeDark: 'Mode Gelap',
    themeLight: 'Mode Terang',
    quickDark: 'Tema: Gelap',
    quickLight: 'Tema: Terang',
    soundLabel: 'Suara Efek',
    toneLabel: 'Nada',
    toneSiren: 'Sirine Naik-Turun',
    toneChime: 'Bel Lembut',
    tonePulse: 'Bip Cepat',
    volumeLabel: 'Volume',
    testDesc: 'Uji suara efek',
    testToneBtn: 'Tes Nada',
    sessionLabel: 'Info Sesi',
    devRole: 'BUILT BY • DEV',
    standby: 'Offline Ready',
    soundActive: 'Suara: Aktif',
    soundSilent: 'Suara: Hening',
    logTitleLabel: 'Riwayat Main',
    clearLogBtn: 'Hapus',
    logEmpty: 'Belum ada hasil pertandingan catur.',
    silentShort: 'Hening'
  },
  en: {
    drawerTitle: 'Menu & Settings',
    closeBtn: 'Close',
    drawerNavLabel: 'Feature Pages',
    boardThemeDrawerLabel: 'Chess Board Theme',
    boardSkinLabel: 'Board',
    tabGame: GAME_NAME,
    tabRules: 'Rules & How to Play',
    gameGuide: '<strong>Game Catur:</strong> Pick <strong>Casual</strong> or <strong>Fast</strong> bot mode, switch board themes, and play White against the Bot.',
    chessLevelLabel: 'Bot Mode',
    chessMedium: 'Casual',
    chessPro: 'Fast',
    chessResetBtn: 'Restart',
    chessUndoBtn: 'Undo',
    chessTurnWhite: 'Your turn (White).',
    chessTurnBot: 'Bot (Black) moving...',
    chessCheck: 'Check!',
    chessCheckmateWhite: 'Checkmate! You win 🎉',
    chessCheckmateBlack: 'Checkmate! Bot wins.',
    chessStalemate: 'Draw (Stalemate).',
    chessPromoTitle: 'Choose promotion piece:',
    chessBestLabel: 'Wins vs Bot',
    chessMovesLabel: 'Moves',
    chessStatusLabel: 'Status',
    horizonInfo: 'Mode: Game Catur vs Bot (Offline)',
    gameKicker: 'Chess vs Bot • Custom Board',
    rulesKicker: 'Guide • Offline Ready',
    rulesTitle: 'Rules & How to Play',
    rulesIntro: 'You play as <strong>White</strong> against the <strong>Bot (Black)</strong> 100% offline.',
    howToPlayTitle: 'How to Play',
    howToPlay: [
      'Tap a White piece to preview moves (green = move, red = capture).',
      'Tap a target square to move. The Bot replies automatically.',
      'Use <strong>Undo</strong> to step back one full turn, or <strong>Restart</strong> to reset the board.',
      'Switch board themes (<strong>Slate</strong>, <strong>Wood</strong>, <strong>Emerald</strong>, <strong>Ice</strong>) anytime from the board bar or ☰ menu.'
    ],
    coreRulesTitle: 'Core Rules',
    coreRules: [
      '<strong>Pawn:</strong> Moves 1 square forward (2 from start), captures diagonally, promotes on the last rank.',
      '<strong>Rook & Bishop:</strong> Straight lines for Rooks, diagonals for Bishops.',
      '<strong>Knight:</strong> Jumps in an L-shape and can leap over pieces.',
      '<strong>Queen:</strong> Combines straight and diagonal movement.',
      '<strong>King & Castling:</strong> 1 square any direction; castle when King & Rook are unmoved and path is safe.',
      '<strong>Check, Checkmate & Draw:</strong> Defend your King in check. Ends on checkmate or no legal moves (stalemate).'
    ],
    langLabel: 'Language / Bahasa',
    themeLabel: 'Appearance Theme',
    themeDark: 'Dark Mode',
    themeLight: 'Light Mode',
    quickDark: 'Theme: Dark',
    quickLight: 'Theme: Light',
    soundLabel: 'Sound Effects',
    toneLabel: 'Tone',
    toneSiren: 'Rising Siren',
    toneChime: 'Soft Chime',
    tonePulse: 'Fast Beep',
    volumeLabel: 'Volume',
    testDesc: 'Test current sound effect',
    testToneBtn: 'Test Tone',
    sessionLabel: 'Session Info',
    devRole: 'BUILT BY • DEV',
    standby: 'Offline Ready',
    soundActive: 'Sound: On',
    soundSilent: 'Sound: Muted',
    logTitleLabel: 'Play Log',
    clearLogBtn: 'Clear',
    logEmpty: 'No chess games logged yet.',
    silentShort: 'Muted'
  }
};

const CHESS_UNICODE = {
  wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
  bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
};
const PIECE_VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
const PST = {
  P: [
    [0,0,0,0,0,0,0,0],[50,50,50,50,50,50,50,50],[10,10,20,30,30,20,10,10],[5,5,10,25,25,10,5,5],
    [0,0,0,20,20,0,0,0],[5,-5,-10,0,0,-10,-5,5],[5,10,10,-20,-20,10,10,5],[0,0,0,0,0,0,0,0]
  ],
  N: [
    [-50,-40,-30,-30,-30,-30,-40,-50],[-40,-20,0,0,0,0,-20,-40],[-30,0,10,15,15,10,0,-30],[-30,5,15,20,20,15,5,-30],
    [-30,0,15,20,20,15,0,-30],[-30,5,10,15,15,10,5,-30],[-40,-20,0,5,5,0,-20,-40],[-50,-40,-30,-30,-30,-30,-40,-50]
  ],
  B: [
    [-20,-10,-10,-10,-10,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,10,10,5,0,-10],[-10,5,5,10,10,5,5,-10],
    [-10,0,10,10,10,10,0,-10],[-10,10,10,10,10,10,10,-10],[-10,5,0,0,0,0,5,-10],[-20,-10,-10,-10,-10,-10,-10,-20]
  ],
  R: [
    [0,0,0,0,0,0,0,0],[5,10,10,10,10,10,10,5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],
    [-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[0,0,0,5,5,0,0,0]
  ],
  Q: [
    [-20,-10,-10,-5,-5,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,5,5,5,0,-10],[-5,0,5,5,5,5,0,-5],
    [0,0,5,5,5,5,0,-5],[-10,5,5,5,5,5,0,-10],[-10,0,5,0,0,0,0,-10],[-20,-10,-10,-5,-5,-10,-10,-20]
  ],
  K: [
    [-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],
    [-20,-30,-30,-40,-40,-30,-30,-20],[-10,-20,-20,-20,-20,-20,-20,-10],[20,20,0,0,0,0,20,20],[20,30,10,0,0,10,30,20]
  ]
};

function createInitialChessState() {
  return {
    board: [
      ['bR','bN','bB','bQ','bK','bB','bN','bR'],
      ['bP','bP','bP','bP','bP','bP','bP','bP'],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      ['wP','wP','wP','wP','wP','wP','wP','wP'],
      ['wR','wN','wB','wQ','wK','wB','wN','wR']
    ],
    turn: 'w',
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    enPassant: null,
    fullMove: 1
  };
}

const cloneChessState = (st) => ({
  board: st.board.map((r) => r.slice()),
  turn: st.turn,
  castling: { ...st.castling },
  enPassant: st.enPassant ? { ...st.enPassant } : null,
  fullMove: st.fullMove
});

const inBounds = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

function findKing(board, color) {
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (board[r][c] === color + 'K') return { r, c };
  return null;
}

function isSquareAttacked(board, tr, tc, byColor) {
  const pawnDir = byColor === 'w' ? -1 : 1;
  for (const dc of [-1, 1]) {
    const pr = tr - pawnDir, pc = tc - dc;
    if (inBounds(pr, pc) && board[pr][pc] === byColor + 'P') return true;
  }
  for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
    const nr = tr + dr, nc = tc + dc;
    if (inBounds(nr, nc) && board[nr][nc] === byColor + 'N') return true;
  }
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const nr = tr + dr, nc = tc + dc;
    if (inBounds(nr, nc) && board[nr][nc] === byColor + 'K') return true;
  }
  for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
    let nr = tr + dr, nc = tc + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) { if (p[0] === byColor && (p[1] === 'R' || p[1] === 'Q')) return true; break; }
      nr += dr; nc += dc;
    }
  }
  for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
    let nr = tr + dr, nc = tc + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) { if (p[0] === byColor && (p[1] === 'B' || p[1] === 'Q')) return true; break; }
      nr += dr; nc += dc;
    }
  }
  return false;
}

function isInCheck(board, color) {
  const k = findKing(board, color);
  return k ? isSquareAttacked(board, k.r, k.c, color === 'w' ? 'b' : 'w') : false;
}

function generatePseudoMoves(st, color = st.turn) {
  const moves = [];
  const enemy = color === 'w' ? 'b' : 'w';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const piece = st.board[r][c];
    if (!piece || piece[0] !== color) continue;
    const type = piece[1];
    if (type === 'P') {
      const dir = color === 'w' ? -1 : 1, startRow = color === 'w' ? 6 : 1, promoRow = color === 'w' ? 0 : 7;
      const nr = r + dir;
      if (inBounds(nr, c) && !st.board[nr][c]) {
        if (nr === promoRow) for (const pr of ['Q', 'R', 'B', 'N']) moves.push({ fr: r, fc: c, tr: nr, tc: c, promo: pr });
        else {
          moves.push({ fr: r, fc: c, tr: nr, tc: c });
          const nr2 = r + dir * 2;
          if (r === startRow && !st.board[nr2][c]) moves.push({ fr: r, fc: c, tr: nr2, tc: c, doublePush: true });
        }
      }
      for (const dc of [-1, 1]) {
        const nc = c + dc;
        if (!inBounds(nr, nc)) continue;
        const target = st.board[nr][nc];
        if (target && target[0] === enemy) {
          if (nr === promoRow) for (const pr of ['Q', 'R', 'B', 'N']) moves.push({ fr: r, fc: c, tr: nr, tc: nc, promo: pr });
          else moves.push({ fr: r, fc: c, tr: nr, tc: nc });
        } else if (st.enPassant && st.enPassant.r === nr && st.enPassant.c === nc) {
          moves.push({ fr: r, fc: c, tr: nr, tc: nc, enPassant: true });
        }
      }
    } else if (type === 'N') {
      for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
        const nr = r + dr, nc = c + dc;
        if (inBounds(nr, nc) && (!st.board[nr][nc] || st.board[nr][nc][0] === enemy)) moves.push({ fr: r, fc: c, tr: nr, tc: nc });
      }
    } else if (type === 'K') {
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nr = r + dr, nc = c + dc;
        if (inBounds(nr, nc) && (!st.board[nr][nc] || st.board[nr][nc][0] === enemy)) moves.push({ fr: r, fc: c, tr: nr, tc: nc });
      }
      const homeRow = color === 'w' ? 7 : 0;
      if (r === homeRow && c === 4 && !isSquareAttacked(st.board, r, c, enemy)) {
        if (st.castling[color + 'K'] && !st.board[r][5] && !st.board[r][6] && st.board[r][7] === color + 'R' && !isSquareAttacked(st.board, r, 5, enemy) && !isSquareAttacked(st.board, r, 6, enemy)) {
          moves.push({ fr: r, fc: 4, tr: r, tc: 6, castle: 'K' });
        }
        if (st.castling[color + 'Q'] && !st.board[r][3] && !st.board[r][2] && !st.board[r][1] && st.board[r][0] === color + 'R' && !isSquareAttacked(st.board, r, 3, enemy) && !isSquareAttacked(st.board, r, 2, enemy)) {
          moves.push({ fr: r, fc: 4, tr: r, tc: 2, castle: 'Q' });
        }
      }
    } else {
      const dirs = type === 'B' ? [[-1,-1],[-1,1],[1,-1],[1,1]]
        : type === 'R' ? [[-1,0],[1,0],[0,-1],[0,1]]
        : [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (inBounds(nr, nc)) {
          const t = st.board[nr][nc];
          if (!t) moves.push({ fr: r, fc: c, tr: nr, tc: nc });
          else { if (t[0] === enemy) moves.push({ fr: r, fc: c, tr: nr, tc: nc }); break; }
          nr += dr; nc += dc;
        }
      }
    }
  }
  return moves;
}

function applyChessMove(st, mv) {
  const next = cloneChessState(st);
  const piece = next.board[mv.fr][mv.fc];
  const color = piece[0];
  next.board[mv.fr][mv.fc] = null;
  next.enPassant = null;
  if (mv.enPassant) next.board[color === 'w' ? mv.tr + 1 : mv.tr - 1][mv.tc] = null;
  next.board[mv.tr][mv.tc] = mv.promo ? (color + mv.promo) : piece;
  if (mv.castle) {
    const row = color === 'w' ? 7 : 0;
    if (mv.castle === 'K') { next.board[row][5] = color + 'R'; next.board[row][7] = null; }
    else { next.board[row][3] = color + 'R'; next.board[row][0] = null; }
  }
  if (mv.doublePush) next.enPassant = { r: (mv.fr + mv.tr) / 2, c: mv.fc };
  if (piece === 'wK') { next.castling.wK = false; next.castling.wQ = false; }
  if (piece === 'bK') { next.castling.bK = false; next.castling.bQ = false; }
  if ((mv.fr === 7 && mv.fc === 0) || (mv.tr === 7 && mv.tc === 0)) next.castling.wQ = false;
  if ((mv.fr === 7 && mv.fc === 7) || (mv.tr === 7 && mv.tc === 7)) next.castling.wK = false;
  if ((mv.fr === 0 && mv.fc === 0) || (mv.tr === 0 && mv.tc === 0)) next.castling.bQ = false;
  if ((mv.fr === 0 && mv.fc === 7) || (mv.tr === 0 && mv.tc === 7)) next.castling.bK = false;
  if (color === 'b') next.fullMove += 1;
  next.turn = color === 'w' ? 'b' : 'w';
  return next;
}

const getLegalChessMoves = (st, color = st.turn) =>
  generatePseudoMoves(st, color).filter((mv) => !isInCheck(applyChessMove(st, mv).board, color));

function evaluateBoardForBot(board) {
  let score = 0;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = board[r][c];
    if (!p) continue;
    const val = (PIECE_VAL[p[1]] || 0) + (PST[p[1]]?.[p[0] === 'w' ? r : 7 - r]?.[c] || 0);
    score += p[0] === 'b' ? val : -val;
  }
  return score;
}

function chooseBotChessMove(st, mode) {
  const legal = getLegalChessMoves(st, 'b');
  if (!legal.length) return null;

  if (mode === 'medium') {
    const scored = legal.map((mv) => {
      const next = applyChessMove(st, mv);
      const cap = st.board[mv.tr][mv.tc] ? PIECE_VAL[st.board[mv.tr][mv.tc][1]] : 0;
      const danger = isSquareAttacked(next.board, mv.tr, mv.tc, 'w') ? (PIECE_VAL[st.board[mv.fr][mv.fc]?.[1]] || 100) * 0.5 : 0;
      return { mv, val: evaluateBoardForBot(next.board) + cap * 0.35 - danger + (Math.random() * 65) };
    });
    scored.sort((a, b) => b.val - a.val);
    const pool = scored.slice(0, Math.min(3, scored.length));
    return pool[Math.floor(Math.random() * pool.length)].mv;
  }

  let bestMv = legal[0];
  let bestVal = -Infinity;
  for (const mv of legal) {
    const next = applyChessMove(st, mv);
    let val = evaluateBoardForBot(next.board);
    if (st.board[mv.tr][mv.tc]) val += PIECE_VAL[st.board[mv.tr][mv.tc][1]] * 0.5;
    if (mv.promo) val += PIECE_VAL[mv.promo] * 0.5;
    if (isInCheck(next.board, 'w')) val += 45;
    if (isSquareAttacked(next.board, mv.tr, mv.tc, 'w')) {
      val -= (PIECE_VAL[st.board[mv.fr][mv.fc]?.[1]] || 100) * 0.75;
    }
    val += Math.random() * 12;
    if (val > bestVal) { bestVal = val; bestMv = mv; }
  }
  return bestMv;
}

function moveToAlgebraic(st, mv) {
  const files = 'abcdefgh';
  const piece = st.board[mv.fr][mv.fc];
  const prefix = piece && piece[1] !== 'P' ? piece[1] : '';
  const cap = (st.board[mv.tr][mv.tc] || mv.enPassant) ? 'x' : '';
  return `${prefix}${cap}${files[mv.tc]}${8 - mv.tr}${mv.promo ? '=' + mv.promo : ''}`;
}

const byId = (id) => document.getElementById(id);

const menuBtn = byId('menuBtn'), closeDrawerBtn = byId('closeDrawerBtn'), drawer = byId('drawer'), scrim = byId('scrim');
const tabGameBtn = byId('tabGameBtn'), tabRulesBtn = byId('tabRulesBtn'), drawerGoGame = byId('drawerGoGame'), drawerGoRules = byId('drawerGoRules');
const pageGame = byId('pageGame'), pageRules = byId('pageRules'), appTitle = byId('appTitle'), horizonKicker = byId('horizonKicker');
const chessBoardEl = byId('chessBoard'), chessStatusEl = byId('chessStatus'), chessMovesEl = byId('chessMoves'), chessWinsEl = byId('chessWinsVal');
const chessLevelMediumBtn = byId('chessLevelMedium'), chessLevelProBtn = byId('chessLevelPro'), chessResetBtn = byId('chessResetBtn'), chessUndoBtn = byId('chessUndoBtn'), chessPromoBox = byId('chessPromoBox');
const logList = byId('logList'), clearLogBtn = byId('clearLogBtn');
const langIdBtn = byId('langIdBtn'), langEnBtn = byId('langEnBtn'), themeDarkBtn = byId('themeDarkBtn'), themeLightBtn = byId('themeLightBtn'), quickThemeBtn = byId('quickThemeBtn');
const silentBtn = byId('silentBtn'), toneSelect = byId('toneSelect'), volumeRange = byId('volumeRange'), volumeVal = byId('volumeVal'), testToneBtn = byId('testToneBtn'), drawerSummary = byId('drawerSummary');
const boardThemeButtons = Array.from(document.querySelectorAll('[data-board-theme]'));

let currentPage = 'game', lang = 'id', silentMode = false, lightMode = false, boardTheme = 'slate', audioCtx = null;
let chessLevel = 'medium', chessState = createInitialChessState(), chessHistory = [], chessMoveLog = [], chessSelected = null, chessLegalForSelected = [], chessPendingPromo = null, chessGameOver = false, chessBotBusy = false, chessBotTimer = null, chessWins = 0;

const t = (k) => I18N[lang]?.[k] ?? I18N.id[k] ?? k;
const nowClock = () => new Date().toTimeString().slice(0, 8);
const setText = (id, v) => { const el = byId(id); if (el) el.textContent = v; };
const setHtml = (id, v) => { const el = byId(id); if (el) el.innerHTML = v; };

function clearBotTimer() {
  if (chessBotTimer) { clearTimeout(chessBotTimer); chessBotTimer = null; }
  chessBotBusy = false;
}

function applyBoardTheme(theme) {
  boardTheme = BOARD_THEMES.includes(theme) ? theme : 'slate';
  if (chessBoardEl) {
    BOARD_THEMES.forEach((th) => chessBoardEl.classList.remove('board-' + th));
    chessBoardEl.classList.add('board-' + boardTheme);
  }
  boardThemeButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.boardTheme === boardTheme));
  try { localStorage.setItem('game_catur_board_theme', boardTheme); } catch (_) {}
}

function addGameLog(txt) {
  if (!logList) return;
  const e = logList.querySelector('.log-muted');
  if (e) e.remove();
  const li = document.createElement('li');
  li.textContent = txt;
  logList.prepend(li);
  while (logList.children.length > 8) logList.removeChild(logList.lastElementChild);
}

function syncChessStats() {
  if (chessWinsEl) chessWinsEl.textContent = String(chessWins);
  if (chessMovesEl) chessMovesEl.textContent = chessMoveLog.length ? chessMoveLog.join(' ') : '-';
  syncDrawerSummary();
}

function renderChessBoard() {
  if (!chessBoardEl) return;
  chessBoardEl.innerHTML = '';
  const kingCheck = isInCheck(chessState.board, chessState.turn) ? findKing(chessState.board, chessState.turn) : null;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const sq = document.createElement('button');
    sq.type = 'button';
    const p = chessState.board[r][c];
    const sel = chessSelected && chessSelected.r === r && chessSelected.c === c;
    const mv = chessLegalForSelected.find((m) => m.tr === r && m.tc === c);
    const chk = kingCheck && kingCheck.r === r && kingCheck.c === c;
    sq.className = `chess-sq ${(r + c) % 2 === 0 ? 'light' : 'dark'}${sel ? ' selected' : ''}${mv ? (p ? ' capture' : ' legal') : ''}${chk ? ' check' : ''}`;
    sq.textContent = p ? CHESS_UNICODE[p] : '';
    sq.addEventListener('click', () => handleChessSquareClick(r, c));
    chessBoardEl.appendChild(sq);
  }
}

function scheduleBotMove() {
  clearBotTimer();
  if (chessGameOver || chessState.turn !== 'b') return;
  chessBotBusy = true;
  if (chessStatusEl) chessStatusEl.textContent = t('chessTurnBot');

  chessBotTimer = setTimeout(() => {
    chessBotTimer = null;
    try {
      const legal = getLegalChessMoves(chessState, 'b');
      if (!legal.length) { chessBotBusy = false; return; }
      const botMove = chooseBotChessMove(chessState, chessLevel) || legal[0];
      chessBotBusy = false;
      finishChessMove(botMove);
    } catch (_) {
      const fallback = getLegalChessMoves(chessState, 'b')[0];
      chessBotBusy = false;
      if (fallback) finishChessMove(fallback);
    }
  }, chessLevel === 'pro' ? 80 : 160);
}

function finishChessMove(mv) {
  const mover = chessState.turn;
  const moveNum = chessState.fullMove;
  const note = moveToAlgebraic(chessState, mv);
  chessHistory.push(cloneChessState(chessState));
  chessState = applyChessMove(chessState, mv);
  chessMoveLog.push(`${mover === 'w' ? moveNum + '.' : ''}${note}`);
  chessSelected = null;
  chessLegalForSelected = [];
  if (chessPromoBox) chessPromoBox.hidden = true;
  chessPendingPromo = null;

  const legalNext = getLegalChessMoves(chessState, chessState.turn);
  const inCheck = isInCheck(chessState.board, chessState.turn);
  if (!legalNext.length) {
    clearBotTimer();
    chessGameOver = true;
    if (inCheck) {
      if (chessState.turn === 'b') {
        chessWins += 1;
        try { localStorage.setItem('game_catur_wins', String(chessWins)); } catch (_) {}
        if (chessStatusEl) chessStatusEl.textContent = t('chessCheckmateWhite');
        addGameLog(`[${nowClock()}] ${GAME_NAME} (${chessLevel.toUpperCase()}): Menang`);
      } else {
        if (chessStatusEl) chessStatusEl.textContent = t('chessCheckmateBlack');
        addGameLog(`[${nowClock()}] ${GAME_NAME} (${chessLevel.toUpperCase()}): Kalah`);
      }
    } else {
      if (chessStatusEl) chessStatusEl.textContent = t('chessStalemate');
      addGameLog(`[${nowClock()}] ${GAME_NAME} (${chessLevel.toUpperCase()}): Remis`);
    }
  } else if (chessStatusEl) {
    chessStatusEl.textContent = `${inCheck ? t('chessCheck') + ' ' : ''}${chessState.turn === 'b' ? t('chessTurnBot') : t('chessTurnWhite')}`;
  }
  syncChessStats();
  renderChessBoard();

  if (!chessGameOver && chessState.turn === 'b') scheduleBotMove();
}

function handleChessSquareClick(r, c) {
  if (chessGameOver || chessBotBusy || chessPendingPromo || chessState.turn !== 'w') return;
  const p = chessState.board[r][c];
  if (chessSelected) {
    const m = chessLegalForSelected.filter((x) => x.tr === r && x.tc === c);
    if (m.length) {
      if (m.some((x) => x.promo)) {
        chessPendingPromo = { fr: chessSelected.r, fc: chessSelected.c, tr: r, tc: c };
        if (chessPromoBox) chessPromoBox.hidden = false;
        return;
      }
      finishChessMove(m[0]);
      return;
    }
  }
  if (p && p[0] === 'w') {
    chessSelected = { r, c };
    chessLegalForSelected = getLegalChessMoves(chessState, 'w').filter((x) => x.fr === r && x.fc === c);
  } else {
    chessSelected = null;
    chessLegalForSelected = [];
  }
  renderChessBoard();
}

function resetChessGame() {
  clearBotTimer();
  chessState = createInitialChessState();
  chessHistory = []; chessMoveLog = []; chessSelected = null; chessLegalForSelected = [];
  chessPendingPromo = null; chessGameOver = false;
  if (chessPromoBox) chessPromoBox.hidden = true;
  if (chessStatusEl) chessStatusEl.textContent = t('chessTurnWhite');
  syncChessStats();
  renderChessBoard();
}

function setChessLevel(lvl) {
  chessLevel = lvl === 'pro' ? 'pro' : 'medium';
  chessLevelMediumBtn?.classList.toggle('active', chessLevel === 'medium');
  chessLevelProBtn?.classList.toggle('active', chessLevel === 'pro');
  try { localStorage.setItem('game_catur_level', chessLevel); } catch (_) {}
  syncDrawerSummary();
}

function unlockAudio() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playTone() {
  if (silentMode) return;
  const peak = (Math.max(0, Math.min(100, Number(volumeRange?.value) || 0)) / 100) * 0.35;
  if (peak <= 0.001) return;
  unlockAudio();
  if (!audioCtx) return;
  const now = audioCtx.currentTime, osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = toneSelect?.value === 'pulse' ? 'square' : toneSelect?.value === 'chime' ? 'sine' : 'triangle';
  osc.frequency.setValueAtTime(740, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(now); osc.stop(now + 0.26);
}

function syncDrawerSummary() {
  if (!drawerSummary) return;
  const vol = silentMode ? t('silentShort') : `${volumeRange?.value ?? 70}%`;
  const lvl = chessLevel === 'pro' ? t('chessPro') : t('chessMedium');
  drawerSummary.textContent = `${GAME_NAME} (${lvl}) • Menang: ${chessWins} • ${vol}`;
}

function syncFeatureTitle() {
  const isRules = currentPage === 'rules';
  const title = isRules ? t('tabRules') : GAME_NAME;
  if (appTitle) appTitle.textContent = title;
  document.title = GAME_NAME;
  if (horizonKicker) horizonKicker.textContent = isRules ? t('rulesKicker') : t('gameKicker');
}

function switchPage(p) {
  currentPage = p === 'rules' ? 'rules' : 'game';
  pageGame?.classList.toggle('active', currentPage === 'game');
  pageRules?.classList.toggle('active', currentPage === 'rules');
  tabGameBtn?.classList.toggle('active', currentPage === 'game');
  tabRulesBtn?.classList.toggle('active', currentPage === 'rules');
  drawerGoGame?.classList.toggle('active', currentPage === 'game');
  drawerGoRules?.classList.toggle('active', currentPage === 'rules');
  syncFeatureTitle();
}

const closeDrawer = () => { drawer?.classList.remove('open'); scrim?.classList.remove('open'); };

function renderListHtml(id, items) {
  const el = byId(id);
  if (el) el.innerHTML = items.map((x) => `<li>${x}</li>`).join('');
}

function applyTheme(isLight) {
  lightMode = Boolean(isLight);
  document.body.classList.toggle('light-theme', lightMode);
  themeDarkBtn?.classList.toggle('active', !lightMode);
  themeLightBtn?.classList.toggle('active', lightMode);
  if (quickThemeBtn) { quickThemeBtn.textContent = lightMode ? t('quickLight') : t('quickDark'); quickThemeBtn.classList.toggle('on', lightMode); }
  try { localStorage.setItem('game_catur_theme', lightMode ? 'light' : 'dark'); } catch (_) {}
}

function applyLanguage(nextLang) {
  lang = nextLang === 'en' ? 'en' : 'id';
  document.documentElement.lang = lang;
  langIdBtn?.classList.toggle('active', lang === 'id'); langEnBtn?.classList.toggle('active', lang === 'en');
  setText('drawerTitle', t('drawerTitle')); setText('closeDrawerBtn', t('closeBtn')); setText('drawerNavLabel', t('drawerNavLabel'));
  setText('boardThemeDrawerLabel', t('boardThemeDrawerLabel')); setText('boardSkinLabel', t('boardSkinLabel'));
  setText('tabGameBtn', t('tabGame')); setText('tabRulesBtn', t('tabRules')); setText('drawerGoGame', t('tabGame')); setText('drawerGoRules', t('tabRules'));
  setHtml('gameGuide', t('gameGuide')); setText('chessLevelLabel', t('chessLevelLabel')); setText('chessLevelMedium', t('chessMedium')); setText('chessLevelPro', t('chessPro'));
  setText('chessResetBtn', t('chessResetBtn')); setText('chessUndoBtn', t('chessUndoBtn')); setText('chessPromoTitle', t('chessPromoTitle'));
  setText('chessBestLabel', t('chessBestLabel')); setText('chessMovesLabel', t('chessMovesLabel')); setText('chessStatusLabel', t('chessStatusLabel')); setText('horizonInfo', t('horizonInfo'));
  if (!chessGameOver && chessStatusEl) chessStatusEl.textContent = chessState.turn === 'w' ? t('chessTurnWhite') : t('chessTurnBot');
  setText('rulesTitle', t('rulesTitle')); setHtml('rulesIntro', t('rulesIntro'));
  setText('howToPlayTitle', t('howToPlayTitle')); setText('coreRulesTitle', t('coreRulesTitle'));
  renderListHtml('howToPlayList', t('howToPlay')); renderListHtml('coreRulesList', t('coreRules'));
  setText('langLabel', t('langLabel')); setText('themeLabel', t('themeLabel')); setText('themeDarkBtn', t('themeDark')); setText('themeLightBtn', t('themeLight'));
  if (quickThemeBtn) quickThemeBtn.textContent = lightMode ? t('quickLight') : t('quickDark');
  setText('soundLabel', t('soundLabel')); setText('toneLabel', t('toneLabel'));
  if (toneSelect?.options?.length >= 3) { toneSelect.options[0].textContent = t('toneSiren'); toneSelect.options[1].textContent = t('toneChime'); toneSelect.options[2].textContent = t('tonePulse'); }
  setText('volumeLabel', t('volumeLabel')); setText('testDesc', t('testDesc')); setText('testToneBtn', t('testToneBtn'));
  setText('sessionLabel', t('sessionLabel')); setText('drawerDevRole', t('devRole')); setText('footerDevRole', t('devRole'));
  if (silentBtn) silentBtn.textContent = silentMode ? t('soundSilent') : t('soundActive');
  setText('logTitleLabel', t('logTitleLabel')); setText('clearLogBtn', t('clearLogBtn'));
  const emp = byId('logEmptyText'); if (emp) emp.textContent = t('logEmpty');
  setText('badgeText', t('standby'));
  syncFeatureTitle(); syncDrawerSummary();
  try { localStorage.setItem('game_catur_lang', lang); } catch (_) {}
}

function bindEvents() {
  boardThemeButtons.forEach((btn) => btn.addEventListener('click', () => applyBoardTheme(btn.dataset.boardTheme)));
  chessLevelMediumBtn?.addEventListener('click', () => setChessLevel('medium'));
  chessLevelProBtn?.addEventListener('click', () => setChessLevel('pro'));
  chessResetBtn?.addEventListener('click', resetChessGame);
  chessUndoBtn?.addEventListener('click', () => {
    if (chessBotBusy || chessHistory.length < 2) return;
    clearBotTimer();
    chessHistory.pop(); chessState = chessHistory.pop(); chessMoveLog.splice(-2, 2);
    chessSelected = null; chessLegalForSelected = []; chessPendingPromo = null; chessGameOver = false;
    if (chessPromoBox) chessPromoBox.hidden = true;
    if (chessStatusEl) chessStatusEl.textContent = t('chessTurnWhite');
    syncChessStats(); renderChessBoard();
  });
  chessPromoBox?.querySelectorAll('[data-promo]')?.forEach((btn) => btn.addEventListener('click', () => {
    if (chessPendingPromo) finishChessMove({ ...chessPendingPromo, promo: btn.dataset.promo });
  }));
  clearLogBtn?.addEventListener('click', () => { if (logList) logList.innerHTML = `<li class="log-muted" id="logEmptyText">${t('logEmpty')}</li>`; });

  tabGameBtn?.addEventListener('click', () => switchPage('game'));
  tabRulesBtn?.addEventListener('click', () => switchPage('rules'));
  drawerGoGame?.addEventListener('click', () => { switchPage('game'); closeDrawer(); });
  drawerGoRules?.addEventListener('click', () => { switchPage('rules'); closeDrawer(); });
  menuBtn?.addEventListener('click', () => { drawer?.classList.add('open'); scrim?.classList.add('open'); syncDrawerSummary(); });
  closeDrawerBtn?.addEventListener('click', closeDrawer); scrim?.addEventListener('click', closeDrawer);

  langIdBtn?.addEventListener('click', () => applyLanguage('id')); langEnBtn?.addEventListener('click', () => applyLanguage('en'));
  themeDarkBtn?.addEventListener('click', () => applyTheme(false)); themeLightBtn?.addEventListener('click', () => applyTheme(true));
  quickThemeBtn?.addEventListener('click', () => applyTheme(!lightMode));

  silentBtn?.addEventListener('click', () => { silentMode = !silentMode; silentBtn.textContent = silentMode ? t('soundSilent') : t('soundActive'); silentBtn.classList.toggle('on', silentMode); if (silentMode && audioCtx?.state === 'running') audioCtx.suspend(); syncDrawerSummary(); });
  volumeRange?.addEventListener('input', () => { if (volumeVal) volumeVal.textContent = `${volumeRange.value}%`; if (Number(volumeRange.value) > 0 && silentMode) { silentMode = false; if (silentBtn) { silentBtn.textContent = t('soundActive'); silentBtn.classList.remove('on'); } } syncDrawerSummary(); });
  testToneBtn?.addEventListener('click', () => { if (silentMode) { silentMode = false; silentBtn?.classList.remove('on'); } if (volumeRange && Number(volumeRange.value) === 0) { volumeRange.value = '70'; if (volumeVal) volumeVal.textContent = '70%'; } playTone(); });
  toneSelect?.addEventListener('change', () => { syncDrawerSummary(); try { localStorage.setItem('game_catur_tone', toneSelect.value); } catch (_) {} });
}

function init() {
  try {
    try { chessWins = Math.max(0, Number(localStorage.getItem('game_catur_wins')) || 0); } catch (_) { chessWins = 0; }
    try { chessLevel = localStorage.getItem('game_catur_level') === 'pro' ? 'pro' : 'medium'; } catch (_) { chessLevel = 'medium'; }
    try { const st = localStorage.getItem('game_catur_tone'); if (toneSelect && st && [...toneSelect.options].some((o) => o.value === st)) toneSelect.value = st; } catch (_) {}
    try {
      applyTheme(localStorage.getItem('game_catur_theme') === 'light');
      applyLanguage(localStorage.getItem('game_catur_lang') === 'en' ? 'en' : 'id');
      applyBoardTheme(localStorage.getItem('game_catur_board_theme') || 'slate');
    } catch (_) {
      applyTheme(false); applyLanguage('id'); applyBoardTheme('slate');
    }
    bindEvents();
    setChessLevel(chessLevel);
    resetChessGame();
    syncFeatureTitle();
  } finally {
    setTimeout(hideSplashNow, 300);
  }
}

init();
