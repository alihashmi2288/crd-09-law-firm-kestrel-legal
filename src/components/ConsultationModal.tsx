'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  OFFICE_DETAILS,
  PARTNERS,
  PRACTICE_AREAS,
  type PracticeAreaId,
} from '@/data/kestrelData';
import { CheckIcon, CloseIcon, KestrelMark } from './Icons';

export type ConsultationPrefill = {
  practice?: PracticeAreaId;
  partnerName?: string;
} | null;

type ConsultationModalProps = {
  isOpen: boolean;
  onClose: () => void;
  prefill: ConsultationPrefill;
};

type FormErrors = {
  fullName?: string;
  email?: string;
  summary?: string;
};

function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `KL-${randomDigits}`;
}

export function ConsultationModal({
  isOpen,
  onClose,
  prefill,
}: ConsultationModalProps) {
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [practice, setPractice] = useState<PracticeAreaId>('corporate-ma');
  const [partnerName, setPartnerName] = useState('');
  const [urgency, setUrgency] = useState('Standard (1–2 Business Days)');
  const [summary, setSummary] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setConfirmationCode(null);
      setErrors({});
      if (prefill?.practice) {
        setPractice(prefill.practice);
      }
      setPartnerName(prefill?.partnerName ?? '');
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please provide a valid business email address.';
    }
    if (summary.trim().length < 15) {
      nextErrors.summary =
        'Please share a brief, non-confidential overview (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setConfirmationCode(generateReferenceCode());
  };

  const handleResetAndClose = () => {
    setFullName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setSummary('');
    setPartnerName('');
    setUrgency('Standard (1–2 Business Days)');
    setErrors({});
    setConfirmationCode(null);
    onClose();
  };

  const selectedPractice = PRACTICE_AREAS.find((p) => p.id === practice);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F161E]/70 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="animate-panel-enter relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2px] border border-[#DEDAD0] bg-[#F9F8F5] shadow-[0_24px_64px_-12px_rgba(15,22,30,0.45)]"
      >
        {/* Top Oxblood Accent Rule */}
        <div className="h-[3px] w-full bg-[#6E2C36]" />

        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#DEDAD0] px-6 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <KestrelMark className="h-8 w-8 text-[#111820]" />
            <div>
              <h2
                id="consultation-modal-title"
                className="font-serif text-2xl font-semibold leading-tight text-[#111820]"
              >
                Schedule a Consultation
              </h2>
              <p className="mt-0.5 text-xs text-[#636C77]">
                {OFFICE_DETAILS.street}, Chicago &middot; Conflict-check intake
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close consultation request dialog"
            className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-transparent text-[#4A5460] transition-colors hover:border-[#DEDAD0] hover:bg-[#F2EFE9] hover:text-[#111820]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 sm:px-8 sm:py-7">
          {confirmationCode ? (
            <div className="py-4" aria-live="polite">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[2px] border border-[#21543D]/30 bg-[#21543D]/10 text-[#21543D]">
                <CheckIcon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-[#111820]">
                Inquiry Recorded
              </h3>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#4A5460]">
                Thank you, <span className="font-semibold text-[#111820]">{fullName}</span>. Your
                consultation request has been logged locally for demonstration. In production, our
                Chicago intake desk responds within one business day after conflict screening.
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#DEDAD0] py-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-[#636C77]">Reference Code</dt>
                  <dd className="tabular-nums mt-1 font-serif text-2xl font-semibold tracking-wide text-[#6E2C36]">
                    {confirmationCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#636C77]">Practice Area</dt>
                  <dd className="mt-1 text-sm font-medium text-[#111820]">
                    {selectedPractice?.name ?? 'General Advisory'}
                  </dd>
                </div>
                {partnerName && (
                  <div>
                    <dt className="text-xs font-medium text-[#636C77]">Requested Partner</dt>
                    <dd className="mt-1 text-sm font-medium text-[#111820]">{partnerName}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs font-medium text-[#636C77]">Response Priority</dt>
                  <dd className="mt-1 text-sm font-medium text-[#111820]">{urgency}</dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-[#636C77]">
                Client-side demo confirmation only — no information was transmitted to an external
                server. Submitting this form does not create an attorney-client relationship.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-[#111820] px-6 text-sm font-medium text-[#F9F8F5] transition-colors hover:bg-[#6E2C36]"
                >
                  Return to Kestrel Legal
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="rounded-[2px] border border-[#DEDAD0] bg-[#F2EFE9] px-4 py-3 text-xs leading-relaxed text-[#4A5460]">
                <strong className="font-semibold text-[#111820]">Notice:</strong> Submitting this
                inquiry does not establish an attorney-client relationship. Please omit privileged,
                confidential, or time-sensitive evidentiary details prior to conflict clearance.
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="kl-fullname"
                    className="mb-1.5 block text-xs font-semibold text-[#111820]"
                  >
                    Full name <span className="text-[#6E2C36]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="kl-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jordan Vance"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'kl-fullname-error' : undefined}
                    className="min-h-[44px] w-full rounded-[2px] border border-[#C4BEB1] bg-[#F9F8F5] px-3.5 text-sm text-[#111820] placeholder:text-[#636C77]/65 transition-colors focus:border-[#6E2C36] focus:outline-none focus:ring-1 focus:ring-[#6E2C36]"
                  />
                  {errors.fullName && (
                    <p id="kl-fullname-error" className="mt-1 text-xs font-medium text-[#8E2424]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="kl-org"
                    className="mb-1.5 block text-xs font-semibold text-[#111820]"
                  >
                    Company or organization
                  </label>
                  <input
                    id="kl-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Northgate Holdings LLC"
                    className="min-h-[44px] w-full rounded-[2px] border border-[#C4BEB1] bg-[#F9F8F5] px-3.5 text-sm text-[#111820] placeholder:text-[#636C77]/65 transition-colors focus:border-[#6E2C36] focus:outline-none focus:ring-1 focus:ring-[#6E2C36]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="kl-email"
                    className="mb-1.5 block text-xs font-semibold text-[#111820]"
                  >
                    Business email <span className="text-[#6E2C36]">*</span>
                  </label>
                  <input
                    id="kl-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="j.vance@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'kl-email-error' : undefined}
                    className="min-h-[44px] w-full rounded-[2px] border border-[#C4BEB1] bg-[#F9F8F5] px-3.5 text-sm text-[#111820] placeholder:text-[#636C77]/65 transition-colors focus:border-[#6E2C36] focus:outline-none focus:ring-1 focus:ring-[#6E2C36]"
                  />
                  {errors.email && (
                    <p id="kl-email-error" className="mt-1 text-xs font-medium text-[#8E2424]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="kl-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#111820]"
                  >
                    Direct telephone
                  </label>
                  <input
                    id="kl-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(312) 555-0120"
                    className="tabular-nums min-h-[44px] w-full rounded-[2px] border border-[#C4BEB1] bg-[#F9F8F5] px-3.5 text-sm text-[#111820] placeholder:text-[#636C77]/65 transition-colors focus:border-[#6E2C36] focus:outline-none focus:ring-1 focus:ring-[#6E2C36]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="kl-practice"
                    className="mb-1.5 block text-xs font-semibold text-[#111820]"
                  >
                    Primary practice area
                  </label>
                  <select
                    id="kl-practice"
                    value={practice}
                    onChange={(e) => setPractice(e.target.value as PracticeAreaId)}
                    className="min-h-[44px] w-full rounded-[2px] border border-[#C4BEB1] bg-[#F9F8F5] px-3.5 text-sm text-[#111820] transition-colors focus:border-[#6E2C36] focus:outline-none focus:ring-1 focus:ring-[#6E2C36]"
                  >
                    {PRACTICE_AREAS.map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="kl-partner"
                    className="mb-1.5 block text-xs font-semibold text-[#111820]"
                  >
                    Preferred partner (optional)
                  </label>
                  <select
                    id="kl-partner"
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    className="min-h-[44px] w-full rounded-[2px] border border-[#C4BEB1] bg-[#F9F8F5] px-3.5 text-sm text-[#111820] transition-colors focus:border-[#6E2C36] focus:outline-none focus:ring-1 focus:ring-[#6E2C36]"
                  >
                    <option value="">Assign by practice desk</option>
                    {PARTNERS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} — {p.practiceLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="kl-urgency"
                  className="mb-1.5 block text-xs font-semibold text-[#111820]"
                >
                  Matter timeline
                </label>
                <select
                  id="kl-urgency"
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="min-h-[44px] w-full rounded-[2px] border border-[#C4BEB1] bg-[#F9F8F5] px-3.5 text-sm text-[#111820] transition-colors focus:border-[#6E2C36] focus:outline-none focus:ring-1 focus:ring-[#6E2C36]"
                >
                  <option>Standard (1–2 Business Days)</option>
                  <option>Active Transaction / LOI (Same Day)</option>
                  <option>Court Deadline / Injunction (Immediate Desk)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="kl-summary"
                  className="mb-1.5 block text-xs font-semibold text-[#111820]"
                >
                  Non-confidential matter summary <span className="text-[#6E2C36]">*</span>
                </label>
                <textarea
                  id="kl-summary"
                  rows={3}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Briefly describe the transaction, counterparty names for conflict screening, or nature of the advisory need."
                  aria-invalid={Boolean(errors.summary)}
                  aria-describedby={errors.summary ? 'kl-summary-error' : undefined}
                  className="w-full rounded-[2px] border border-[#C4BEB1] bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#111820] placeholder:text-[#636C77]/65 transition-colors focus:border-[#6E2C36] focus:outline-none focus:ring-1 focus:ring-[#6E2C36]"
                />
                {errors.summary && (
                  <p id="kl-summary-error" className="mt-1 text-xs font-medium text-[#8E2424]">
                    {errors.summary}
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#DEDAD0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-[#C4BEB1] bg-transparent px-5 text-sm font-medium text-[#111820] transition-colors hover:bg-[#F2EFE9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-[#6E2C36] px-7 text-sm font-medium text-[#F9F8F5] transition-colors hover:bg-[#562029]"
                >
                  Submit Consultation Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
