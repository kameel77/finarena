'use client';

import React, { useState } from 'react';
import { Calendar, CheckCircle2, Lock, Mic, ShieldCheck, Sparkles, Users } from 'lucide-react';

export function SpeakeysOrgMockup() {
  const [tab, setTab] = useState<'dictate' | 'masking' | 'calendar'>('dictate');

  return (
    <div className="rounded-xl border border-white/15 bg-[#12161B] text-slate-100 shadow-2xl overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0C0F13] border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="ml-2 font-mono text-[11px] text-slate-300">
            Speakeys · macOS Menu Bar · Cloud (Mistral EU)
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'dictate', label: 'Prawy ⌘ · Dyktowanie' },
            { id: 'masking', label: 'Lewy ⌥ · Edycja + maskowanie' },
            { id: 'calendar', label: 'Akcje dnia' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                tab === t.id
                  ? 'bg-[#C24A26] text-white'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {tab === 'dictate' && (
          <div className="grid md:grid-cols-2 gap-4 items-stretch">
            <div className="rounded-lg border border-white/10 bg-[#181D24] p-4 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <Mic className="w-3.5 h-3.5" /> Mówisz (Prawy ⌘)
                </span>
                <span>dictionary.txt aktywny</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                „Dzień dobry panie Tomaszu po dzisiejszej rozmowie przesyłam podsumowanie warunków
                dla spółki East Gate i potwierdzam start pilota w poniedziałek o dziesiątej.”
              </p>
              <div className="pt-2 border-t border-white/10 flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-300">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
                  Speakeys Cloud · Mistral EU
                </span>
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
                  Wbudowany mikrofon
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-[#C24A26]/40 bg-[#1B1716] p-4 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#E05C31]">
                <span>Wklejone w miejscu kursora (Mail / CRM)</span>
                <span>0,4 s</span>
              </div>
              <p className="text-sm text-white leading-relaxed">
                Dzień dobry, Panie Tomaszu. Po dzisiejszej rozmowie przesyłam podsumowanie warunków
                dla spółki East Gate i potwierdzam start pilota w poniedziałek o 10:00.
              </p>
              <div className="text-[11px] text-slate-300 flex items-center gap-1.5 pt-2 border-t border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Bez przełączania okien, schowek systemowy przywrócony.</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'masking' && (
          <div className="space-y-4">
            <div className="grid md:grid-cols-3 gap-3">
              <div className="rounded-lg border border-white/10 bg-[#181D24] p-4 space-y-2">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                  1. Zaznaczone w Mailu
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Kontakt: jan.kowalski@firma.pl, tel. +48 501 222 333, NIP 5261002030. Proszę o
                  skrócenie umowy do piątku.
                </p>
              </div>

              <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-2">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                  <Lock className="w-3 h-3" /> 2. Wysłane do Mistral EU
                </div>
                <p className="text-xs text-emerald-100 leading-relaxed font-mono">
                  Kontakt: [EMAIL_1], tel. [PHONE_1], NIP [NIP_1]. Polecenie: „zrób uprzejmego
                  maila po angielsku”.
                </p>
              </div>

              <div className="rounded-lg border border-[#C24A26]/40 bg-[#1B1716] p-4 space-y-2">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#E05C31]">
                  3. Przywrócone lokalnie
                </div>
                <p className="text-xs text-white leading-relaxed">
                  Could you please shorten the agreement by Friday? Contact: jan.kowalski@firma.pl,
                  +48 501 222 333 (NIP: 5261002030).
                </p>
              </div>
            </div>
            <div className="text-[11px] text-slate-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                Zaznaczony tekst jest maskowany lokalnie przed wysłaniem do edycji AI (nie dotyczy
                nagrania ani imion i nazwisk).
              </span>
            </div>
          </div>
        )}

        {tab === 'calendar' && (
          <div className="grid md:grid-cols-2 gap-4 items-stretch">
            <div className="rounded-lg border border-white/10 bg-[#181D24] p-4 space-y-3">
              <div className="font-mono text-[11px] text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E05C31]" /> Polecenie głosowe (Lewy ⌥)
              </div>
              <div className="space-y-2 text-xs text-slate-200">
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  „Przesuń spotkanie z Nordbudem na czwartek na 14:00 i dopisz notatkę o umowie.”
                </div>
                <div className="p-2.5 rounded bg-white/5 border border-white/10">
                  „Co mam dziś?” → plan dnia składany lokalnie (bez wysyłania tytułów do AI).
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-white/15 bg-[#161D26] p-4 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-indigo-300">
                <span>Karta potwierdzenia (⌥↵ zapisuje)</span>
                <span>Pamięć dnia: 10 min</span>
              </div>
              <div className="rounded border border-white/10 bg-[#0F141A] p-3 space-y-1.5 text-xs">
                <div className="font-semibold text-white">Spotkanie: Nordbud</div>
                <div className="text-slate-400 line-through">Było: środa, 11:00–12:00</div>
                <div className="text-emerald-300 font-medium">Będzie: czwartek, 14:00–15:00</div>
                <div className="text-slate-300 pt-1">Notatka: omówienie aneksu do umowy</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function TalentPilotOrgMockup() {
  const [tab, setTab] = useState<'matrix' | 'gaps' | 'pairs'>('matrix');

  return (
    <div className="rounded-xl border border-white/15 bg-[#12161B] text-slate-100 shadow-2xl overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0C0F13] border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="ml-2 font-mono text-[11px] text-slate-300">
            TalentPilot · Zespół Operacyjny (dane przykładowe)
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'matrix', label: 'Matryca 34 talentów' },
            { id: 'gaps', label: 'Luki i zależności' },
            { id: 'pairs', label: 'Pary komplementarne' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                tab === t.id
                  ? 'bg-[#C24A26] text-white'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        {tab === 'matrix' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {[
                { domain: 'Wykonywanie', pct: '38%', note: 'Odpowiedzialność · Dyscyplina', color: 'border-violet-400/40 bg-violet-500/10' },
                { domain: 'Wpływanie', pct: '12%', note: 'Luka w zespole (2 osoby)', color: 'border-amber-400/50 bg-amber-500/10' },
                { domain: 'Budowanie relacji', pct: '27%', note: 'Empatia · Relacyjność', color: 'border-sky-400/40 bg-sky-500/10' },
                { domain: 'Myślenie strategiczne', pct: '23%', note: 'Analityk · Strateg', color: 'border-emerald-400/40 bg-emerald-500/10' },
              ].map((d) => (
                <div key={d.domain} className={`rounded-lg border p-3 ${d.color}`}>
                  <div className="text-[11px] font-mono text-slate-300">{d.domain}</div>
                  <div className="text-xl font-semibold text-white mt-1">{d.pct}</div>
                  <div className="text-[11px] text-slate-300 mt-1">{d.note}</div>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto rounded-lg border border-white/10 bg-[#181D24]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-white/10 text-slate-400 font-mono text-[10.5px]">
                  <tr>
                    <th className="py-2.5 px-3">Osoba / Rola</th>
                    <th className="py-2.5 px-3">Top 1–3</th>
                    <th className="py-2.5 px-3">Widok</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-200">
                  <tr>
                    <td className="py-2.5 px-3 font-medium">Anna K. · PM</td>
                    <td className="py-2.5 px-3">Odpowiedzialność, Organizator, Relacyjność</td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-emerald-300">Top 34</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium">Marek W. · Tech Lead</td>
                    <td className="py-2.5 px-3">Analityk, Naprawianie, Strateg</td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-emerald-300">Top 34</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-medium">Karolina N. · Sprzedaż</td>
                    <td className="py-2.5 px-3">Aktywator, Komunikatywność, Zbieranie</td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-amber-300">Kluczowa we Wpływaniu</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'gaps' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-amber-400/40 bg-amber-950/20 p-4 space-y-2">
              <div className="font-mono text-[11px] text-amber-300 uppercase tracking-wider">
                Pojedynczy punkt zależności
              </div>
              <div className="text-sm font-semibold text-white">
                Domena Wpływania (Aktywator / Dowodzenie)
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                Tylko 1 osoba w 8-osobowym zespole ma talenty z domeny Wpływania w Top 10. Przy jej
                nieobecności inicjatywy wymagające przełamania impasu zwalniają.
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#181D24] p-4 space-y-2">
              <div className="font-mono text-[11px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Lock className="w-3 h-3" /> Widoczność ryzyk
              </div>
              <div className="text-sm font-semibold text-white">
                Tylko dla Lidera, Coacha i Administratora
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                W linku prezentacyjnym udostępnianym zespołowi analiza luk i ryzyk pozostaje
                domyślnie wyłączona, z opcją ukrycia nazwisk.
              </p>
            </div>
          </div>
        )}

        {tab === 'pairs' && (
          <div className="rounded-lg border border-white/10 bg-[#181D24] p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-[#E05C31]">
                <Users className="w-3.5 h-3.5" /> Rekomendacja duetu projektowego
              </span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <Sparkles className="w-3 h-3" /> Asystent AI
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded bg-white/5 border border-white/10 p-3 space-y-1">
                <div className="font-semibold text-white">Karolina N. + Marek W.</div>
                <div className="text-slate-300">
                  Aktywator + Strateg/Analityk: szybkie otwieranie tematów połączone z weryfikacją
                  ryzyk i architektury wdrożenia.
                </div>
              </div>
              <div className="rounded bg-white/5 border border-white/10 p-3 space-y-1">
                <div className="font-semibold text-white">Anna K. + Piotr Z.</div>
                <div className="text-slate-300">
                  Organizator/Odpowiedzialność + Indywidualizacja: dowożenie harmonogramu przy
                  dopasowaniu zadań do mocnych stron zespołu.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
