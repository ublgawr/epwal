import { Volume2, VolumeX, X } from 'lucide-react';
import { BOARD_THEMES, I18N } from '../chess/i18n';
import type { BoardThemeId, BotLevel, Language, PageId, ToneType } from '../chess/types';

interface SettingsDrawerProps {
  open: boolean;
  lang: Language;
  page: PageId;
  boardTheme: BoardThemeId;
  darkMode: boolean;
  botLevel: BotLevel;
  wins: number;
  silentMode: boolean;
  tone: ToneType;
  volume: number;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
  onBoardThemeChange: (theme: BoardThemeId) => void;
  onLanguageChange: (lang: Language) => void;
  onThemeChange: (dark: boolean) => void;
  onToggleSilent: () => void;
  onToneChange: (tone: ToneType) => void;
  onVolumeChange: (vol: number) => void;
  onTestTone: () => void;
}

export function SettingsDrawer({
  open,
  lang,
  page,
  boardTheme,
  darkMode,
  botLevel,
  wins,
  silentMode,
  tone,
  volume,
  onClose,
  onNavigate,
  onBoardThemeChange,
  onLanguageChange,
  onThemeChange,
  onToggleSilent,
  onToneChange,
  onVolumeChange,
  onTestTone,
}: SettingsDrawerProps) {
  const t = I18N[lang];
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/55 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t.drawerTitle}
        className="relative z-10 w-[min(340px,88vw)] h-full bg-white dark:bg-[#141921] border-r border-stone-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-y-auto p-5 gap-6"
      >
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-4">
          <h2 className="font-display text-lg font-bold text-stone-900 dark:text-slate-100">
            {t.drawerTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pages */}
        <section className="flex flex-col gap-2.5">
          <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
            {t.drawerNavLabel}
          </span>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-stone-100 dark:bg-[#1d2430]">
            <button
              type="button"
              onClick={() => {
                onNavigate('game');
                onClose();
              }}
              className={`py-2 px-3 rounded-md text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${
                page === 'game'
                  ? 'bg-white dark:bg-[#2a3444] text-stone-900 dark:text-slate-50 shadow-sm'
                  : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
              }`}
            >
              {t.tabGame}
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('rules');
                onClose();
              }}
              className={`py-2 px-3 rounded-md text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${
                page === 'rules'
                  ? 'bg-white dark:bg-[#2a3444] text-stone-900 dark:text-slate-50 shadow-sm'
                  : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
              }`}
            >
              {t.tabRules}
            </button>
          </div>
        </section>

        {/* Board theme */}
        <section className="flex flex-col gap-2.5">
          <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
            {t.boardThemeDrawerLabel}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {BOARD_THEMES.map((item) => {
              const active = boardTheme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onBoardThemeChange(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${
                    active
                      ? 'bg-amber-50 dark:bg-[#d4a259]/15 border-[#b88232] dark:border-[#d4a259] text-stone-900 dark:text-slate-100'
                      : 'bg-stone-50 dark:bg-[#1a212b] border-stone-200 dark:border-slate-700/80 text-stone-700 dark:text-slate-300 hover:border-stone-300 dark:hover:border-slate-600'
                  }`}
                >
                  <span className="w-6 h-6 rounded-[4px] overflow-hidden grid grid-cols-2 grid-rows-2 border border-black/15 shrink-0">
                    <span style={{ backgroundColor: item.light }} />
                    <span style={{ backgroundColor: item.dark }} />
                    <span style={{ backgroundColor: item.dark }} />
                    <span style={{ backgroundColor: item.light }} />
                  </span>
                  <span className="truncate">{item.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Language */}
        <section className="flex flex-col gap-2.5">
          <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
            {t.langLabel}
          </span>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-stone-100 dark:bg-[#1d2430]">
            <button
              type="button"
              onClick={() => onLanguageChange('id')}
              className={`py-2 px-3 rounded-md text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${
                lang === 'id'
                  ? 'bg-white dark:bg-[#2a3444] text-stone-900 dark:text-slate-50 shadow-sm'
                  : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
              }`}
            >
              Indonesia (ID)
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`py-2 px-3 rounded-md text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-white dark:bg-[#2a3444] text-stone-900 dark:text-slate-50 shadow-sm'
                  : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
              }`}
            >
              English (EN)
            </button>
          </div>
        </section>

        {/* Appearance */}
        <section className="flex flex-col gap-2.5">
          <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
            {t.themeLabel}
          </span>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-stone-100 dark:bg-[#1d2430]">
            <button
              type="button"
              onClick={() => onThemeChange(true)}
              className={`py-2 px-3 rounded-md text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${
                darkMode
                  ? 'bg-white dark:bg-[#2a3444] text-stone-900 dark:text-slate-50 shadow-sm'
                  : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
              }`}
            >
              {t.themeDark}
            </button>
            <button
              type="button"
              onClick={() => onThemeChange(false)}
              className={`py-2 px-3 rounded-md text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${
                !darkMode
                  ? 'bg-white dark:bg-[#2a3444] text-stone-900 dark:text-slate-50 shadow-sm'
                  : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
              }`}
            >
              {t.themeLight}
            </button>
          </div>
        </section>

        {/* Sound Effects */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
              {t.soundLabel}
            </span>
            <button
              type="button"
              onClick={onToggleSilent}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                silentMode
                  ? 'bg-stone-200 dark:bg-slate-800 text-stone-600 dark:text-slate-400'
                  : 'bg-amber-100 dark:bg-[#d4a259]/20 text-[#8a5d1c] dark:text-[#e6bc75]'
              }`}
            >
              {silentMode ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{silentMode ? t.soundOff : t.soundOn}</span>
            </button>
          </div>

          <label className="flex flex-col gap-1.5 text-sm text-stone-700 dark:text-slate-300">
            <span className="text-xs font-medium text-stone-500 dark:text-slate-400">
              {t.toneLabel}
            </span>
            <select
              value={tone}
              onChange={(e) => onToneChange(e.target.value as ToneType)}
              className="w-full px-3 py-2 rounded-lg bg-stone-50 dark:bg-[#1d2430] border border-stone-200 dark:border-slate-700 text-stone-900 dark:text-slate-100 text-sm cursor-pointer"
            >
              <option value="siren">{t.toneSiren}</option>
              <option value="chime">{t.toneChime}</option>
              <option value="pulse">{t.tonePulse}</option>
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm text-stone-700 dark:text-slate-300">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-stone-500 dark:text-slate-400">
                {t.volumeLabel}
              </span>
              <span className="font-mono font-semibold tabular-nums text-stone-800 dark:text-slate-200">
                {silentMode ? t.soundOff : `${volume}%`}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="volume-slider"
            />
          </label>

          <button
            type="button"
            onClick={onTestTone}
            className="w-full py-2 px-3 rounded-lg border border-stone-300 dark:border-slate-700 bg-stone-50 hover:bg-stone-100 dark:bg-[#1d2430] dark:hover:bg-[#262f3e] text-sm font-medium text-stone-800 dark:text-slate-200 cursor-pointer transition-colors"
          >
            {t.testToneBtn}
          </button>
        </section>

        {/* Session Info */}
        <section className="flex flex-col gap-1 pt-4 border-t border-stone-200 dark:border-slate-800">
          <span className="text-xs font-semibold text-stone-500 dark:text-slate-400">
            {t.sessionLabel}
          </span>
          <div className="text-sm text-stone-700 dark:text-slate-300">
            {t.appName} ({botLevel === 'pro' ? t.chessPro : t.chessMedium}) · {t.chessBestLabel}:{' '}
            <span className="font-mono font-semibold tabular-nums">{wins}</span>
          </div>
          <div className="text-xs text-stone-500 dark:text-slate-400">{t.offlineMode}</div>
        </section>

        <div className="mt-auto pt-4 border-t border-stone-200 dark:border-slate-800 flex items-center justify-between text-xs text-stone-500 dark:text-slate-400">
          <span>{t.devRole}</span>
          <span>{t.copyright}</span>
        </div>
      </aside>
    </div>
  );
}
