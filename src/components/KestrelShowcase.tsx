'use client';

import { useState } from 'react';
import {
  ENDORSEMENTS,
  FAQ_ITEMS,
  FIRM_METRICS,
  OFFICE_DETAILS,
  PARTNERS,
  PRACTICE_AREAS,
  REPRESENTATIVE_MATTERS,
  type PracticeAreaId,
} from '@/data/kestrelData';
import {
  ConsultationModal,
  type ConsultationPrefill,
} from './ConsultationModal';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  ClockIcon,
  CloseIcon,
  KestrelMark,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  ScaleIcon,
} from './Icons';

const NAV_LINKS = [
  { href: '#practices', label: 'Practices' },
  { href: '#matters', label: 'Matters' },
  { href: '#partners', label: 'Partners' },
  { href: '#endorsements', label: 'Clients' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Chicago Office' },
];

type LedgerFilter = 'all' | PracticeAreaId;

function LaSalleArchitecturalMotif() {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-[2px] border border-[#DEDAD0] bg-[#0F161E] p-7 text-[#F4F1EA] sm:p-9">
      {/* Subtle architectural elevation grid */}
      <svg
        viewBox="0 0 420 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full opacity-90"
        aria-hidden="true"
      >
        {/* Horizon & base plinth */}
        <line x1="16" y1="226" x2="404" y2="226" stroke="#8E7142" strokeWidth="1" />
        <line x1="28" y1="216" x2="392" y2="216" stroke="#273444" strokeWidth="1" />

        {/* Architectural tower bays — evoking 190 S LaSalle */}
        <rect x="64" y="42" width="292" height="174" stroke="#273444" strokeWidth="1" />
        <path d="M52 42h316" stroke="#CEB382" strokeWidth="1.25" />
        <path d="M74 28h272" stroke="#273444" strokeWidth="1" />
        <path d="M110 16h200" stroke="#8E7142" strokeWidth="0.8" />

        {/* Vertical limestone pilasters */}
        <line x1="100" y1="42" x2="100" y2="216" stroke="#273444" strokeWidth="1" />
        <line x1="136" y1="42" x2="136" y2="216" stroke="#394B61" strokeWidth="1" />
        <line x1="172" y1="42" x2="172" y2="216" stroke="#273444" strokeWidth="1" />
        <line x1="210" y1="42" x2="210" y2="216" stroke="#CEB382" strokeWidth="0.9" strokeOpacity="0.6" />
        <line x1="248" y1="42" x2="248" y2="216" stroke="#273444" strokeWidth="1" />
        <line x1="284" y1="42" x2="284" y2="216" stroke="#394B61" strokeWidth="1" />
        <line x1="320" y1="42" x2="320" y2="216" stroke="#273444" strokeWidth="1" />

        {/* Subtle transom arches at colonnade */}
        <path d="M100 184a18 18 0 0 1 36 0" stroke="#CEB382" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M136 184a18 18 0 0 1 36 0" stroke="#CEB382" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M172 184a19 19 0 0 1 38 0" stroke="#CEB382" strokeWidth="1" strokeOpacity="0.9" />
        <path d="M210 184a19 19 0 0 1 38 0" stroke="#CEB382" strokeWidth="1" strokeOpacity="0.9" />
        <path d="M248 184a18 18 0 0 1 36 0" stroke="#CEB382" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M284 184a18 18 0 0 1 36 0" stroke="#CEB382" strokeWidth="1" strokeOpacity="0.7" />

        {/* Horizontal floor plates */}
        <line x1="64" y1="78" x2="356" y2="78" stroke="#273444" strokeWidth="0.75" />
        <line x1="64" y1="114" x2="356" y2="114" stroke="#273444" strokeWidth="0.75" />
        <line x1="64" y1="150" x2="356" y2="150" stroke="#273444" strokeWidth="0.75" />
        <line x1="64" y1="184" x2="356" y2="184" stroke="#273444" strokeWidth="0.75" />

        {/* Suite 2400 datum callout */}
        <circle cx="210" cy="78" r="3" fill="#6E2C36" stroke="#CEB382" strokeWidth="1" />
        <line x1="213" y1="78" x2="378" y2="78" stroke="#CEB382" strokeWidth="0.75" strokeDasharray="3 3" />
      </svg>

      <div className="mt-6 border-t border-[#273444] pt-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#CEB382]">Headquarters</p>
            <p className="mt-1 font-serif text-xl font-medium text-[#F4F1EA]">
              190 S LaSalle St, Suite 2400
            </p>
            <p className="mt-0.5 text-xs text-[#B7B3AA]">
              Chicago Loop Financial District &middot; Est. 2011
            </p>
          </div>
          <div className="text-right">
            <p className="tabular-nums text-xs text-[#B7B3AA]">41.8794&deg; N</p>
            <p className="tabular-nums text-xs text-[#B7B3AA]">87.6324&deg; W</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function KestrelShowcase() {
  const [activePracticeId, setActivePracticeId] =
    useState<PracticeAreaId>('corporate-ma');
  const [ledgerFilter, setLedgerFilter] = useState<LedgerFilter>('all');
  const [expandedPartnerId, setExpandedPartnerId] = useState<string | null>(
    'catherine-halvorsen',
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-01');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState<ConsultationPrefill>(null);

  const activePractice =
    PRACTICE_AREAS.find((area) => area.id === activePracticeId) ??
    PRACTICE_AREAS[0]!;

  const filteredMatters =
    ledgerFilter === 'all'
      ? REPRESENTATIVE_MATTERS
      : REPRESENTATIVE_MATTERS.filter((m) => m.practice === ledgerFilter);

  const openConsultation = (prefill: ConsultationPrefill = null) => {
    setModalPrefill(prefill);
    setModalOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#111820]">
      {/* Skip to content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-[2px] focus:bg-[#111820] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F9F8F5]"
      >
        Skip to main content
      </a>

      {/* Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[#DEDAD0] bg-[#F9F8F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-6 md:px-10 lg:px-12">
          <a
            href="#"
            className="flex items-center gap-3 text-[#111820] transition-opacity hover:opacity-85"
            aria-label="Kestrel Legal — Home"
          >
            <KestrelMark className="h-8 w-8 shrink-0" />
            <div className="leading-none">
              <span className="block font-serif text-[22px] font-semibold tracking-[0.01em] text-[#111820]">
                Kestrel Legal
              </span>
              <span className="mt-1 block text-[11px] font-medium tracking-[0.03em] text-[#636C77]">
                Chicago &middot; LLP
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-[#4A5460] transition-colors hover:text-[#111820]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openConsultation(null)}
              className="hidden min-h-[42px] items-center justify-center rounded-[2px] bg-[#111820] px-5 text-[13px] font-medium text-[#F9F8F5] transition-colors hover:bg-[#6E2C36] sm:inline-flex"
            >
              Schedule Consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#DEDAD0] text-[#111820] transition-colors hover:bg-[#F2EFE9] lg:hidden"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#DEDAD0] bg-[#F9F8F5] px-6 py-5 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-[#DEDAD0] py-3.5 text-sm font-medium text-[#111820] hover:text-[#6E2C36]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => openConsultation(null)}
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center rounded-[2px] bg-[#111820] px-5 text-sm font-medium text-[#F9F8F5] hover:bg-[#6E2C36]"
            >
              Schedule Consultation
            </button>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* Hero Band */}
        <section className="border-b border-[#DEDAD0] bg-[#F9F8F5] py-16 md:py-24 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="mb-5 flex items-center gap-3 text-sm font-medium text-[#6E2C36]">
                  <span className="inline-block h-[1px] w-8 bg-[#8E7142]" aria-hidden="true" />
                  Corporate, M&amp;A &amp; Commercial Litigation
                </p>

                <h1 className="font-serif text-[clamp(2.75rem,5.2vw,4.55rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#111820]">
                  Decisive counsel for complex transactions and contested boardrooms.
                </h1>

                <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.68] text-[#4A5460] md:text-[17px]">
                  Kestrel Legal advises private equity sponsors, industrial boards, and general
                  counsel from our headquarters at 190 S LaSalle Street. Every mandate is led
                  directly by senior partners from initial structuring through closing or verdict.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => openConsultation(null)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[2px] bg-[#6E2C36] px-7 text-sm font-medium text-[#F9F8F5] transition-colors hover:bg-[#562029]"
                  >
                    Schedule Consultation
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                  <a
                    href="#matters"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-[#C4BEB1] bg-transparent px-7 text-sm font-medium text-[#111820] transition-colors hover:border-[#111820] hover:bg-[#F2EFE9]"
                  >
                    View Representative Matters
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <LaSalleArchitecturalMotif />
              </div>
            </div>

            {/* Practice Metrics Ledger */}
            <div className="mt-16 grid grid-cols-1 border-t border-[#DEDAD0] sm:grid-cols-3 lg:mt-20">
              {FIRM_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`py-7 sm:py-8 ${
                    idx > 0
                      ? 'border-t border-[#DEDAD0] sm:border-t-0 sm:border-l sm:pl-8 lg:pl-10'
                      : 'sm:pr-8 lg:pr-10'
                  } ${idx === 1 ? 'sm:pr-8 lg:pr-10' : ''}`}
                >
                  <p className="tabular-nums font-serif text-[clamp(2.35rem,3.6vw,3.15rem)] font-medium leading-none text-[#111820]">
                    {metric.value}
                  </p>
                  <p className="mt-2.5 text-sm font-semibold text-[#111820]">
                    {metric.label}
                  </p>
                  <p className="mt-1 max-w-[28ch] text-xs leading-relaxed text-[#636C77]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Practice Areas Dossier */}
        <section
          id="practices"
          className="border-b border-[#DEDAD0] bg-[#F2EFE9] py-20 md:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12">
            <div className="flex flex-col justify-between gap-5 border-b border-[#C4BEB1] pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium text-[#6E2C36]">Practice Areas</p>
                <h2 className="mt-2 font-serif text-[clamp(2.05rem,3.5vw,3rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#111820]">
                  Six core disciplines, integrated under one roof.
                </h2>
              </div>
              <p className="max-w-[40ch] text-sm leading-relaxed text-[#4A5460]">
                Select a practice desk below to inspect its mandate, leadership, representative
                outcomes, and key capabilities.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Tablist column */}
              <div
                role="tablist"
                aria-label="Kestrel Legal practice areas"
                className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
              >
                {PRACTICE_AREAS.map((area) => {
                  const isActive = area.id === activePracticeId;
                  return (
                    <button
                      key={area.id}
                      id={`tab-${area.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${area.id}`}
                      onClick={() => setActivePracticeId(area.id)}
                      className={`group flex min-h-[48px] shrink-0 items-center justify-between gap-4 border-b px-4 py-3.5 text-left transition-colors lg:w-full lg:border-x-0 lg:border-t-0 lg:px-3 ${
                        isActive
                          ? 'rounded-[2px] border-[#6E2C36] bg-[#F9F8F5] text-[#111820] lg:rounded-none lg:border-b-2 lg:border-[#6E2C36] lg:bg-[#F9F8F5]/80'
                          : 'rounded-[2px] border-[#DEDAD0] bg-transparent text-[#4A5460] hover:bg-[#E8E3D9]/60 hover:text-[#111820] lg:rounded-none lg:border-[#C4BEB1]/70'
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`tabular-nums text-xs font-semibold ${
                            isActive ? 'text-[#6E2C36]' : 'text-[#636C77]'
                          }`}
                        >
                          {area.index}
                        </span>
                        <span className="whitespace-nowrap font-serif text-lg font-semibold sm:text-xl">
                          {area.name}
                        </span>
                      </span>
                      <ArrowRightIcon
                        className={`hidden h-4 w-4 shrink-0 transition-transform lg:block ${
                          isActive
                            ? 'translate-x-0 text-[#6E2C36]'
                            : 'text-[#636C77]/50 group-hover:translate-x-0.5'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Dossier Panel */}
              <div
                key={activePractice.id}
                id={`panel-${activePractice.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${activePractice.id}`}
                className="animate-panel-enter rounded-[2px] border border-[#DEDAD0] bg-[#F9F8F5] p-6 sm:p-8 lg:col-span-8 lg:p-10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DEDAD0] pb-5">
                  <div>
                    <p className="text-xs font-medium text-[#636C77]">
                      Desk {activePractice.index} &middot; Led by {activePractice.leadPartner}
                    </p>
                    <h3 className="mt-1 font-serif text-3xl font-semibold text-[#111820]">
                      {activePractice.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation({
                        practice: activePractice.id,
                        partnerName: activePractice.leadPartner,
                      })
                    }
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border border-[#6E2C36] px-4 text-xs font-semibold text-[#6E2C36] transition-colors hover:bg-[#6E2C36] hover:text-[#F9F8F5]"
                  >
                    Consult this Desk
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-6 text-[16px] leading-[1.68] text-[#111820]">
                  {activePractice.summary}
                </p>
                <p className="mt-3 text-sm leading-[1.68] text-[#4A5460]">
                  {activePractice.mandate}
                </p>

                {/* Metrics Strip */}
                <div className="mt-7 grid grid-cols-1 gap-5 border-y border-[#DEDAD0] py-5 sm:grid-cols-3">
                  {activePractice.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="tabular-nums font-serif text-2xl font-semibold text-[#111820]">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[#636C77]">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* Core Capabilities */}
                <div className="mt-7">
                  <h4 className="text-xs font-semibold text-[#111820]">
                    Core Advisory Capabilities
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activePractice.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[#4A5460]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8E7142]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Highlighted Mandate Note */}
                <div className="mt-7 rounded-[2px] border border-[#DEDAD0] bg-[#F2EFE9] px-5 py-4">
                  <p className="text-xs font-semibold text-[#6E2C36]">
                    Illustrative Mandate
                  </p>
                  <p className="mt-1 font-serif text-[17px] italic leading-relaxed text-[#111820]">
                    “{activePractice.representativeMatter}”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Representative Matters Ledger */}
        <section
          id="matters"
          className="border-b border-[#DEDAD0] bg-[#F9F8F5] py-20 md:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium text-[#6E2C36]">
                  Representative Matters Ledger
                </p>
                <h2 className="mt-2 font-serif text-[clamp(2.05rem,3.5vw,3rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#111820]">
                  Selected transactions &amp; dispute outcomes.
                </h2>
              </div>
              <p className="tabular-nums text-xs text-[#636C77]">
                Showing {filteredMatters.length} of {REPRESENTATIVE_MATTERS.length} published
                matters
              </p>
            </div>

            {/* Filter Bar */}
            <div
              className="mt-8 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter matters by practice area"
            >
              <button
                type="button"
                onClick={() => setLedgerFilter('all')}
                className={`min-h-[38px] rounded-[2px] border px-3.5 text-xs font-medium transition-colors ${
                  ledgerFilter === 'all'
                    ? 'border-[#111820] bg-[#111820] text-[#F9F8F5]'
                    : 'border-[#DEDAD0] bg-transparent text-[#4A5460] hover:border-[#111820] hover:text-[#111820]'
                }`}
              >
                All Practices
              </button>
              {PRACTICE_AREAS.map((area) => {
                const isSelected = ledgerFilter === area.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setLedgerFilter(area.id)}
                    className={`min-h-[38px] rounded-[2px] border px-3.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[#111820] bg-[#111820] text-[#F9F8F5]'
                        : 'border-[#DEDAD0] bg-transparent text-[#4A5460] hover:border-[#111820] hover:text-[#111820]'
                    }`}
                  >
                    {area.shortName}
                  </button>
                );
              })}
            </div>

            {/* Desktop Tabular Ledger */}
            <div className="mt-8 hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-y border-[#111820] text-xs font-semibold text-[#111820]">
                    <th className="py-3.5 pr-4">Year</th>
                    <th className="py-3.5 pr-6">Matter / Client</th>
                    <th className="py-3.5 pr-4">Sector</th>
                    <th className="py-3.5 pr-4">Forum</th>
                    <th className="py-3.5 pr-6 text-right">Value</th>
                    <th className="py-3.5">Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DEDAD0]">
                  {filteredMatters.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-[#F2EFE9]/75"
                    >
                      <td className="tabular-nums whitespace-nowrap py-4 pr-4 text-sm text-[#636C77]">
                        {item.year}
                      </td>
                      <td className="py-4 pr-6">
                        <p className="font-serif text-[18px] font-medium leading-snug text-[#111820]">
                          {item.matter}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6E2C36]">{item.practiceLabel}</p>
                      </td>
                      <td className="whitespace-nowrap py-4 pr-4 text-sm text-[#4A5460]">
                        {item.sector}
                      </td>
                      <td className="whitespace-nowrap py-4 pr-4 text-sm text-[#636C77]">
                        {item.forum}
                      </td>
                      <td className="tabular-nums whitespace-nowrap py-4 pr-6 text-right font-serif text-[18px] font-semibold text-[#111820]">
                        {item.value}
                      </td>
                      <td className="whitespace-nowrap py-4 text-sm font-medium text-[#21543D]">
                        {item.outcome}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Ledger */}
            <div className="mt-6 divide-y divide-[#DEDAD0] border-y border-[#111820] md:hidden">
              {filteredMatters.map((item) => (
                <div key={item.id} className="py-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#636C77]">
                    <span className="tabular-nums">{item.year} &middot; {item.forum}</span>
                    <span className="font-medium text-[#6E2C36]">{item.practiceLabel}</span>
                  </div>
                  <p className="mt-1.5 font-serif text-xl font-medium leading-snug text-[#111820]">
                    {item.matter}
                  </p>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="text-xs font-medium text-[#21543D]">{item.outcome}</span>
                    <span className="tabular-nums font-serif text-lg font-semibold text-[#111820]">
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-[#636C77]">
              Representative matters reflect illustrative demo records for template preview. Prior
              results do not guarantee a similar outcome.
            </p>
          </div>
        </section>

        {/* Partners & Leadership Directory */}
        <section
          id="partners"
          className="border-b border-[#DEDAD0] bg-[#F9F8F5] py-20 md:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12">
            <div className="flex flex-col justify-between gap-5 border-b border-[#DEDAD0] pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium text-[#6E2C36]">Partners &amp; Leadership</p>
                <h2 className="mt-2 font-serif text-[clamp(2.05rem,3.5vw,3rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#111820]">
                  Senior counsel who stay on the file.
                </h2>
              </div>
              <p className="max-w-[40ch] text-sm leading-relaxed text-[#4A5460]">
                Expand any partner profile for credentials, bar admissions, and direct consultation
                scheduling.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PARTNERS.map((partner) => {
                const isExpanded = expandedPartnerId === partner.id;
                return (
                  <article
                    key={partner.id}
                    className={`flex flex-col justify-between rounded-[2px] border p-6 transition-colors ${
                      isExpanded
                        ? 'border-[#111820] bg-[#F2EFE9]'
                        : 'border-[#DEDAD0] bg-[#F9F8F5] hover:border-[#C4BEB1]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[2px] bg-[#0F161E] font-serif text-lg font-medium tracking-wider text-[#CEB382]">
                          {partner.initials}
                        </div>
                        <div>
                          <h3 className="font-serif text-[22px] font-semibold leading-tight text-[#111820]">
                            {partner.name}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#6E2C36]">
                            {partner.title}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#4A5460]">
                        {partner.summary}
                      </p>

                      {isExpanded && (
                        <div
                          id={`partner-bio-${partner.id}`}
                          className="animate-panel-enter mt-5 space-y-3 border-t border-[#C4BEB1] pt-4 text-sm leading-relaxed text-[#4A5460]"
                        >
                          {partner.expandedBio.map((paragraph) => (
                            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                          ))}
                          <div className="pt-2 text-xs text-[#111820]">
                            <p>
                              <strong className="font-semibold">Admissions:</strong>{' '}
                              {partner.barAdmissions}
                            </p>
                            <p className="mt-1">
                              <strong className="font-semibold">Education:</strong>{' '}
                              {partner.education}
                            </p>
                            <p className="tabular-nums mt-1">
                              <strong className="font-semibold">Direct:</strong> {partner.phone}
                            </p>
                          </div>
                          <ul className="space-y-1 pt-2 text-xs text-[#636C77]">
                            {partner.selectedHonors.map((honor) => (
                              <li key={honor} className="flex items-start gap-2">
                                <span
                                  className="mt-1.5 h-1 w-1 shrink-0 bg-[#8E7142]"
                                  aria-hidden="true"
                                />
                                <span>{honor}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#DEDAD0] pt-4">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`partner-bio-${partner.id}`}
                        onClick={() =>
                          setExpandedPartnerId(isExpanded ? null : partner.id)
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#111820] hover:text-[#6E2C36]"
                      >
                        {isExpanded ? 'Hide Profile' : 'Read Full Bio'}
                        <ChevronDownIcon
                          className={`h-3.5 w-3.5 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          openConsultation({
                            practice: partner.practice,
                            partnerName: partner.name,
                          })
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#6E2C36] hover:underline"
                      >
                        Consult Partner
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Client & General Counsel Endorsements */}
        <section
          id="endorsements"
          className="border-b border-[#DEDAD0] bg-[#F2EFE9] py-20 md:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#6E2C36]">Client Endorsements</p>
              <h2 className="mt-2 font-serif text-[clamp(2.05rem,3.5vw,3rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#111820]">
                Perspective from general counsel &amp; boards.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {ENDORSEMENTS.map((item) => (
                <figure
                  key={item.id}
                  className="flex flex-col justify-between border-t border-[#111820] pt-6"
                >
                  <blockquote className="font-serif text-[21px] font-normal leading-[1.52] text-[#111820]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-[#DEDAD0] pt-4">
                    <p className="text-sm font-semibold text-[#111820]">{item.author}</p>
                    <p className="mt-0.5 text-xs text-[#4A5460]">
                      {item.role}, {item.company}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#6E2C36]">{item.matterType}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section id="faq" className="bg-[#F9F8F5] py-20 md:py-24 lg:py-28">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="text-sm font-medium text-[#6E2C36]">Engagement FAQ</p>
                <h2 className="mt-2 font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111820]">
                  How we engage &amp; staff matters.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#4A5460]">
                  Direct answers on conflict screening, alternative fee arrangements, multi-state
                  coverage, and outside general counsel retainers.
                </p>
                <button
                  type="button"
                  onClick={() => openConsultation(null)}
                  className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#111820] px-5 text-sm font-medium text-[#111820] transition-colors hover:bg-[#111820] hover:text-[#F9F8F5]"
                >
                  Speak with Intake Desk
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="divide-y divide-[#C4BEB1] border-y border-[#C4BEB1] lg:col-span-8">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="flex min-h-[60px] w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#6E2C36]"
                      >
                        <span className="font-serif text-xl font-medium leading-snug text-[#111820]">
                          {item.question}
                        </span>
                        <ChevronDownIcon
                          className={`h-5 w-5 shrink-0 text-[#6E2C36] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div
                          id={`faq-panel-${item.id}`}
                          className="animate-panel-enter pb-6 pr-8 text-[15px] leading-[1.68] text-[#4A5460]"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Dark Closing Advisory Band & Office Details */}
        <section id="contact" className="bg-[#0F161E] text-[#F4F1EA]">
          <div className="mx-auto max-w-[1240px] px-6 py-20 md:px-10 md:py-24 lg:px-12">
            <div className="grid grid-cols-1 gap-12 border-b border-[#273444] pb-16 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-2.5 text-sm font-medium text-[#CEB382]">
                  <ScaleIcon className="h-4 w-4" />
                  Confidential Consultation
                </p>
                <h2 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#F4F1EA]">
                  Ready to evaluate your next mandate?
                </h2>
                <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.68] text-[#B7B3AA]">
                  Our Chicago intake desk conducts conflict checks within one business day and
                  connects prospective clients directly with a practice partner.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openConsultation(null)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[2px] bg-[#6E2C36] px-7 text-sm font-medium text-[#F9F8F5] transition-colors hover:bg-[#823540]"
                  >
                    Schedule Consultation
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                  <a
                    href={`tel:${OFFICE_DETAILS.phone.replace(/[^0-9]/g, '')}`}
                    className="tabular-nums inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-[#273444] px-6 text-sm font-medium text-[#F4F1EA] transition-colors hover:border-[#CEB382] hover:text-[#CEB382]"
                  >
                    {OFFICE_DETAILS.phone}
                  </a>
                </div>
              </div>

              <div className="rounded-[2px] border border-[#273444] bg-[#16202B] p-7 lg:col-span-5">
                <h3 className="font-serif text-2xl font-medium text-[#F4F1EA]">
                  Chicago Headquarters
                </h3>
                <div className="mt-5 space-y-4 text-sm text-[#B7B3AA]">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#CEB382]" />
                    <div>
                      <p className="text-[#F4F1EA]">{OFFICE_DETAILS.street}</p>
                      <p>{OFFICE_DETAILS.cityStateZip}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#CEB382]" />
                    <div className="tabular-nums">
                      <p className="text-[#F4F1EA]">Tel: {OFFICE_DETAILS.phone}</p>
                      <p>Fax: {OFFICE_DETAILS.fax}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#CEB382]" />
                    <div className="w-full space-y-1.5">
                      {OFFICE_DETAILS.hours.map((row) => (
                        <div
                          key={row.days}
                          className="flex items-baseline justify-between gap-4 border-b border-[#273444]/70 pb-1 last:border-b-0"
                        >
                          <span className="text-[#F4F1EA]">{row.days}</span>
                          <span className="tabular-nums text-xs text-[#B7B3AA]">{row.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Columns */}
            <footer className="pt-12 pb-16 sm:pb-12">
              <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="flex items-center gap-3">
                    <KestrelMark className="h-8 w-8 text-[#F4F1EA]" />
                    <span className="font-serif text-2xl font-medium text-[#F4F1EA]">
                      Kestrel Legal
                    </span>
                  </div>
                  <p className="mt-4 max-w-[40ch] text-xs leading-relaxed text-[#B7B3AA]">
                    Attorney Advertising. Kestrel Legal LLP is a fictional demonstration firm
                    headquartered at 190 S LaSalle St, Suite 2400, Chicago, IL. Content is provided
                    for illustrative template purposes and does not constitute legal advice.
                  </p>
                </div>

                <div className="md:col-span-3">
                  <h4 className="text-xs font-semibold text-[#CEB382]">Practices</h4>
                  <ul className="mt-3 space-y-2 text-xs text-[#B7B3AA]">
                    {PRACTICE_AREAS.map((area) => (
                      <li key={area.id}>
                        <a
                          href="#practices"
                          onClick={() => setActivePracticeId(area.id)}
                          className="transition-colors hover:text-[#F4F1EA]"
                        >
                          {area.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-2">
                  <h4 className="text-xs font-semibold text-[#CEB382]">Firm</h4>
                  <ul className="mt-3 space-y-2 text-xs text-[#B7B3AA]">
                    {NAV_LINKS.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className="transition-colors hover:text-[#F4F1EA]"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-2">
                  <h4 className="text-xs font-semibold text-[#CEB382]">Client Desk</h4>
                  <p className="mt-3 text-xs text-[#B7B3AA]">{OFFICE_DETAILS.email}</p>
                  <button
                    type="button"
                    onClick={() => openConsultation(null)}
                    className="mt-3 text-xs font-medium text-[#F4F1EA] underline underline-offset-4 hover:text-[#CEB382]"
                  >
                    Open Intake Form
                  </button>
                </div>
              </div>

              <div className="mt-12 flex flex-col gap-3 border-t border-[#273444] pt-6 text-xs text-[#B7B3AA] sm:flex-row sm:items-center sm:justify-between">
                <p>&copy; 2026 Kestrel Legal LLP. All rights reserved.</p>
                <p className="text-[#CEB382]">
                  Concept &amp; Build by Creative Realm Designs &middot; Customizable Template
                </p>
              </div>
            </footer>
          </div>
        </section>
      </main>

      {/* Fixed Bottom-Right Agency Signature Pill */}
      <div
        className="fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full border border-[#273444] bg-[#0F161E]/95 px-4 py-2 text-[11px] font-medium tracking-[0.02em] text-[#F4F1EA] shadow-[0_8px_24px_-6px_rgba(15,22,30,0.45)] backdrop-blur-sm"
        aria-label="Template demonstration notice"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#CEB382]" aria-hidden="true" />
        <span>Customizable Demo &middot; Creative Realm Designs</span>
      </div>

      {/* Accessible Consultation Request Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        prefill={modalPrefill}
      />
    </div>
  );
}
