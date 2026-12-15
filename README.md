# ui-calendar-grid

Timezone-safe UTC calendar matrix builder for month/week/agenda views with multi-day event expansion. Built with TypeScript for design systems, layouts, charts, and UI interaction, it runs locally in the browser and its test suite is fully testable offline.

## Problem

Local Date arithmetic breaks calendars across DST. This builder does all date math in UTC epoch days — deterministic in every timezone — and expands multi-day events onto each covered day.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { buildMonthMatrix, layoutWeekEvents } from 'ui-calendar-grid';

const weeks = buildMonthMatrix(2026, 1, 1);
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Matrix cells carry ISO date, day number, and in-month flag; weeks start on a configurable weekday and trailing all-outside weeks are trimmed. Event helpers clamp spanning events to the requested window days.

## Usage

```ts
import { agendaByDay } from 'ui-calendar-grid';

console.log(agendaByDay(events, '2026-01-05', 7));
```

## License

Apache-2.0. See [LICENSE](LICENSE).
