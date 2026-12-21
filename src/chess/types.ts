export type PieceColor = 'w' | 'b';
export type PieceType = 'P' | 'N' | 'B' | 'R' | 'Q' | 'K';
export type PieceCode = `${PieceColor}${PieceType}`;
export type BoardGrid = (PieceCode | null)[][];

export type BoardThemeId = 'slate' | 'wood' | 'emerald' | 'ice';
export type BotLevel = 'medium' | 'pro';
export type Language = 'id' | 'en';
export type ToneType = 'siren' | 'chime' | 'pulse';
export type PageId = 'game' | 'rules';

export interface SquareCoord {
  r: number;
  c: number;
}

export interface CastlingRights {
  wK: boolean;
  wQ: boolean;
  bK: boolean;
  bQ: boolean;
}

export interface ChessState {
  board: BoardGrid;
  turn: PieceColor;
  castling: CastlingRights;
  enPassant: SquareCoord | null;
  fullMove: number;
}

export interface ChessMove {
  fr: number;
  fc: number;
  tr: number;
  tc: number;
  promo?: Exclude<PieceType, 'P' | 'K'>;
  doublePush?: boolean;
  enPassant?: boolean;
  castle?: 'K' | 'Q';
}

export interface MoveRecord {
  moveNumber: number;
  color: PieceColor;
  notation: string;
  move: ChessMove;
}

export interface CapturedSummary {
  whiteCaptured: PieceType[]; // Black pieces captured by White
  blackCaptured: PieceType[]; // White pieces captured by Black
  materialDiff: number; // Positive = White advantage, Negative = Black advantage
}

export type GameOutcome =
  | { type: 'ongoing' }
  | { type: 'checkmate'; winner: PieceColor }
  | { type: 'stalemate' };

export interface MatchLogEntry {
  id: string;
  time: string;
  level: BotLevel;
  result: 'win' | 'loss' | 'draw';
  moves: number;
}
