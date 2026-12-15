import { describe, expect, it } from 'vitest';
import { buildMonthMatrix, buildWeekMatrix, eventsOnDay, layoutWeekEvents } from '../src/calendar';

describe('calendar grid', () => {
  it('builds a Monday-start month matrix in UTC', () => {
    const weeks = buildMonthMatrix(2026, 1, 1);
    expect(weeks[0]![0]!.date).toBe('2025-12-29');
    expect(weeks.flat().filter((c) => c.inMonth)).toHaveLength(31);
    expect(weeks.every((w) => w.length === 7)).toBe(true);
  });

  it('spans multi-day events across days', () => {
    const events = [{ id: 'e1', title: 'Retreat', start: '2026-01-05', end: '2026-01-07' }];
    expect(eventsOnDay(events, '2026-01-06')).toHaveLength(1);
    expect(eventsOnDay(events, '2026-01-08')).toHaveLength(0);
    const week = layoutWeekEvents(events, '2026-01-05');
    expect(week['2026-01-07']).toHaveLength(1);
    expect(buildWeekMatrix('2026-01-08')[0]!.date).toBe('2026-01-05');
  });
});
