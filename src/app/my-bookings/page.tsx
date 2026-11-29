'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/navigation/SiteFooter';
import { useReservations } from '@/lib/hooks';
import { saveReservation } from '@/lib/data-store';
import { BookingReservation } from '@/data/seedReservations';
import { useLanguage } from '@/context/LanguageContext';

export default function MyBookingsPage() {
  const { language, t } = useLanguage();
  const { reservations } = useReservations();
  const [searchId, setSearchId] = useState('');
  const [rescheduleTarget, setRescheduleTarget] = useState<BookingReservation | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('02:00 PM');
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [rescheduleError, setRescheduleError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!rescheduleTarget) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRescheduleTarget(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [rescheduleTarget]);

  const getStatusLabel = (status: BookingReservation['status']) => {
    switch (status) {
      case 'confirmed':
        return t('portal.statusConfirmed');
      case 'pending':
        return t('portal.statusPending');
      case 'completed':
        return t('portal.statusCompleted');
      case 'cancelled':
        return t('portal.statusCancelled');
    }
  };

  const openReschedule = (res: BookingReservation) => {
    setRescheduleTarget(res);
    setNewDate(
      res.scheduledDate && res.scheduledDate !== 'Flexible Kickoff'
        ? res.scheduledDate
        : new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(
            new Date(Date.now() + 2 * 86400_000)
          )
    );
    setNewTime(
      res.scheduledTime && res.scheduledTime !== 'To be scheduled' ? res.scheduledTime : '11:00 AM'
    );
    setRescheduleError(null);
  };

  const filteredReservations = reservations.filter((r) => {
    if (!searchId.trim()) return true;
    return (
      r.id.toLowerCase().includes(searchId.toLowerCase()) ||
      r.clientEmail.toLowerCase().includes(searchId.toLowerCase()) ||
      r.clientName.toLowerCase().includes(searchId.toLowerCase())
    );
  });

  const activeReservations = filteredReservations.filter((r) => r.status === 'confirmed' || r.status === 'pending');
  const pastReservations = filteredReservations.filter((r) => r.status === 'completed' || r.status === 'cancelled');

  const handleReschedule = async () => {
    if (!rescheduleTarget) return;
    if (!newDate.trim() || !newTime.trim()) {
      setRescheduleError(
        language === 'ar' ? 'يرجى إدخال التاريخ والوقت الجديدين.' : 'Please enter both a target date and time slot.'
      );
      return;
    }

    setIsRescheduling(true);
    setRescheduleError(null);
    try {
      await saveReservation({
        ...rescheduleTarget,
        scheduledDate: newDate.trim(),
        scheduledTime: newTime.trim(),
      });
      setActionNotice(
        language === 'ar'
          ? `تم تسجيل إعادة الجدولة بنجاح للحجز ${rescheduleTarget.id} إلى ${newDate.trim()} @ ${newTime.trim()}.`
          : `Reschedule successfully recorded for ${rescheduleTarget.id} to ${newDate.trim()} @ ${newTime.trim()}.`
      );
      setRescheduleTarget(null);
    } catch (err: any) {
      setRescheduleError(
        err?.message || (language === 'ar' ? 'تعذر حفظ الموعد الجديد.' : 'Failed to save rescheduled time.')
      );
    } finally {
      setIsRescheduling(false);
    }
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
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              <span className="font-label-sm text-xs uppercase tracking-wider text-secondary font-bold">
                {t('portal.badge')}
              </span>
            </div>

            <h1 className="font-nexa text-3xl sm:text-5xl font-extrabold tracking-tight text-on-surface leading-tight">
              {t('portal.title')}
            </h1>
            <p className="font-body-lg text-sm sm:text-base text-on-surface-variant mt-4 leading-relaxed">
              {t('portal.subtitle')}
            </p>
          </motion.div>

          {/* Search / Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md mx-auto w-full relative"
          >
            <label htmlFor="bookings-search-input" className="sr-only">
              {t('portal.searchPlaceholder')}
            </label>
            <span className="material-symbols-outlined absolute start-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg" aria-hidden="true">
              search
            </span>
            <input
              id="bookings-search-input"
              type="text"
              placeholder={t('portal.searchPlaceholder')}
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full ps-10 pe-4 py-3 rounded-2xl bg-surface-container-low/40 backdrop-blur-2xl border border-white/20 dark:border-white/[0.08] text-xs text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
            />
          </motion.div>

          {actionNotice && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-secondary/15 border border-secondary/30 text-secondary text-xs font-mono text-center max-w-2xl mx-auto w-full"
            >
              {actionNotice}
            </motion.div>
          )}

          {/* ACTIVE CONSULTATION DOSSIER */}
          <div className="flex flex-col gap-6">
            <h2 className="font-nexa text-lg sm:text-xl font-bold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">event_available</span>
              <span>{t('portal.activeTitle')}</span>
            </h2>

            {activeReservations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeReservations.map((res) => (
                  <motion.div
                    key={res.id}
                    whileHover={{ y: -4 }}
                    className="group relative p-6 sm:p-8 rounded-3xl bg-surface-container-low/95 dark:bg-surface-container-low/40 hover:bg-surface-container-low backdrop-blur-2xl border border-outline-variant dark:border-white/[0.08] hover:border-outline shadow-sm hover:shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-300 flex flex-col justify-between gap-6"
                  >
                    {/* Top Specular Rim Light */}
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 dark:via-primary/30 to-transparent pointer-events-none rounded-t-3xl" />

                    <div className="flex flex-col gap-4">
                      {/* Top Row */}
                      <div className="flex items-center justify-between">
                        <span
                          dir="ltr"
                          className="px-3 py-1 rounded-full bg-white/40 dark:bg-surface-container-high border border-primary/30 text-primary font-mono text-xs font-bold"
                        >
                          {res.id}
                        </span>
                        <span
                          className={`px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            res.status === 'confirmed'
                              ? 'bg-secondary/20 text-secondary border border-secondary/30'
                              : 'bg-primary/20 text-primary border border-primary/30'
                          }`}
                        >
                          {getStatusLabel(res.status)}
                        </span>
                      </div>

                      {/* Item Info */}
                      <div>
                        <h3 className="font-nexa text-lg sm:text-xl font-bold text-on-surface">
                          {res.itemName}
                        </h3>
                        <p className="text-xs text-on-surface-variant font-mono mt-1">
                          {t('portal.clientLabel')} <strong className="text-on-surface">{res.clientName}</strong> ({res.company})
                        </p>
                      </div>

                      {/* Scheduled Time & Details Box */}
                      <div className="p-3.5 rounded-xl bg-surface-container-lowest/80 border border-outline-variant/20 flex flex-col gap-1 text-xs font-mono">
                        <div className="text-primary font-bold">
                          {res.scheduledDate} @ {res.scheduledTime}
                        </div>
                        <div className="text-on-surface-variant">
                          {t('portal.zoneLabel')} {res.timezone} &bull; {t('portal.amountLabel')} {res.amount}
                        </div>
                        {res.notes && (
                          <div className="text-on-surface-variant text-[11px] mt-1 pt-1 border-t border-surface-container-high">
                            {t('portal.agendaLabel')} &ldquo;{res.notes}&rdquo;
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-surface-container-high/60">
                      <a
                        href={res.meetLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary font-semibold text-xs hover:bg-primary/90 shadow-sm transition-all"
                      >
                        <span className="material-symbols-outlined text-base">video_call</span>
                        <span>{t('portal.launchMeet')}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => openReschedule(res)}
                        className="px-3.5 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        {t('portal.reschedule')}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="p-10 rounded-2xl bg-surface-container-low/40 border border-outline-variant/20 text-center">
                <span className="material-symbols-outlined text-3xl text-on-surface-variant mb-2">
                  calendar_today
                </span>
                <p className="text-sm font-semibold text-on-surface">{t('portal.noBookingsTitle')}</p>
                <p className="text-xs text-on-surface-variant mt-1">
                  {t('portal.noBookingsSubtitle')}
                </p>
                <a
                  href="/book"
                  className="mt-4 inline-block px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold"
                >
                  {t('portal.bookNew')}
                </a>
              </div>
            )}
          </div>

          {/* PAST CONSULTATION ARCHIVE */}
          {pastReservations.length > 0 && (
            <div className="flex flex-col gap-4 pt-6">
              <h3 className="font-headline-sm text-base font-bold text-on-surface-variant">
                {language === 'ar' ? 'سجل الجلسات والتعاقدات المؤرشفة' : 'Session History & Archived Engagements'}
              </h3>
              <div className="rounded-2xl bg-surface-container-low/60 border border-outline-variant/20 overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-surface-container-high/60 text-on-surface-variant uppercase text-[10px]">
                    <tr>
                      <th className="p-3.5">{language === 'ar' ? 'المعرف' : 'ID'}</th>
                      <th className="p-3.5">{language === 'ar' ? 'البند / المسار' : 'Track / Item'}</th>
                      <th className="p-3.5">{language === 'ar' ? 'التاريخ' : 'Date'}</th>
                      <th className="p-3.5">{language === 'ar' ? 'المبلغ' : 'Fee'}</th>
                      <th className="p-3.5">{language === 'ar' ? 'الحالة' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-high/40">
                    {pastReservations.map((r) => (
                      <tr key={r.id} className="hover:bg-surface-container-high/30">
                        <td className="p-3.5 text-primary font-bold">{r.id}</td>
                        <td className="p-3.5 text-on-surface">{r.itemName}</td>
                        <td className="p-3.5 text-on-surface-variant">{r.scheduledDate}</td>
                        <td className="p-3.5 text-on-surface">{r.amount}</td>
                        <td className="p-3.5 text-secondary uppercase text-[10px]">{r.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Reschedule Modal */}
      <AnimatePresence>
        {rescheduleTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRescheduleTarget(null)}
              className="fixed inset-0 bg-background/80 backdrop-blur-md"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="reschedule-modal-title"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md rounded-3xl bg-surface-container-low/95 border border-primary/40 p-6 sm:p-8 shadow-2xl z-10 flex flex-col gap-4"
            >
              <h3 id="reschedule-modal-title" className="font-display-xl text-lg font-bold text-on-surface">
                {language === 'ar' ? `إعادة جدولة الجلسة ${rescheduleTarget.id}` : `Reschedule Session ${rescheduleTarget.id}`}
              </h3>
              <p className="text-xs text-on-surface-variant">
                {language === 'ar'
                  ? 'اختر تاريخاً ووقتاً بديلاً، وسيقوم نظام التقويم بالتحقق من التوفر آلياً.'
                  : 'Select a revised date and time slot. Our automated calendar dispatcher will verify availability.'}
              </p>

              <div className="flex flex-col gap-3 pt-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="reschedule-date" className="text-xs font-semibold text-on-surface">
                    {language === 'ar' ? 'التاريخ المطلوب' : 'Target Date'}
                  </label>
                  <input
                    id="reschedule-date"
                    type="text"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="reschedule-time" className="text-xs font-semibold text-on-surface">
                    {language === 'ar' ? 'الوقت المطلوب' : 'Target Time Slot'}
                  </label>
                  <input
                    id="reschedule-time"
                    type="text"
                    dir="ltr"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {rescheduleError && (
                <div role="alert" className="px-3.5 py-2 rounded-xl bg-error/15 border border-error/40 text-error text-xs font-semibold">
                  {rescheduleError}
                </div>
              )}

              <div className="flex items-center gap-3 pt-4 border-t border-surface-container-high">
                <button
                  type="button"
                  disabled={isRescheduling}
                  onClick={handleReschedule}
                  className="flex-1 py-2.5 rounded-xl bg-primary-container text-on-primary-container font-semibold text-xs hover:bg-primary hover:text-on-primary shadow-md disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {isRescheduling
                    ? t('book.submitting')
                    : language === 'ar' ? 'تأكيد إعادة الجدولة' : 'Submit Reschedule'}
                </button>
                <button
                  type="button"
                  onClick={() => setRescheduleTarget(null)}
                  className="px-4 py-2.5 rounded-xl bg-surface-container-high text-xs text-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {t('reviewsPage.cancel')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <SiteFooter />
    </div>
  );
}

