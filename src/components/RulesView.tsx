import { I18N } from '../chess/i18n';
import type { Language } from '../chess/types';
import { ChessPiece } from './ChessPiece';

interface RulesViewProps {
  lang: Language;
  onBackToGame: () => void;
}

export function RulesView({ lang, onBackToGame }: RulesViewProps) {
  const t = I18N[lang];

  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col gap-6">
      <div className="rounded-xl bg-white dark:bg-[#161b22] border border-stone-200 dark:border-slate-800/90 shadow-sm p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#9c6a24] dark:text-[#d4a259]">
              {t.rulesKicker}
            </p>
            <h2
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-slate-50"
              style={{ textWrap: 'balance' }}
            >
              {t.rulesTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-stone-600 dark:text-slate-400 max-w-[62ch] leading-relaxed">
              {t.rulesIntro}
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToGame}
            className="self-start sm:self-auto px-4 py-2.5 rounded-lg bg-[#9c6a24] hover:bg-[#875a1c] dark:bg-[#d4a259] dark:hover:bg-[#e0b069] text-white dark:text-[#15120d] text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            {t.tabGame}
          </button>
        </div>

        {/* How to Play */}
        <section className="mt-6">
          <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100 mb-3">
            {t.howToPlayTitle}
          </h3>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.howToPlay.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-4 rounded-lg bg-stone-50 dark:bg-[#1c222d] border border-stone-200/70 dark:border-slate-800/80"
              >
                <span className="font-mono text-xs font-semibold tabular-nums w-6 h-6 rounded-md bg-white dark:bg-[#262f3e] border border-stone-200 dark:border-slate-700 text-[#9c6a24] dark:text-[#d4a259] flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* Piece Movement Showcase */}
        <section className="mt-8">
          <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100 mb-3">
            {t.coreRulesTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {t.pieceRules.map((item) => (
              <div
                key={item.type}
                className="flex flex-col gap-2.5 p-4 rounded-lg bg-stone-50 dark:bg-[#1c222d] border border-stone-200/70 dark:border-slate-800/80"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-white dark:bg-[#262f3e] border border-stone-200/90 dark:border-slate-700 flex items-center justify-center shrink-0">
                    <ChessPiece piece={`w${item.type}`} className="w-8 h-8" />
                  </div>
                  <h4 className="text-sm font-bold text-stone-900 dark:text-slate-100">
                    {item.name}
                  </h4>
                </div>
                <p className="text-xs sm:text-[13px] text-stone-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Check / Checkmate / Draw summary */}
        <section className="mt-8 pt-6 border-t border-stone-200 dark:border-slate-800">
          <h3 className="text-base font-semibold text-stone-900 dark:text-slate-100">
            {t.endRulesTitle}
          </h3>
          <p className="mt-2 text-sm text-stone-600 dark:text-slate-400 max-w-[70ch] leading-relaxed">
            {t.endRulesDesc}
          </p>
        </section>
      </div>
    </div>
  );
}
