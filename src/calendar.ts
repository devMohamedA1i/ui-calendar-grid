export interface CalendarCell {
  date: string;
  day: number;
  inMonth: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
}

const DAY_MS = 86400000;

function parseISODate(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y!, m! - 1, d!);
}

function toISODate(ms: number): string {
  const date = new Date(ms);
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function weekdayUTC(ms: number): number {
  return new Date(ms).getUTCDay();
}

export function buildMonthMatrix(year: number, month: number, weekStartsOn = 1): CalendarCell[][] {
  const first = Date.UTC(year, month - 1, 1);
  const offset = (weekdayUTC(first) - weekStartsOn + 7) % 7;
  const start = first - offset * DAY_MS;
  const weeks: CalendarCell[][] = [];
  for (let w = 0; w < 6; w++) {
    const week: CalendarCell[] = [];
    for (let d = 0; d < 7; d++) {
      const ms = start + (w * 7 + d) * DAY_MS;
      const date = new Date(ms);
      week.push({
        date: toISODate(ms),
        day: date.getUTCDate(),
        inMonth: date.getUTCMonth() === month - 1,
      });
    }
    weeks.push(week);
    const last = week[6]!;
    const lastDate = new Date(parseISODate(last.date));
    if (w >= 3 && lastDate.getUTCMonth() !== month - 1 && last.inMonth === false &&
        new Date(parseISODate(week[0]!.date)).getUTCMonth() !== month - 1) {
      break;
    }
    if (w >= 4 && !week.some((c) => c.inMonth)) break;
  }
  while (weeks.length && !weeks[weeks.length - 1]!.some((c) => c.inMonth)) weeks.pop();
  return weeks;
}

export function buildWeekMatrix(startISO: string, weekStartsOn = 1): CalendarCell[] {
  const startMs = parseISODate(startISO);
  const offset = (weekdayUTC(startMs) - weekStartsOn + 7) % 7;
  const origin = startMs - offset * DAY_MS;
  return Array.from({ length: 7 }, (_, i) => {
    const ms = origin + i * DAY_MS;
    return { date: toISODate(ms), day: new Date(ms).getUTCDate(), inMonth: true };
  });
}

export function eventsOnDay(events: CalendarEvent[], date: string): CalendarEvent[] {
  return events.filter((e) => e.start <= date && e.end >= date);
}

export function layoutWeekEvents(events: CalendarEvent[], weekStartISO: string): Record<string, CalendarEvent[]> {
  const week = buildWeekMatrix(weekStartISO);
  const out: Record<string, CalendarEvent[]> = {};
  for (const cell of week) out[cell.date] = eventsOnDay(events, cell.date);
  return out;
}

export function agendaByDay(events: CalendarEvent[], fromISO: string, days = 7): Array<{ date: string; events: CalendarEvent[] }> {
  const start = parseISODate(fromISO);
  return Array.from({ length: days }, (_, i) => {
    const date = toISODate(start + i * DAY_MS);
    return { date, events: eventsOnDay(events, date) };
  });
}
