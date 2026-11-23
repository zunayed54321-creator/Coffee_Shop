import {useEffect, useRef, useState, type FormEvent} from 'react';
import {Calendar, Check, Clock, Users, X} from 'lucide-react';
import {
  RESERVATION_TIME_SLOTS,
  SEATING_PREFERENCES,
  type SeatingPreference,
} from '../data/cafeData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ReservationConfirmation {
  code: string;
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seating: SeatingPreference;
  notes: string;
}

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

function formatReadableDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const parsed = new Date(year, month - 1, day);
  return parsed.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function ReservationModal({isOpen, onClose}: ReservationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getDefaultDate);
  const [time, setTime] = useState(RESERVATION_TIME_SLOTS[1]);
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState<SeatingPreference>('Window Table');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{name?: string; email?: string; date?: string}>({});
  const [confirmation, setConfirmation] = useState<ReservationConfirmation | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const nextErrors: {name?: string; email?: string; date?: string} = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!date || date < getTodayDate()) {
      nextErrors.date = 'Please choose today or a future date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const code = `MM-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      code,
      name: name.trim(),
      email: email.trim(),
      date,
      time,
      guests,
      seating,
      notes: notes.trim(),
    });
  };

  const handleReset = () => {
    setConfirmation(null);
    setName('');
    setEmail('');
    setPhone('');
    setDate(getDefaultDate());
    setTime(RESERVATION_TIME_SLOTS[1]);
    setGuests(2);
    setSeating('Window Table');
    setNotes('');
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[6px] bg-white p-6 shadow-2xl md:max-h-none md:max-w-[780px] md:overflow-visible md:px-9 md:py-7 lg:max-w-[840px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation dialog"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#6B6560] transition-colors hover:bg-[#FAF7F3] hover:text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-[#9E7B56] md:top-5 md:right-5"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmation ? (
          /* Booking Confirmation State */
          <div className="mx-auto max-w-xl py-2 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF7F3] text-[#9E7B56]">
              <Check className="h-5 w-5" strokeWidth={2} />
            </div>

            <p className="mt-3 font-sans text-[11px] font-semibold tracking-[0.2em] text-[#9E7B56] uppercase">
              Table Reserved
            </p>
            <h2
              id="reservation-modal-title"
              className="mt-1 font-serif text-[32px] leading-tight font-light text-[#1A1A1A] md:text-[36px]"
            >
              We Look Forward to Welcoming You
            </h2>
            <p className="mt-1.5 font-sans text-[13px] text-[#6B6560]">
              Confirmation reference{' '}
              <span className="font-semibold text-[#1A1A1A] tabular-nums">{confirmation.code}</span>{' '}
              has been prepared for {confirmation.name}.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 border-y border-[#EAE4DC] py-4 text-left font-sans text-[13px] sm:grid-cols-2">
              <div className="flex justify-between gap-4">
                <span className="text-[#6B6560]">Date</span>
                <span className="font-medium text-[#1A1A1A]">
                  {formatReadableDate(confirmation.date)}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6B6560]">Time</span>
                <span className="font-medium text-[#1A1A1A] tabular-nums">{confirmation.time}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6B6560]">Party Size</span>
                <span className="font-medium text-[#1A1A1A] tabular-nums">
                  {confirmation.guests} {confirmation.guests === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6B6560]">Seating</span>
                <span className="font-medium text-[#1A1A1A]">{confirmation.seating}</span>
              </div>
              <div className="flex justify-between gap-4 sm:col-span-2">
                <span className="text-[#6B6560]">Contact</span>
                <span className="truncate font-medium text-[#1A1A1A]">{confirmation.email}</span>
              </div>
              {confirmation.notes && (
                <div className="flex justify-between gap-4 sm:col-span-2">
                  <span className="text-[#6B6560]">Notes</span>
                  <span className="text-right text-[#1A1A1A]">{confirmation.notes}</span>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer rounded-[4px] border border-[#EAE4DC] px-6 py-2.5 font-sans text-[11.5px] font-medium tracking-[0.14em] text-[#1A1A1A] uppercase transition-colors hover:bg-[#FAF7F3]"
              >
                Book Another Table
              </button>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-[4px] bg-[#D2AC7E] px-7 py-2.5 font-sans text-[11.5px] font-semibold tracking-[0.18em] text-[#1A1A1A] uppercase transition-colors hover:bg-[#C29967]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Wide Single-Viewport Reservation Form */
          <div>
            <div className="pr-8">
              <p className="font-sans text-[10.5px] font-semibold tracking-[0.2em] text-[#9E7B56] uppercase">
                THE Mornings &amp; Mugs CAFE
              </p>
              <div className="mt-0.5 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <h2
                  id="reservation-modal-title"
                  className="font-serif text-[32px] leading-tight font-light text-[#1A1A1A] md:text-[36px]"
                >
                  Book a Table
                </h2>
                <p className="font-sans text-[12.5px] text-[#6B6560]">
                  Reserve your favorite corner for morning coffee, pastries, or relaxed brunch.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-8">
                {/* Left Column: Date, Party, Time, Seating */}
                <div className="space-y-4">
                  {/* Date & Guests Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#9E7B56]" />
                        Date
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={getTodayDate()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-white px-3 py-2 font-sans text-[12.5px] text-[#1A1A1A] focus:border-[#9E7B56] focus:outline-none"
                      />
                      {errors.date && (
                        <p className="mt-1 font-sans text-[11px] text-red-700">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                      >
                        <Users className="h-3.5 w-3.5 text-[#9E7B56]" />
                        Guests
                      </label>
                      <select
                        id="res-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-white px-3 py-2 font-sans text-[12.5px] text-[#1A1A1A] focus:border-[#9E7B56] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                          <option key={count} value={count}>
                            {count} {count === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <span className="flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase">
                      <Clock className="h-3.5 w-3.5 text-[#9E7B56]" />
                      Preferred Time
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {RESERVATION_TIME_SLOTS.map((slot) => {
                        const active = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`cursor-pointer whitespace-nowrap rounded-[4px] border py-2 font-sans text-[11.5px] font-medium tabular-nums transition-colors duration-150 ${
                              active
                                ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                                : 'border-[#DDD6CC] bg-white text-[#1A1A1A] hover:border-[#9E7B56] hover:bg-[#FAF7F3]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Seating Preference */}
                  <div>
                    <span className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase">
                      Seating Area
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {SEATING_PREFERENCES.map((option) => {
                        const active = seating === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSeating(option)}
                            className={`cursor-pointer whitespace-nowrap rounded-[4px] border px-2 py-2 font-sans text-[11px] font-medium transition-colors duration-150 ${
                              active
                                ? 'border-[#9E7B56] bg-[#FAF7F3] text-[#1A1A1A]'
                                : 'border-[#DDD6CC] bg-white text-[#6B6560] hover:border-[#9E7B56] hover:text-[#1A1A1A]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Column: Guest Contact Details */}
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                    >
                      Full Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="res-name"
                      type="text"
                      required
                      placeholder="Clara Bennett"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                      }}
                      className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-white px-3.5 py-2 font-sans text-[12.5px] text-[#1A1A1A] placeholder:text-[#A8A099] focus:border-[#9E7B56] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 font-sans text-[11px] text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-email"
                        className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        required
                        placeholder="clara@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                        }}
                        className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-white px-3 py-2 font-sans text-[12.5px] text-[#1A1A1A] placeholder:text-[#A8A099] focus:border-[#9E7B56] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 font-sans text-[11px] text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                      >
                        Phone <span className="font-normal text-[#6B6560] normal-case">(optional)</span>
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        placeholder="(503) 555-0148"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-white px-3 py-2 font-sans text-[12.5px] text-[#1A1A1A] placeholder:text-[#A8A099] focus:border-[#9E7B56] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                    >
                      Special Requests{' '}
                      <span className="font-normal text-[#6B6560] normal-case">(optional)</span>
                    </label>
                    <textarea
                      id="res-notes"
                      rows={2}
                      placeholder="Window seat preference, high chair, oat milk..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full resize-none rounded-[4px] border border-[#DDD6CC] bg-white px-3.5 py-2 font-sans text-[12.5px] text-[#1A1A1A] placeholder:text-[#A8A099] focus:border-[#9E7B56] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Compact Footer Bar */}
              <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-[#EAE4DC] pt-4 sm:flex-row">
                <p className="font-sans text-[11.5px] text-[#6B6560]">
                  Tables are held for 15 minutes past reservation time.
                </p>
                <button
                  type="submit"
                  className="w-full cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] bg-[#D2AC7E] px-9 py-3 font-sans text-[11.5px] font-semibold tracking-[0.2em] text-[#1A1A1A] uppercase transition-colors duration-150 hover:bg-[#C29967] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56] sm:w-auto"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
