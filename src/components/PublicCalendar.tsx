"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { CalendarEvent } from "@/lib/calendar";
import {
  displayEventTitle,
  isBusyEvent,
  isPublicRecurringEvent,
  monthBounds,
  shiftMonth,
} from "@/lib/calendar";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function eventsOnDate(events: CalendarEvent[], iso: string) {
  return events.filter((event) => event.date === iso);
}

function formatLongDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

type Props = {
  initialYear: number;
  initialMonthIndex0: number;
  initialEvents: CalendarEvent[];
  site: "idj" | "kroniklylate";
};

export function PublicCalendar({
  initialYear,
  initialMonthIndex0,
  initialEvents,
  site,
}: Props) {
  const [year, setYear] = useState(initialYear);
  const [monthIndex0, setMonthIndex0] = useState(initialMonthIndex0);
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [selected, setSelected] = useState<string | null>(
    initialEvents[0]?.date ?? null,
  );
  const [loading, setLoading] = useState(false);
  const todayIso = useSyncExternalStore(
    () => () => {},
    () => {
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    },
    () => null,
  );
  const [error, setError] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);
  const visibleMonthRef = useRef({ year: initialYear, monthIndex0: initialMonthIndex0 });

  const { from, to } = monthBounds(year, monthIndex0);
  const monthLabel = new Date(year, monthIndex0, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const cells = useMemo(() => {
    const first = new Date(year, monthIndex0, 1);
    const pad = first.getDay();
    const last = new Date(year, monthIndex0 + 1, 0).getDate();
    const out: (string | null)[] = Array.from({ length: pad }, () => null);
    for (let day = 1; day <= last; day += 1) {
      const iso = `${year}-${String(monthIndex0 + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      out.push(iso);
    }
    while (out.length % 7) out.push(null);
    return out;
  }, [year, monthIndex0]);

  const selectedEvents = selected ? eventsOnDate(events, selected) : [];
  const dayIsBooked = selectedEvents.some(isBusyEvent);
  const upcoming = events.filter((event) => event.date >= from);

  useEffect(() => {
    if (initialEvents.length > 0) return;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const requestId = ++requestIdRef.current;
    const requestedYear = initialYear;
    const requestedMonth = initialMonthIndex0;
    const bounds = monthBounds(requestedYear, requestedMonth);

    void (async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/calendar?from=${bounds.from}&to=${bounds.to}&site=${site}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("Could not load this month");
        const body = (await res.json()) as { events?: CalendarEvent[] };
        if (controller.signal.aborted || requestId !== requestIdRef.current) return;
        if (
          visibleMonthRef.current.year !== requestedYear ||
          visibleMonthRef.current.monthIndex0 !== requestedMonth
        ) {
          return;
        }
        const next = body.events || [];
        setEvents(next);
        setSelected(next[0]?.date ?? null);
        setError(null);
      } catch (err: unknown) {
        if (controller.signal.aborted || requestId !== requestIdRef.current) return;
        setError(err instanceof Error ? err.message : "Could not load this month");
      } finally {
        if (!controller.signal.aborted && requestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    })();

    return () => {
      controller.abort();
    };
  }, [initialEvents.length, initialYear, initialMonthIndex0, site]);

  async function go(delta: number) {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const requestId = ++requestIdRef.current;

    const next = shiftMonth(year, monthIndex0, delta);
    const bounds = monthBounds(next.year, next.monthIndex0);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/calendar?from=${bounds.from}&to=${bounds.to}&site=${site}`,
        { signal: controller.signal },
      );
      if (!res.ok) throw new Error("Could not load this month");
      const body = (await res.json()) as { events?: CalendarEvent[] };
      if (controller.signal.aborted || requestId !== requestIdRef.current) return;
      visibleMonthRef.current = { year: next.year, monthIndex0: next.monthIndex0 };
      setYear(next.year);
      setMonthIndex0(next.monthIndex0);
      setEvents(body.events || []);
      setSelected(body.events?.[0]?.date ?? null);
    } catch (err: unknown) {
      if (controller.signal.aborted || requestId !== requestIdRef.current) return;
      setError(err instanceof Error ? err.message : "Could not load this month");
    } finally {
      if (!controller.signal.aborted && requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }

  function selectDay(iso: string) {
    setSelected(iso);
    window.requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="glass-panel calendar-panel px-0 py-3 min-[360px]:px-0.5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3 px-2 sm:px-0">
          <button
            type="button"
            onClick={() => go(-1)}
            className="btn btn-ghost btn-press-only px-3 text-sm"
            disabled={loading}
          >
            {"\u2190"} Prev
          </button>
          <h2 className="font-display text-2xl font-semibold text-navy-900">
            {monthLabel}
          </h2>
          <button
            type="button"
            onClick={() => go(1)}
            className="btn btn-ghost btn-press-only px-3 text-sm"
            disabled={loading}
          >
            Next {"\u2192"}
          </button>
        </div>
        {error && <p className="mb-3 px-2 text-base text-red-700 sm:px-0">{error}</p>}
        <div className="grid grid-cols-7 gap-0.5 text-center text-xs font-semibold tracking-wide text-slate-500 uppercase sm:gap-1">
          {WEEKDAYS.map((day) => (
            <div key={day} className="py-2">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
          {cells.map((iso, index) => {
            if (!iso) {
              return <div key={`empty-${index}`} className="min-h-[44px] sm:min-h-[4.5rem]" />;
            }
            const dayEvents = eventsOnDate(events, iso);
            const isSelected = selected === iso;
            const dayNum = Number(iso.slice(-2));
            const isToday = todayIso === iso;
            return (
              <button
                key={iso}
                type="button"
                onClick={() => selectDay(iso)}
                aria-current={isToday ? "date" : undefined}
                className={`press-feedback min-h-[44px] rounded-lg border p-1 text-left sm:min-h-[4.5rem] sm:p-1.5 ${
                  isToday ? "calendar-today" : ""
                } ${
                  isSelected
                    ? "border-gold-500 bg-gold-400/20"
                    : dayEvents.length
                      ? "border-gold-400/55 bg-navy-950 hover:border-gold-400"
                      : "border-border-ui/70 bg-navy-950/45 hover:border-border-ui hover:bg-navy-900/70"
                }`}
              >
                <div className="text-sm font-semibold text-navy-900">{dayNum}</div>
                {dayEvents.slice(0, 2).map((event) => (
                  <div
                    key={event.id}
                    className={`mt-1 truncate rounded px-1 py-0.5 text-xs leading-tight ${
                      isBusyEvent(event)
                        ? "border border-gold-400/40 bg-navy-900 text-gold-300"
                        : "border border-gold-400/25 bg-navy-900/90 text-gold-300"
                    }`}
                  >
                    {displayEventTitle(event)}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <div className="text-xs text-slate-500">
                    +{dayEvents.length - 2}
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-3 px-2 text-xs text-slate-500 sm:px-0">
          {loading ? "Loading\u2026" : `${from} \u2013 ${to}`}
        </p>
      </div>

      <div className="space-y-4">
        <div
          ref={detailRef}
          id="calendar-day-detail"
          className="glass-panel scroll-mt-28 p-5 sm:p-6"
        >
          <p className="text-xs font-semibold tracking-widest text-gold-on-dark uppercase">
            {selected ? formatLongDate(selected) : "Select a day"}
          </p>
          {selectedEvents.length === 0 ? (
            <p className="mt-3 text-base text-slate-600">No events listed this day.</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {selectedEvents.map((event) => (
                <li key={event.id}>
                  <EventCard event={event} dayIsBooked={dayIsBooked} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="glass-panel p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-widest text-gold-on-dark uppercase">
            Upcoming
          </p>
          {upcoming.length === 0 ? (
            <p className="mt-3 text-base text-slate-600">
              Nothing listed yet this month.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {upcoming.slice(0, 8).map((event) => (
                <li key={event.id}>
                  <button
                    type="button"
                    onClick={() => selectDay(event.date)}
                    className="min-h-11 w-full rounded-md px-1 py-2 text-left"
                  >
                    <p className="text-base font-semibold text-navy-900">
                      {displayEventTitle(event)}
                    </p>
                    <p className="text-xs text-slate-600">
                      {formatLongDate(event.date)}
                      {!isBusyEvent(event) && event.start_time
                        ? ` \u00b7 ${event.start_time}`
                        : ""}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function EventCard({
  event,
  dayIsBooked,
}: {
  event: CalendarEvent;
  dayIsBooked: boolean;
}) {
  if (isBusyEvent(event)) {
    return (
      <article>
        <p className="text-xs font-semibold tracking-wide text-gold-on-dark uppercase">
          Booked
        </p>
        <h3 className="mt-1 scroll-mt-28 font-display text-xl font-semibold text-navy-900">
          Booked
        </h3>
        <p className="mt-2 text-base leading-relaxed text-slate-600">
          This date is unavailable for new bookings.
        </p>
      </article>
    );
  }

  const showAvailabilityNote =
    isPublicRecurringEvent(event) && !dayIsBooked;

  return (
    <article>
      <p className="text-xs font-semibold tracking-wide text-gold-on-dark uppercase">
        {event.event_type_label}
        {event.recurring ? " \u00b7 weekly" : ""}
      </p>
      <h3 className="mt-1 scroll-mt-28 font-display text-xl font-semibold text-navy-900">
        {event.title}
      </h3>
      {(event.start_time || event.end_time) && (
        <p className="mt-1 text-base text-navy-800">
          {event.start_time || "TBD"}
          {event.end_time ? ` \u2013 ${event.end_time}` : ""}
        </p>
      )}
      {event.venue_name && (
        <p className="mt-1 text-base text-slate-700">
          {event.venue_name}
          {event.venue_address ? ` \u2014 ${event.venue_address}` : ""}
        </p>
      )}
      {event.blurb && (
        <p className="mt-2 text-base leading-relaxed text-slate-600">{event.blurb}</p>
      )}
      {showAvailabilityNote && (
        <p className="mt-3 rounded-lg border border-gold-400/30 bg-navy-950/80 px-3 py-2 text-base text-gold-300">
          I DJ Events is still available for events this night.
        </p>
      )}
    </article>
  );
}
