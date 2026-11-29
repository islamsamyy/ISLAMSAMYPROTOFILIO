'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, Check, Clock, Copy, Download, ShieldCheck, Sparkles, Video, X } from 'lucide-react';
import { track } from '@vercel/analytics';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/navigation/SiteFooter';
import { TiltCard } from '@/components/ui/TiltCard';
import { usePricing } from '@/lib/hooks';
import { saveReservation } from '@/lib/data-store';
import { PricingPackage, localizePackage } from '@/data/seedPricing';
import { WhatsAppBanner, WhatsAppFloatingButton, WHATSAPP_NUMBER, WHATSAPP_URL, WhatsAppIcon } from '@/components/ui/WhatsAppButton';
import { useLanguage } from '@/context/LanguageContext';

const DEFAULT_MEET_LINK = 'https://meet.google.com/isl-samy-adv';
const DEFAULT_SLOTS = ['09:00 AM', '11:00 AM', '02:00 PM', '04:30 PM'];
const DEFAULT_TIMEZONES = ['Cairo EET (UTC+2)', 'London GMT (UTC+0)', 'New York EST (UTC-5)'];

interface DateOption {
  iso: string;
  dayLabel: string;
  num: string;
  fullEn: string;
  fullLocalized: string;
}

function buildUpcomingBusinessDays(isAr: boolean): DateOption[] {
  const result: DateOption[] = [];
  const base = new Date();
  const locale = isAr ? 'ar-EG' : 'en-US';
  const dayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const fullLocFmt = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  const fullEnFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  let offset = 1;
  while (result.length < 5) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset);
    offset++;
    if (d.getDay() === 5) continue; // Skip Friday
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    result.push({
      iso,
      dayLabel: dayFmt.format(d),
      num: String(d.getDate()),
      fullEn: fullEnFmt.format(d),
      fullLocalized: fullLocFmt.format(d),
    });
  }
  return result;
}

function buildIcsContent(booking: {
  id: string;
  itemName: string;
  dateIso: string;
  time: string;
  timezone: string;
  meetLink: string;
  durationMins: number;
}): string {
  const [timePart, meridiem] = booking.time.split(' ');
  const [rawH, rawM] = (timePart || '11:00').split(':').map(Number);
  let hours = Number.isFinite(rawH) ? rawH : 11;
  const mins = Number.isFinite(rawM) ? rawM : 0;
  if (meridiem === 'PM' && hours < 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;

  const compactDate = booking.dateIso.replace(/-/g, '');
  const pad = (n: number) => String(n).padStart(2, '0');
  const startStr = `${compactDate}T${pad(hours)}${pad(mins)}00`;
  const endTotalMins = hours * 60 + mins + booking.durationMins;
  const endH = Math.floor(endTotalMins / 60) % 24;
  const endM = endTotalMins % 60;
  const endStr = `${compactDate}T${pad(endH)}${pad(endM)}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Islam Samy//Engineering Advisory//EN',
    'BEGIN:VEVENT',
    `UID:${booking.id}@islamsamy.dev`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${startStr}`,
    `DTEND:${endStr}`,
    `SUMMARY:${booking.itemName} (${booking.id})`,
    `DESCRIPTION:Meeting Link: ${booking.meetLink}\\nTimezone: ${booking.timezone}`,
    `LOCATION:${booking.meetLink}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

function BookPageContent() {
  const { language, t } = useLanguage();
  const isAr = language === 'ar';
  const searchParams = useSearchParams();
  const { packages, consultationRates } = usePricing();

  const [bookingMode, setBookingMode] = useState<'packages' | 'consultation'>('packages');
  const [billingCycle, setBillingCycle] = useState<'milestone' | 'retainer'>('milestone');

  const dates = useMemo(() => buildUpcomingBusinessDays(isAr), [isAr]);
  const timeSlots = consultationRates?.availableSlots?.length ? consultationRates.availableSlots : DEFAULT_SLOTS;
  const timezones = consultationRates?.availableTimezones?.length ? consultationRates.availableTimezones : DEFAULT_TIMEZONES;

  // Package Form & Kickoff Meeting State
  const [selectedPkgId, setSelectedPkgId] = useState<string | null>(null);
  const [kickoffMode, setKickoffMode] = useState<'scheduled' | 'flexible'>('scheduled');
  const [meetingChannel, setMeetingChannel] = useState<'google-meet' | 'whatsapp'>('google-meet');
  const [pkgDateIso, setPkgDateIso] = useState<string>(() => dates[0]?.iso || '');
  const [pkgTime, setPkgTime] = useState<string>(() => timeSlots[1] || timeSlots[0] || '11:00 AM');
  const [pkgTz, setPkgTz] = useState<string>(() => timezones[0] || DEFAULT_TIMEZONES[0]);
  const [pkgClientName, setPkgClientName] = useState('');
  const [pkgClientEmail, setPkgClientEmail] = useState('');
  const [pkgCompany, setPkgCompany] = useState('');
  const [pkgNotes, setPkgNotes] = useState('');
  const [pkgError, setPkgError] = useState<string | null>(null);
  const [isSubmittingPkg, setIsSubmittingPkg] = useState(false);

  // Consultation Form State
  const [consultDuration, setConsultDuration] = useState<'30' | '60'>('60');
  const [selectedDateIso, setSelectedDateIso] = useState<string>(() => dates[0]?.iso || '');
  const [selectedTime, setSelectedTime] = useState<string>(() => timeSlots[1] || timeSlots[0] || '11:00 AM');
  const [selectedTz, setSelectedTz] = useState<string>(() => timezones[0] || DEFAULT_TIMEZONES[0]);
  const [consultName, setConsultName] = useState('');
  const [consultEmail, setConsultEmail] = useState('');
  const [consultCompany, setConsultCompany] = useState('');
  const [consultChallenge, setConsultChallenge] = useState('');
  const [consultError, setConsultError] = useState<string | null>(null);
  const [isSubmittingConsult, setIsSubmittingConsult] = useState(false);

  const packagePanelRef = useRef<HTMLDivElement | null>(null);
  const didApplyUrlRef = useRef(false);
  const [bookedSlots, setBookedSlots] = useState<{ date: string; time: string }[]>([]);

  const fetchBookedSlots = async () => {
    try {
      const res = await fetch('/api/bookings/availability', { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json.booked)) setBookedSlots(json.booked);
      }
    } catch {
      // Non-fatal: allow booking if availability endpoint is unreachable
    }
  };

  useEffect(() => {
    fetchBookedSlots();
  }, []);

  // Confirmation state
  const [confirmedBooking, setConfirmedBooking] = useState<{
    id: string;
    itemName: string;
    type: 'package' | 'consultation';
    dateIso: string | null;
    dateDisplay: string;
    rawTime: string;
    timeDisplay: string;
    timezone: string;
    email: string;
    meetLink: string;
    channel: 'google-meet' | 'whatsapp';
    durationMins: number;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync URL query params (?package=..., ?mode=..., ?billing=...)
  useEffect(() => {
    if (didApplyUrlRef.current) return;
    const pkgParam = searchParams.get('package');
    const modeParam = searchParams.get('mode');
    const billingParam = searchParams.get('billing');

    if (billingParam === 'retainer') {
      setBillingCycle('retainer');
    }
    if (modeParam === 'consultation') {
      setBookingMode('consultation');
      didApplyUrlRef.current = true;
      return;
    }
    if (pkgParam && packages.length > 0) {
      const match = packages.find((p) => p.id === pkgParam);
      if (match) {
        setBookingMode('packages');
        setSelectedPkgId(match.id);
        didApplyUrlRef.current = true;
        setTimeout(() => {
          packagePanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 180);
      }
    }
  }, [searchParams, packages]);

  // Escape key closes confirmation modal
  useEffect(() => {
    if (!confirmedBooking) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmedBooking(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmedBooking]);

  const rawSelectedPkg = useMemo(
    () => (selectedPkgId ? packages.find((p) => p.id === selectedPkgId) || null : null),
    [packages, selectedPkgId]
  );

  const displaySelectedPkg: PricingPackage | null = useMemo(
    () => (rawSelectedPkg ? localizePackage(rawSelectedPkg, isAr) : null),
    [rawSelectedPkg, isAr]
  );

  const selectedPkgDateObj = useMemo(
    () => dates.find((d) => d.iso === pkgDateIso) || dates[0],
    [dates, pkgDateIso]
  );

  const selectedConsultDateObj = useMemo(
    () => dates.find((d) => d.iso === selectedDateIso) || dates[0],
    [dates, selectedDateIso]
  );

  const isSlotBooked = (dateFullEn: string | undefined, slot: string) => {
    if (!dateFullEn) return false;
    return bookedSlots.some((b) => b.date === dateFullEn && b.time === slot);
  };

  useEffect(() => {
    if (isSlotBooked(selectedPkgDateObj?.fullEn, pkgTime)) {
      const firstOpen = timeSlots.find((s) => !isSlotBooked(selectedPkgDateObj?.fullEn, s));
      if (firstOpen) setPkgTime(firstOpen);
    }
  }, [selectedPkgDateObj?.fullEn, bookedSlots]);

  useEffect(() => {
    if (isSlotBooked(selectedConsultDateObj?.fullEn, selectedTime)) {
      const firstOpen = timeSlots.find((s) => !isSlotBooked(selectedConsultDateObj?.fullEn, s));
      if (firstOpen) setSelectedTime(firstOpen);
    }
  }, [selectedConsultDateObj?.fullEn, bookedSlots]);

  const getEffectivePrice = (pkg: PricingPackage) => {
    if (billingCycle === 'milestone') return pkg.price;
    const numeric = parseInt(pkg.price.replace(/[^0-9]/g, '') || '0', 10);
    if (!numeric) return pkg.price;
    return `$${Math.round(numeric * 0.9).toLocaleString()}`;
  };

  const handleSelectPackage = (pkgId: string) => {
    setSelectedPkgId(pkgId);
    setPkgError(null);
    track('book_package_selected', { packageId: pkgId });
    setTimeout(() => {
      packagePanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  };

  const handlePackageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPkgError(null);

    if (!rawSelectedPkg || !displaySelectedPkg) {
      setPkgError(t('book.errorMissingPkg'));
      return;
    }

    const trimmedName = pkgClientName.trim();
    const trimmedEmail = pkgClientEmail.trim();
    const trimmedCompany = pkgCompany.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedCompany) {
      setPkgError(t('book.errorRequiredFields'));
      return;
    }

    setIsSubmittingPkg(true);
    try {
      const bookingId = `PKG-${Math.floor(1000 + Math.random() * 9000)}`;
      const effectivePrice = getEffectivePrice(displaySelectedPkg);
      const isScheduled = kickoffMode === 'scheduled';
      const meetLink =
        meetingChannel === 'whatsapp'
          ? WHATSAPP_URL
          : DEFAULT_MEET_LINK;
      const channelNote =
        isScheduled
          ? `[Kickoff: ${meetingChannel === 'whatsapp' ? 'WhatsApp' : 'Google Meet'} | ${billingCycle === 'retainer' ? 'Monthly Retainer' : 'Milestone'}]`
          : `[Flexible Kickoff | ${billingCycle === 'retainer' ? 'Monthly Retainer' : 'Milestone'}]`;
      const combinedNotes = pkgNotes.trim() ? `${channelNote} ${pkgNotes.trim()}` : channelNote;

      const reservationPayload = {
        id: bookingId,
        type: 'package' as const,
        packageId: rawSelectedPkg.id,
        clientName: trimmedName,
        clientEmail: trimmedEmail,
        company: trimmedCompany,
        itemName: `${rawSelectedPkg.name} (${rawSelectedPkg.duration})`,
        scheduledDate: isScheduled ? selectedPkgDateObj.fullEn : 'Flexible Kickoff',
        scheduledTime: isScheduled ? pkgTime : 'To be scheduled',
        timezone: isScheduled ? pkgTz : 'UTC+2',
        amount: effectivePrice,
        status: (isScheduled ? 'confirmed' : 'pending') as 'confirmed' | 'pending',
        notes: combinedNotes,
        meetLink,
        createdAt: new Date().toISOString().split('T')[0],
      };

      await saveReservation(reservationPayload);
      track('book_submitted', { type: 'package', packageId: rawSelectedPkg.id, kickoffMode });
      fetch('/api/bookings/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reservationPayload),
      }).catch(() => {});

      setConfirmedBooking({
        id: bookingId,
        itemName: displaySelectedPkg.name,
        type: 'package',
        dateIso: isScheduled ? selectedPkgDateObj.iso : null,
        dateDisplay: isScheduled ? selectedPkgDateObj.fullLocalized : t('book.confPendingDate'),
        rawTime: pkgTime,
        timeDisplay: isScheduled ? `${pkgTime} (${pkgTz})` : `${t('book.confPendingTime')} • ${displaySelectedPkg.duration}`,
        timezone: pkgTz,
        email: trimmedEmail,
        meetLink,
        channel: meetingChannel,
        durationMins: 30,
      });
    } catch (err: any) {
      console.error('Failed to submit package reservation:', err);
      setPkgError(t('book.errorSaveFailed'));
    } finally {
      setIsSubmittingPkg(false);
    }
  };

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setConsultError(null);

    const trimmedName = consultName.trim();
    const trimmedEmail = consultEmail.trim();
    const trimmedCompany = consultCompany.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedCompany) {
      setConsultError(t('book.errorRequiredFields'));
      return;
    }

    setIsSubmittingConsult(true);
    try {
      const bookingId = `CON-${Math.floor(1000 + Math.random() * 9000)}`;
      const fee =
        consultDuration === '30'
          ? consultationRates?.session30Min || '$90'
          : consultationRates?.session60Min || '$150';

      const consultPayload = {
        id: bookingId,
        type: 'consultation' as const,
        clientName: trimmedName,
        clientEmail: trimmedEmail,
        company: trimmedCompany,
        itemName: `1-on-1 Technical Architecture Advisory (${consultDuration} Mins)`,
        scheduledDate: selectedConsultDateObj.fullEn,
        scheduledTime: selectedTime,
        timezone: selectedTz,
        amount: fee,
        status: 'confirmed' as const,
        notes: consultChallenge.trim(),
        meetLink: DEFAULT_MEET_LINK,
        createdAt: new Date().toISOString().split('T')[0],
      };

      await saveReservation(consultPayload);
      track('book_submitted', { type: 'consultation', duration: consultDuration });
      fetch('/api/bookings/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(consultPayload),
      }).catch(() => {});

      setConfirmedBooking({
        id: bookingId,
        itemName: isAr
          ? `استشارة معمارية فردية (${consultDuration} دقيقة)`
          : `${consultDuration}-Min Technical Advisory`,
        type: 'consultation',
        dateIso: selectedConsultDateObj.iso,
        dateDisplay: selectedConsultDateObj.fullLocalized,
        rawTime: selectedTime,
        timeDisplay: `${selectedTime} (${selectedTz})`,
        timezone: selectedTz,
        email: trimmedEmail,
        meetLink: DEFAULT_MEET_LINK,
        channel: 'google-meet',
        durationMins: Number(consultDuration),
      });
    } catch (err: any) {
      console.error('Failed to submit consultation:', err);
      setConsultError(t('book.errorSaveFailed'));
    } finally {
      setIsSubmittingConsult(false);
    }
  };

  const handleCopyLink = async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard API restricted
    }
  };

  const handleDownloadIcs = () => {
    if (!confirmedBooking || !confirmedBooking.dateIso) return;
    track('book_ics_downloaded', { bookingId: confirmedBooking.id });
    const ics = buildIcsContent({
      id: confirmedBooking.id,
      itemName: confirmedBooking.itemName,
      dateIso: confirmedBooking.dateIso,
      time: confirmedBooking.rawTime,
      timezone: confirmedBooking.timezone,
      meetLink: confirmedBooking.meetLink,
      durationMins: confirmedBooking.durationMins,
    });
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${confirmedBooking.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-transparent font-body-md text-on-surface antialiased min-h-screen flex flex-col relative overflow-hidden">
      <SiteHeader />

      <main className="w-full pt-28 pb-24 flex-1 relative z-10">
        <div className="max-w-[1280px] mx-auto px-gutter flex flex-col gap-10">

          {/* Header Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-space-xs px-4 py-1.5 rounded-full bg-surface-container-low border border-outline-variant shadow-sm mb-4 backdrop-blur-xl">
              <span className="material-symbols-outlined text-primary text-base" aria-hidden="true">handshake</span>
              <span className="font-label-sm text-xs uppercase tracking-wider text-primary font-bold">
                {t('book.badge')}
              </span>
            </div>

            <h1 className="font-nexa text-3xl sm:text-5xl font-extrabold tracking-tight text-on-surface leading-tight">
              {t('book.title')}
            </h1>
            <p className="font-body-lg text-sm sm:text-base text-on-surface-variant mt-4 leading-relaxed">
              {t('book.subtitle')}
            </p>

            {/* Mode Switcher Toggle */}
            <div
              role="tablist"
              aria-label={t('book.title')}
              className="mt-8 inline-flex items-center p-1.5 rounded-full bg-surface-container-low/80 dark:bg-surface-container-low/45 backdrop-blur-2xl border border-outline-variant/30 dark:border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.14)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
            >
              <button
                type="button"
                role="tab"
                id="tab-packages"
                aria-selected={bookingMode === 'packages'}
                aria-controls="panel-packages"
                onClick={() => setBookingMode('packages')}
                className={`relative px-6 py-2.5 rounded-full font-label-md text-xs sm:text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  bookingMode === 'packages'
                    ? 'text-on-primary bg-primary shadow-[0_0_16px_rgba(255,255,255,0.15)] font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span>{t('book.packagesTab')}</span>
              </button>
              <button
                type="button"
                role="tab"
                id="tab-consultation"
                aria-selected={bookingMode === 'consultation'}
                aria-controls="panel-consultation"
                onClick={() => setBookingMode('consultation')}
                className={`relative px-6 py-2.5 rounded-full font-label-md text-xs sm:text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  bookingMode === 'consultation'
                    ? 'text-on-primary bg-primary shadow-[0_0_16px_rgba(255,255,255,0.15)] font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span>{t('book.consultTab')}</span>
              </button>
            </div>
            {/* Trust & Speed Micro-Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-mono text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                <span>{isAr ? 'رد خلال ساعتي عمل' : '< 2h Response Guarantee'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>{isAr ? 'ملكية فكرية 100% + NDA' : '100% IP Transfer & NDA'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>{isAr ? 'تقييم 5.0★ من العملاء' : '5.0★ Verified Client Rating'}</span>
              </span>
            </div>
          </motion.div>

          {/* Direct Immediate WhatsApp Contact Banner */}
          <WhatsAppBanner />

          {/* MODE 1: ENGAGEMENT PACKAGES */}
          {bookingMode === 'packages' && (
            <div
              id="panel-packages"
              role="tabpanel"
              aria-labelledby="tab-packages"
              className="flex flex-col gap-8"
            >
              {/* Fast-Track 1-Click Package Selector (Zero-Scroll Easy Booking) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low/85 dark:bg-surface-container-low/50 backdrop-blur-xl border border-outline-variant/30 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                    <span className="text-xs font-bold text-on-surface">
                      {isAr ? 'حجز سريع في 30 ثانية — اختر الباقة مباشرة:' : '30-Second Express Booking — Pick a Package:'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookingMode('consultation')}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
                  >
                    <span>{isAr ? 'غير متأكد؟ احجز جلسة تشخيص 30 دقيقة' : 'Not sure yet? Book a 30-min triage call'}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {packages.map((rawPkg) => {
                    const p = localizePackage(rawPkg, isAr);
                    const active = selectedPkgId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSelectPackage(p.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          active
                            ? 'bg-primary text-on-primary border-primary shadow-sm'
                            : 'bg-surface-container-lowest/80 text-on-surface border-outline-variant/35 hover:border-primary/50'
                        }`}
                      >
                        <span>{p.name}</span>
                        <span className="ms-1.5 opacity-80 font-mono text-[11px]">{getEffectivePrice(p)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3-Step Flow Indicator */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-mono">
                <span className={`px-3.5 py-1.5 rounded-full border ${
                  !selectedPkgId
                    ? 'bg-primary text-on-primary border-primary font-bold'
                    : 'bg-secondary/15 text-secondary border-secondary/30 font-semibold'
                }`}>
                  {t('book.stepSelectPkg')}
                </span>
                <span className="text-on-surface-variant" aria-hidden="true">&rarr;</span>
                <span className={`px-3.5 py-1.5 rounded-full border ${
                  selectedPkgId
                    ? 'bg-primary text-on-primary border-primary font-bold'
                    : 'bg-surface-container-low text-on-surface-variant border-outline-variant/30'
                }`}>
                  {t('book.stepScheduleMeet')}
                </span>
                <span className="text-on-surface-variant" aria-hidden="true">&rarr;</span>
                <span className={`px-3.5 py-1.5 rounded-full border ${
                  selectedPkgId
                    ? 'bg-primary/15 text-primary border-primary/40 font-semibold'
                    : 'bg-surface-container-low text-on-surface-variant border-outline-variant/30'
                }`}>
                  {t('book.stepYourDetails')}
                </span>
              </div>

              {/* Selected Package Kickoff Meeting + Intake Form (Rendered IMMEDIATELY above cards when selected!) */}
              {displaySelectedPkg && (
                <motion.div
                  ref={packagePanelRef}
                  id="package-booking-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 sm:p-10 rounded-3xl bg-surface-container-low/95 dark:bg-surface-container-low/55 backdrop-blur-2xl border-2 border-primary/45 shadow-[0_16px_50px_rgba(0,0,0,0.25)] max-w-3xl mx-auto w-full scroll-mt-24"
                >
                  <div className="flex items-start sm:items-center justify-between gap-4 pb-5 border-b border-surface-container-high/60 mb-6 flex-wrap">
                    <div>
                      <span className="text-xs font-mono text-secondary uppercase font-semibold">
                        {t('book.confirmReservation')}
                      </span>
                      <h3 className="font-nexa text-xl font-bold text-on-surface mt-1">
                        {displaySelectedPkg.name} ({getEffectivePrice(displaySelectedPkg)})
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPkgId(null)}
                      className="px-3 py-1.5 rounded-xl bg-surface-container-high text-xs font-semibold text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {t('book.changePackage')}
                    </button>
                  </div>

                  <form onSubmit={handlePackageSubmit} noValidate className="flex flex-col gap-6">
                    {/* Step 2: Kickoff Discovery Meeting Scheduler */}
                    <div className="p-5 rounded-2xl bg-surface-container-lowest/80 border border-outline-variant/30 flex flex-col gap-4">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-primary" aria-hidden="true" />
                            <h4 className="font-nexa text-sm font-bold text-on-surface">
                              {t('book.kickoffSectionTitle')}
                            </h4>
                          </div>
                          <p className="text-xs text-on-surface-variant mt-1">
                            {t('book.kickoffSectionHint')}
                          </p>
                        </div>

                        <div
                          role="radiogroup"
                          aria-label={t('book.kickoffSectionTitle')}
                          className="inline-flex p-1 rounded-xl bg-surface-container-high/70 border border-outline-variant/25"
                        >
                          <button
                            type="button"
                            role="radio"
                            aria-checked={kickoffMode === 'scheduled'}
                            onClick={() => setKickoffMode('scheduled')}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              kickoffMode === 'scheduled'
                                ? 'bg-primary text-on-primary shadow-sm'
                                : 'text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            {t('book.kickoffScheduleNow')}
                          </button>
                          <button
                            type="button"
                            role="radio"
                            aria-checked={kickoffMode === 'flexible'}
                            onClick={() => setKickoffMode('flexible')}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              kickoffMode === 'flexible'
                                ? 'bg-secondary text-on-secondary shadow-sm'
                                : 'text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            {t('book.kickoffFlexible')}
                          </button>
                        </div>
                      </div>

                      {kickoffMode === 'scheduled' ? (
                        <div className="flex flex-col gap-4 pt-2 border-t border-surface-container-high/60">
                          {/* Meeting Channel */}
                          <div className="flex flex-col gap-2">
                            <span className="text-xs font-semibold text-on-surface">{t('book.kickoffChannelLabel')}</span>
                            <div role="radiogroup" aria-label={t('book.kickoffChannelLabel')} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              <button
                                type="button"
                                role="radio"
                                aria-checked={meetingChannel === 'google-meet'}
                                onClick={() => setMeetingChannel('google-meet')}
                                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                  meetingChannel === 'google-meet'
                                    ? 'bg-primary/15 border-primary text-primary'
                                    : 'bg-surface-container-low border-outline-variant/30 text-on-surface-variant hover:text-on-surface'
                                }`}
                              >
                                <Video className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <span>{t('book.channelGoogleMeet')}</span>
                              </button>
                              <button
                                type="button"
                                role="radio"
                                aria-checked={meetingChannel === 'whatsapp'}
                                onClick={() => setMeetingChannel('whatsapp')}
                                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                  meetingChannel === 'whatsapp'
                                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400'
                                    : 'bg-surface-container-low border-outline-variant/30 text-on-surface-variant hover:text-on-surface'
                                }`}
                              >
                                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                                <span>{t('book.channelWhatsApp')}</span>
                              </button>
                            </div>
                          </div>

                          {/* Date Picker */}
                          <div className="flex flex-col gap-2">
                            <span className="text-xs font-semibold text-on-surface">{t('book.selectDate')}</span>
                            <div role="radiogroup" aria-label={t('book.selectDate')} className="grid grid-cols-5 gap-2">
                              {dates.map((d) => {
                                const active = selectedPkgDateObj?.iso === d.iso;
                                return (
                                  <button
                                    key={d.iso}
                                    type="button"
                                    role="radio"
                                    aria-checked={active}
                                    aria-label={d.fullLocalized}
                                    onClick={() => setPkgDateIso(d.iso)}
                                    className={`p-2.5 rounded-xl flex flex-col items-center justify-center border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                      active
                                        ? 'bg-primary text-on-primary border-primary shadow-sm'
                                        : 'bg-surface-container-low border-outline-variant/40 hover:border-outline text-on-surface'
                                    }`}
                                  >
                                    <span className="text-[10px] font-mono opacity-85">{d.dayLabel}</span>
                                    <span className="text-sm font-bold mt-0.5">{d.num}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Time Slot & Timezone */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-2">
                              <span className="text-xs font-semibold text-on-surface">{t('book.selectSlot')}</span>
                              <div role="radiogroup" aria-label={t('book.selectSlot')} className="grid grid-cols-2 gap-2">
                                {timeSlots.map((slot) => {
                                  const booked = isSlotBooked(selectedPkgDateObj?.fullEn, slot);
                                  return (
                                    <button
                                      key={slot}
                                      type="button"
                                      role="radio"
                                      aria-checked={pkgTime === slot && !booked}
                                      disabled={booked}
                                      onClick={() => !booked && setPkgTime(slot)}
                                      dir="ltr"
                                      className={`py-2 px-2.5 rounded-xl text-xs font-mono transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                                        booked
                                          ? 'bg-surface-container-high/40 border-outline-variant/20 text-on-surface-variant/45 line-through cursor-not-allowed'
                                          : pkgTime === slot
                                          ? 'bg-secondary text-on-secondary border-secondary shadow-sm font-bold'
                                          : 'bg-surface-container-low border-outline-variant/40 hover:border-secondary/40 text-on-surface'
                                      }`}
                                    >
                                      {slot}{booked ? (isAr ? ' (محجوز)' : ' (Booked)') : ''}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            <div className="flex flex-col gap-2">
                              <label htmlFor="pkg-timezone" className="text-xs font-semibold text-on-surface">
                                {t('book.selectTz')}
                              </label>
                              <select
                                id="pkg-timezone"
                                value={pkgTz}
                                onChange={(e) => setPkgTz(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                              >
                                {timezones.map((tz) => (
                                  <option key={tz} value={tz}>
                                    {tz}
                                  </option>
                                ))}
                              </select>
                              <div className="text-[11px] font-mono text-secondary pt-1">
                                {selectedPkgDateObj?.fullLocalized} &bull; <span dir="ltr">{pkgTime}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-on-surface-variant bg-surface-container-low/70 p-3 rounded-xl border border-outline-variant/20">
                          {t('book.flexibleNotice')}
                        </p>
                      )}
                    </div>

                    {/* Step 3: Contact & Scope */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="pkg-client-name" className="text-xs font-semibold text-on-surface">
                          {t('book.nameLabel')}
                        </label>
                        <input
                          id="pkg-client-name"
                          type="text"
                          required
                          aria-required="true"
                          value={pkgClientName}
                          onChange={(e) => setPkgClientName(e.target.value)}
                          placeholder={t('book.namePlaceholder')}
                          className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="pkg-client-email" className="text-xs font-semibold text-on-surface">
                          {t('book.emailLabel')}
                        </label>
                        <input
                          id="pkg-client-email"
                          type="email"
                          required
                          aria-required="true"
                          dir="ltr"
                          value={pkgClientEmail}
                          onChange={(e) => setPkgClientEmail(e.target.value)}
                          placeholder={t('book.emailPlaceholder')}
                          className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="pkg-company" className="text-xs font-semibold text-on-surface">
                        {t('book.companyLabel')}
                      </label>
                      <input
                        id="pkg-company"
                        type="text"
                        required
                        aria-required="true"
                        value={pkgCompany}
                        onChange={(e) => setPkgCompany(e.target.value)}
                        placeholder={t('book.companyPlaceholder')}
                        className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="pkg-notes" className="text-xs font-semibold text-on-surface">
                        {t('book.notesLabel')}
                      </label>
                      <textarea
                        id="pkg-notes"
                        rows={3}
                        value={pkgNotes}
                        onChange={(e) => setPkgNotes(e.target.value)}
                        placeholder={t('book.notesPlaceholder')}
                        className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    {pkgError && (
                      <div
                        role="alert"
                        className="px-4 py-3 rounded-xl bg-error/15 border border-error/40 text-error text-xs font-semibold"
                      >
                        {pkgError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmittingPkg}
                      className="w-full mt-1 py-3.5 rounded-xl bg-primary text-on-primary font-semibold text-xs sm:text-sm hover:bg-primary/90 shadow-sm transition-all disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {isSubmittingPkg ? t('book.submitting') : t('book.submitPackage')}
                    </button>
                  </form>
                </motion.div>
              )}

              {/* Full Package Cards Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                {packages.map((rawPkg) => {
                  const pkg = localizePackage(rawPkg, isAr);
                  const isSelected = selectedPkgId === pkg.id;
                  const displayPrice = getEffectivePrice(pkg);
                  return (
                    <TiltCard key={pkg.id} maxTilt={5} depth={10} glare={true} className="h-full">
                      <motion.div
                        whileHover={{ y: -4 }}
                        className={`relative h-full p-6 sm:p-8 rounded-3xl backdrop-blur-2xl border transition-all duration-300 flex flex-col justify-between ${
                          isSelected
                            ? 'bg-surface-container-low border-2 border-primary shadow-md'
                            : 'bg-surface-container-low/95 dark:bg-surface-container-low/40 hover:bg-surface-container-low border-outline-variant dark:border-white/[0.08] hover:border-outline shadow-sm dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
                        }`}
                      >
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/20 to-transparent pointer-events-none rounded-t-3xl" />

                        {pkg.isPopular && (
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-on-primary font-label-sm text-[10px] font-bold uppercase tracking-wider shadow-sm whitespace-nowrap">
                            {isAr ? 'الأكثر طلباً • عائد مرتفع' : t('book.mostRequested')}
                          </div>
                        )}

                        <div className="flex flex-col gap-4">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="px-2.5 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-bold">
                              {pkg.badge}
                            </span>
                            <span className="font-mono text-xs text-on-surface-variant">
                              {pkg.duration}
                            </span>
                          </div>

                          <div>
                            <h2 className="font-nexa text-xl font-bold text-on-surface">
                              {pkg.name}
                            </h2>
                            <p className="font-body-sm text-xs text-on-surface-variant mt-2 leading-relaxed">
                              {pkg.headline}
                            </p>
                          </div>

                          <div className="flex items-baseline gap-2 py-4 border-y border-surface-container-high/60 flex-wrap">
                            <span className="font-display-xl text-3xl sm:text-4xl font-bold text-primary">
                              {displayPrice}
                            </span>
                            <span className="text-xs text-on-surface-variant font-mono">
                              {billingCycle === 'retainer' ? t('book.retainerBadge') : pkg.frequency}
                            </span>
                          </div>

                          {pkg.businessRoi && (
                            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-1">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span className="text-[11px] font-mono font-bold text-emerald-400">
                                  {isAr ? 'العائد على البيزنيس (ROI)' : 'Business ROI'}
                                </span>
                                {pkg.roiMetric && (
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-[10px] font-bold text-emerald-300">
                                    {pkg.roiMetric}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-on-surface leading-relaxed">
                                {pkg.businessRoi}
                              </p>
                            </div>
                          )}

                          <ul className="space-y-2 pt-1">
                            {pkg.deliverables.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs text-on-surface leading-relaxed">
                                <span className="material-symbols-outlined text-secondary text-sm mt-0.5 shrink-0" aria-hidden="true">
                                  check_circle
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleSelectPackage(pkg.id)}
                          className={`w-full mt-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            isSelected
                              ? 'bg-primary text-on-primary shadow-[0_0_16px_rgba(208,188,255,0.4)]'
                              : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
                          }`}
                        >
                          {isSelected ? t('book.selectedForBooking') : t('book.selectPackage')}
                        </button>
                      </motion.div>
                    </TiltCard>
                  );
                })}
              </div>
            </div>
          )}

          {/* MODE 2: 1-ON-1 CONSULTATION */}
          {bookingMode === 'consultation' && (
            <div
              id="panel-consultation"
              role="tabpanel"
              aria-labelledby="tab-consultation"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Calendar & Time Selector */}
              <div className="lg:col-span-7 flex flex-col gap-6 p-6 sm:p-8 rounded-3xl bg-surface-container-low/95 dark:bg-surface-container-low/40 backdrop-blur-2xl border border-outline-variant dark:border-white/[0.08] shadow-sm dark:shadow-[0_16px_50px_rgba(0,0,0,0.35)]">
                {/* Session Duration Tabs */}
                <div className="flex items-center justify-between pb-4 border-b border-surface-container-high/60 gap-3 flex-wrap">
                  <span className="text-xs font-semibold text-on-surface">{t('book.sessionDuration')}</span>
                  <div role="radiogroup" aria-label={t('book.sessionDuration')} className="flex items-center gap-2">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={consultDuration === '30'}
                      onClick={() => setConsultDuration('30')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        consultDuration === '30'
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {t('book.mins30')} ({consultationRates?.session30Min || '$90'})
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={consultDuration === '60'}
                      onClick={() => setConsultDuration('60')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        consultDuration === '60'
                          ? 'bg-primary text-on-primary shadow-sm'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {t('book.mins60')} ({consultationRates?.session60Min || '$150'})
                    </button>
                  </div>
                </div>

                {/* Calendar Day Picker */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-semibold text-on-surface">{t('book.selectDate')}</span>
                  <div role="radiogroup" aria-label={t('book.selectDate')} className="grid grid-cols-5 gap-2">
                    {dates.map((d) => {
                      const active = selectedConsultDateObj?.iso === d.iso;
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          aria-label={d.fullLocalized}
                          onClick={() => setSelectedDateIso(d.iso)}
                          className={`p-3 rounded-2xl flex flex-col items-center justify-center border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            active
                              ? 'bg-primary text-on-primary border-primary shadow-sm'
                              : 'bg-surface-container-lowest border-outline-variant hover:border-outline text-on-surface'
                          }`}
                        >
                          <span className="text-[10px] font-mono opacity-80">{d.dayLabel}</span>
                          <span className="text-base font-bold mt-0.5">{d.num}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slot Picker */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-semibold text-on-surface">{t('book.selectSlot')}</span>
                  <div role="radiogroup" aria-label={t('book.selectSlot')} className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {timeSlots.map((slot) => {
                      const booked = isSlotBooked(selectedConsultDateObj?.fullEn, slot);
                      return (
                        <button
                          key={slot}
                          type="button"
                          role="radio"
                          aria-checked={selectedTime === slot && !booked}
                          disabled={booked}
                          onClick={() => !booked && setSelectedTime(slot)}
                          dir="ltr"
                          className={`py-2 px-3 rounded-xl text-xs font-mono transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            booked
                              ? 'bg-surface-container-high/40 border-outline-variant/20 text-on-surface-variant/45 line-through cursor-not-allowed'
                              : selectedTime === slot
                              ? 'bg-secondary text-on-secondary border-secondary shadow-sm'
                              : 'bg-surface-container-lowest border-outline-variant hover:border-secondary/40 text-on-surface'
                          }`}
                        >
                          {slot}{booked ? (isAr ? ' (محجوز)' : ' (Booked)') : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timezone Selector */}
                <div className="flex flex-col gap-2 pt-2">
                  <label htmlFor="consult-timezone" className="text-xs font-semibold text-on-surface">
                    {t('book.selectTz')}
                  </label>
                  <select
                    id="consult-timezone"
                    value={selectedTz}
                    onChange={(e) => setSelectedTz(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {timezones.map((tz) => (
                      <option key={tz} value={tz}>
                        {tz}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Right Column: Intake & Instant Dispatch */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-surface-container-low/40 backdrop-blur-2xl border border-white/20 dark:border-white/[0.08] shadow-[0_16px_50px_rgba(0,0,0,0.35)] flex flex-col gap-5">
                <div className="border-b border-surface-container-high/60 pb-4">
                  <span className="text-xs font-mono text-secondary uppercase font-semibold">
                    {t('book.liveDossier')}
                  </span>
                  <h3 className="font-nexa text-lg font-bold text-on-surface mt-1">
                    {selectedConsultDateObj?.fullLocalized} @ <span dir="ltr">{selectedTime}</span>
                  </h3>
                  <span className="text-xs text-on-surface-variant font-mono">
                    {consultDuration === '30' ? t('book.mins30') : t('book.mins60')} &bull; {selectedTz}
                  </span>
                </div>

                <form onSubmit={handleConsultSubmit} noValidate className="flex flex-col gap-3.5">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="consult-name" className="text-xs font-semibold text-on-surface">
                      {t('book.nameLabel')}
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      required
                      aria-required="true"
                      value={consultName}
                      onChange={(e) => setConsultName(e.target.value)}
                      placeholder={t('book.namePlaceholder')}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="consult-email" className="text-xs font-semibold text-on-surface">
                      {t('book.emailLabel')}
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      required
                      aria-required="true"
                      dir="ltr"
                      value={consultEmail}
                      onChange={(e) => setConsultEmail(e.target.value)}
                      placeholder={t('book.emailPlaceholder')}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="consult-company" className="text-xs font-semibold text-on-surface">
                      {t('book.companyLabel')}
                    </label>
                    <input
                      id="consult-company"
                      type="text"
                      required
                      aria-required="true"
                      value={consultCompany}
                      onChange={(e) => setConsultCompany(e.target.value)}
                      placeholder={t('book.companyPlaceholder')}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="consult-agenda" className="text-xs font-semibold text-on-surface">
                      {t('book.agendaLabel')}
                    </label>
                    <textarea
                      id="consult-agenda"
                      rows={2}
                      value={consultChallenge}
                      onChange={(e) => setConsultChallenge(e.target.value)}
                      placeholder={t('book.agendaPlaceholder')}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  {consultError && (
                    <div
                      role="alert"
                      className="px-4 py-2.5 rounded-xl bg-error/15 border border-error/40 text-error text-xs font-semibold"
                    >
                      {consultError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingConsult}
                    className="w-full mt-2 py-3.5 rounded-xl bg-primary text-on-primary font-semibold text-xs uppercase tracking-wider hover:bg-primary/90 shadow-[0_0_24px_rgba(160,120,255,0.4)] transition-all disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {isSubmittingConsult ? t('book.submitting') : t('book.confirmConsult')}
                  </button>

                  <div className="pt-2 text-center">
                    <span className="text-[11px] text-on-surface-variant font-mono block mb-2">{t('book.reachDirect')}</span>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-all"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>{t('book.instantChat')} <span dir="ltr">{WHATSAPP_NUMBER}</span></span>
                    </a>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Proof & Exploration Strip — Converts hesitant visitors instead of bouncing */}
          <div className="p-6 rounded-3xl bg-surface-container-low/75 dark:bg-surface-container-low/40 border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-nexa text-base font-bold text-on-surface">
                {isAr ? 'تريد مراجعة أعمالنا وتقييمات العملاء قبل الحجز؟' : 'Want to review production proof before booking?'}
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {isAr
                  ? 'اطّلع على الأنظمة المنفّذة في بيئة الإنتاج وتقييمات 5.0★ من القيادات التنفيذية.'
                  : 'Explore live ERP, BI, and AI case studies or read verified 5.0★ executive endorsements.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/projects"
                className="px-4 py-2 rounded-xl bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface text-xs font-semibold transition-all"
              >
                {isAr ? 'استعراض المشاريع' : 'View Case Studies'}
              </Link>
              <Link
                href="/reviews"
                className="px-4 py-2 rounded-xl bg-surface-container-high hover:bg-secondary hover:text-on-secondary text-on-surface text-xs font-semibold transition-all"
              >
                {isAr ? 'تقييمات العملاء (5.0★)' : 'Client Reviews (5.0★)'}
              </Link>
              <Link
                href="/pricing"
                className="px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface text-xs font-semibold transition-all"
              >
                {isAr ? 'مقارنة الأسعار' : 'Compare Pricing'}
              </Link>
            </div>
          </div>

        </div>
      </main>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmedBooking(null)}
              className="fixed inset-0 bg-background/80 backdrop-blur-md"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-confirmed-title"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-3xl bg-surface-container-low/95 border border-primary/40 p-6 sm:p-8 shadow-2xl z-10 flex flex-col gap-5 text-center"
            >
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                aria-label={t('book.closeWindow')}
                className="absolute top-4 end-4 p-1.5 rounded-xl bg-surface-container-high text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-14 h-14 rounded-full bg-secondary/15 text-secondary flex items-center justify-center mx-auto border border-secondary/30 shadow-[0_0_20px_rgba(123,208,255,0.3)]">
                <span className="material-symbols-outlined text-3xl" aria-hidden="true">check_circle</span>
              </div>

              <div>
                <span className="text-xs font-mono text-secondary uppercase font-semibold">
                  {t('book.confirmedBadge')} <span dir="ltr">{confirmedBooking.id}</span>
                </span>
                <h3 id="booking-confirmed-title" className="font-display-xl text-2xl font-bold text-on-surface mt-1">
                  {confirmedBooking.itemName}
                </h3>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/20 text-xs space-y-2 text-start font-mono">
                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">{t('book.confTypeLabel')}</span>
                  <strong className="text-on-surface">
                    {confirmedBooking.type === 'package' ? t('book.confTypePackage') : t('book.confTypeConsult')}
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">{t('book.confDateLabel')}</span>
                  <strong className="text-on-surface">{confirmedBooking.dateDisplay}</strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">{t('book.confTimeLabel')}</span>
                  <strong className="text-on-surface" dir="ltr">{confirmedBooking.timeDisplay}</strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">{t('book.confRecipientLabel')}</span>
                  <strong className="text-secondary" dir="ltr">{confirmedBooking.email}</strong>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-outline-variant/15">
                  <span className="text-on-surface-variant">{t('book.confMeetLabel')}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyLink(confirmedBooking.meetLink)}
                    className="inline-flex items-center gap-1.5 text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? t('book.copiedLink') : t('book.copyMeetLink')}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                {confirmedBooking.dateIso && (
                  <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className="inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-secondary/15 hover:bg-secondary/25 text-secondary border border-secondary/30 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{t('book.downloadIcs')}</span>
                  </button>
                )}

                {confirmedBooking.channel === 'google-meet' && confirmedBooking.dateIso && (
                  <a
                    href={confirmedBooking.meetLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs font-semibold transition-all"
                  >
                    <Video className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>{t('book.openMeetNow')}</span>
                  </a>
                )}

                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Booking ${confirmedBooking.id}: ${confirmedBooking.itemName} (${confirmedBooking.dateDisplay} - ${confirmedBooking.timeDisplay})`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{t('book.confirmWhatsApp')}</span>
                </a>

                <a
                  href="/my-bookings"
                  className="py-3 rounded-xl bg-primary text-on-primary text-xs font-semibold hover:bg-primary/90 shadow-md transition-all"
                >
                  {t('book.viewPortal')}
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmedBooking(null)}
                  className="py-2 text-xs text-on-surface-variant hover:text-on-surface"
                >
                  {t('book.closeWindow')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <WhatsAppFloatingButton />
      <SiteFooter />
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <BookPageContent />
    </Suspense>
  );
}
