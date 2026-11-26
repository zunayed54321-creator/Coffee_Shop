import {useState, type FormEvent} from 'react';
import {ArrowLeft, Calendar, Check, Clock, MapPin, Phone, Users} from 'lucide-react';
import {
  RESERVATION_TIME_SLOTS,
  SEATING_PREFERENCES,
  type SeatingPreference,
} from '../data/cafeData';
import {BrandLogo} from './CafeIcons';

interface ReservationPageProps {
  onNavigateHome: () => void;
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

export function ReservationPage({onNavigateHome}: ReservationPageProps) {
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
    <div className="flex min-h-screen flex-col bg-[#FAF7F3] text-[#1A1A1A]">
      {/* Minimal Top Bar matching MenuPage: Arrow Back Button on Left, Brand Logo on Right */}
      <header className="border-b border-[#EAE4DC] bg-[#FAF7F3]">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4">
          <button
            type="button"
            onClick={onNavigateHome}
            aria-label="Back to Home"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1A1A1A] transition-colors duration-150 hover:bg-[#EFE8DE] hover:text-[#9E7B56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56]"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            aria-label="THE Mornings & Mugs CAFE — Return to Home"
            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7B56]"
          >
            <BrandLogo variant="dark" className="w-[106px] sm:w-[122px]" />
          </button>
        </div>
      </header>

      {/* Main Cream-White Reservation Content */}
      <main className="mx-auto flex w-full max-w-[1040px] flex-1 flex-col justify-center px-6 py-10 sm:py-14">
        <div className="text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#9E7B56] uppercase">
            Table Reservations
          </p>
          <h1 className="mt-2 font-serif text-[42px] leading-[1.08] font-light tracking-[0.01em] text-[#1A1A1A] sm:text-[52px]">
            Book a Table
          </h1>
          <p className="mx-auto mt-2.5 max-w-lg font-sans text-[13.5px] leading-relaxed text-[#6B6560]">
            Reserve your favorite sunlit corner for morning espresso, fresh pastries, or unhurried brunch.
          </p>
        </div>

        <div className="mt-8 rounded-[6px] border border-[#EAE4DC] bg-white p-6 sm:p-9">
          {confirmation ? (
            /* Confirmation Summary View */
            <div className="mx-auto max-w-xl py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF7F3] text-[#9E7B56]">
                <Check className="h-6 w-6" strokeWidth={2} />
              </div>

              <p className="mt-4 font-sans text-[11px] font-semibold tracking-[0.2em] text-[#9E7B56] uppercase">
                Table Reserved
              </p>
              <h2 className="mt-1.5 font-serif text-[34px] leading-tight font-light text-[#1A1A1A] sm:text-[38px]">
                We Look Forward to Welcoming You
              </h2>
              <p className="mt-2 font-sans text-[13px] text-[#6B6560]">
                Confirmation reference{' '}
                <span className="font-semibold text-[#1A1A1A] tabular-nums">{confirmation.code}</span>{' '}
                has been prepared for {confirmation.name}.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 border-y border-[#EAE4DC] py-5 text-left font-sans text-[13px] sm:grid-cols-2">
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B6560]">Date</span>
                  <span className="font-medium text-[#1A1A1A]">
                    {formatReadableDate(confirmation.date)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B6560]">Time</span>
                  <span className="font-medium text-[#1A1A1A] tabular-nums">
                    {confirmation.time}
                  </span>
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

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer rounded-[4px] border border-[#EAE4DC] px-6 py-3 font-sans text-[11.5px] font-medium tracking-[0.14em] text-[#1A1A1A] uppercase transition-colors hover:bg-[#FAF7F3]"
                >
                  Book Another Table
                </button>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="cursor-pointer rounded-[4px] bg-[#D2AC7E] px-7 py-3 font-sans text-[11.5px] font-semibold tracking-[0.18em] text-[#1A1A1A] uppercase transition-colors hover:bg-[#C29967]"
                >
                  Back to Home
                </button>
              </div>
            </div>
          ) : (
            /* Two-Column Reservation Form */
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-x-10">
                {/* Left Column: Date, Guests, Time, Seating */}
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="page-res-date"
                        className="flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#9E7B56]" />
                        Date
                      </label>
                      <input
                        id="page-res-date"
                        type="date"
                        min={getTodayDate()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-[#FAF7F3]/50 px-3.5 py-2.5 font-sans text-[13px] text-[#1A1A1A] focus:border-[#9E7B56] focus:bg-white focus:outline-none"
                      />
                      {errors.date && (
                        <p className="mt-1 font-sans text-[11px] text-red-700">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="page-res-guests"
                        className="flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                      >
                        <Users className="h-3.5 w-3.5 text-[#9E7B56]" />
                        Guests
                      </label>
                      <select
                        id="page-res-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-[#FAF7F3]/50 px-3.5 py-2.5 font-sans text-[13px] text-[#1A1A1A] focus:border-[#9E7B56] focus:bg-white focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                          <option key={count} value={count}>
                            {count} {count === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase">
                      <Clock className="h-3.5 w-3.5 text-[#9E7B56]" />
                      Preferred Time
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2.5">
                      {RESERVATION_TIME_SLOTS.map((slot) => {
                        const active = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`cursor-pointer whitespace-nowrap rounded-[4px] border py-2.5 font-sans text-[12px] font-medium tabular-nums transition-colors duration-150 ${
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

                  <div>
                    <span className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase">
                      Seating Area
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2.5 lg:grid-cols-3">
                      {SEATING_PREFERENCES.map((option) => {
                        const active = seating === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSeating(option)}
                            className={`cursor-pointer whitespace-nowrap rounded-[4px] border px-2.5 py-2.5 font-sans text-[11.5px] font-medium transition-colors duration-150 ${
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
                      htmlFor="page-res-name"
                      className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                    >
                      Full Name
                    </label>
                    <input
                      id="page-res-name"
                      type="text"
                      required
                      placeholder="Clara Bennett"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                      }}
                      className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-[#FAF7F3]/50 px-3.5 py-2.5 font-sans text-[13px] text-[#1A1A1A] placeholder:text-[#A8A099] focus:border-[#9E7B56] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 font-sans text-[11px] text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="page-res-email"
                        className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="page-res-email"
                        type="email"
                        required
                        placeholder="clara@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                        }}
                        className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-[#FAF7F3]/50 px-3.5 py-2.5 font-sans text-[13px] text-[#1A1A1A] placeholder:text-[#A8A099] focus:border-[#9E7B56] focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 font-sans text-[11px] text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="page-res-phone"
                        className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                      >
                        Phone <span className="font-normal text-[#6B6560] normal-case">(optional)</span>
                      </label>
                      <input
                        id="page-res-phone"
                        type="tel"
                        placeholder="(503) 555-0148"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-[4px] border border-[#DDD6CC] bg-[#FAF7F3]/50 px-3.5 py-2.5 font-sans text-[13px] text-[#1A1A1A] placeholder:text-[#A8A099] focus:border-[#9E7B56] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="page-res-notes"
                      className="block font-sans text-[11px] font-semibold tracking-[0.06em] text-[#1A1A1A] uppercase"
                    >
                      Special Requests{' '}
                      <span className="font-normal text-[#6B6560] normal-case">(optional)</span>
                    </label>
                    <textarea
                      id="page-res-notes"
                      rows={3}
                      placeholder="Window seat preference, high chair, oat milk..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full resize-none rounded-[4px] border border-[#DDD6CC] bg-[#FAF7F3]/50 px-3.5 py-2.5 font-sans text-[13px] text-[#1A1A1A] placeholder:text-[#A8A099] focus:border-[#9E7B56] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-[#EAE4DC] pt-6 sm:flex-row">
                <p className="font-sans text-[12px] text-[#6B6560]">
                  Tables are held for 15 minutes past your reservation time.
                </p>
                <button
                  type="submit"
                  className="w-full cursor-pointer whitespace-nowrap shrink-0 rounded-[4px] bg-[#D2AC7E] px-10 py-3.5 font-sans text-[11.5px] font-semibold tracking-[0.2em] text-[#1A1A1A] uppercase transition-colors duration-150 hover:bg-[#C29967] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B56] sm:w-auto"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Quiet Cafe Hours & Location Reference Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-[6px] border border-[#EAE4DC] bg-white px-6 py-5 font-sans text-[12.5px] text-[#6B6560] sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 shrink-0 text-[#9E7B56]" strokeWidth={1.6} />
            <span className="tabular-nums">Mon–Fri 7 AM–7 PM · Sat–Sun 8 AM–8 PM</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 shrink-0 text-[#9E7B56]" strokeWidth={1.6} />
            <span>214 Mercer Street, Portland, OR 97205</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 shrink-0 text-[#9E7B56]" strokeWidth={1.6} />
            <span className="tabular-nums">(503) 555-0194</span>
          </div>
        </div>
      </main>

      {/* Quiet Cream-White Footer */}
      <footer className="border-t border-[#EAE4DC] bg-white py-8">
        <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <button
            type="button"
            onClick={onNavigateHome}
            className="cursor-pointer font-sans text-[12px] text-[#6B6560] transition-colors hover:text-[#1A1A1A]"
          >
            &larr; Return to Landing Page
          </button>
          <p className="font-sans text-[11.5px] text-[#6B6560]">
            &copy; {new Date().getFullYear()} THE Mornings &amp; Mugs CAFE
          </p>
        </div>
      </footer>
    </div>
  );
}
