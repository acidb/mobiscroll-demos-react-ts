To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/disabled-invalid-values#).

## Demo description

Enforcing validation is essential to a great UX. First make sure to have the [min & max values right](https://demo.mobiscroll.com/react/datetime/min-max-restrictions#) and then work your way through disabled values.

Depending on your situation, you have two options:
- **Set invalid** - set the invalids through the `invalid` option.
- **Set valid** - set the valids through the `valid` option.

Both the `invalid` and `valid` options support the following:

- **Exact dates** - Passing exact values like: `'2020-05-20'` will disable/enable the specific day
- **Date ranges** - Passing `start` and `end` value pairs will disable/enable specific days and/or times that fall into that range
- **Recurring dates** - Passing recurrence rules as objects or in RRULE string format will be parsed. For [more information on recurrence check out the rule generator](https://demo.mobiscroll.com/react/datetime/recurring-values#)

Exact dates and the start/end pairs can be passed as [JS date objects, ISO date strings or Moment.js objects](https://demo.mobiscroll.com/react/datetime/date-object-ISO-8601-moment#).
Having invalids set up correctly not just enhances the UX, but improves performance.

## Implementation instructions

- Use a datepicker with `controls: ['date']` and `display: 'inline'`. `['date']` shows a month, a day, and a year wheel.
- List the dates that cannot be selected in the `invalid` option. Everything else stays selectable. The demo uses `invalid` only, with all of the following entries in one array.
- **Two single days:** two days before and two days after today, as `'YYYY-MM-DD'` date strings.
- **Weekends:** a recurring rule, `{ recurring: { repeat: 'weekly', weekDays: 'SA,SU' } }`.
- **Holidays:** December 24 and December 31 as yearly rules, `{ recurring: { repeat: 'yearly', day: 24, month: 12 } }` and `{ recurring: { repeat: 'yearly', day: 31, month: 12 } }`.
- **First and last day of every month:** `{ recurring: { repeat: 'monthly', day: 1 } }` and `{ recurring: { repeat: 'monthly', day: -1 } }` — a negative `day` counts back from the end of the month.
- **Two date ranges:** `{ start, end }` objects with `'YYYY-MM-DD'` strings, from 12 to 6 days before today and from 6 to 12 days after today.
- Dates covered by `invalid` render disabled and cannot be selected.
- To change the dates later, change the `invalid` option: set it to a new array.
- **Also possible, not in this demo: `valid`.** It takes the same entries as `invalid`, but only the listed dates/times are selectable, e.g. weekdays (`{ recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`). Set only one of `invalid` and `valid` at a time. If you change from one to the other later, set the other to `undefined`.
- **Also possible, not in this demo: times.** Set `controls` to `['time']` (time wheels) or `['timegrid']` (a grid of times). Add exact times to `invalid`/`valid` as `{ start: time, end: time, recurring: { repeat: 'daily' } }` entries, with the same time (such as `'11:30'`) for both, and time ranges as `{ start, end, recurring: { repeat: 'daily' } }` entries, such as from `'13:00'` to `'14:00'`.
- **Also possible, not in this demo: dates with times.** Set `controls` to `['datetime']`, and use full ISO 8601 datetime strings (such as `'2027-03-10T09:00'`) in `{ start, end }` objects with no `recurring`: the same string twice for one exact time, two different ones for a range. The daily times above work here too.

## What this demo shows

- Shows a wheel-style inline date picker with disabled values. It shows several ways to disable dates together.
- **Inline date picker** The example embeds the picker directly in the page without an input by using inline display mode.
- **Date selection** Separate scrollable wheels let users select the month, day, and year. The selected values appear in a central selection area, with the neighboring values above and below them.
- **Disabled values** Disabled dates are pale on the day wheel and cannot be selected: when a wheel stops on one, the picker moves on to a date that can be selected. They are two single days (two days before and two days after today), the weekends, December 24 and 31, the first and last day of every month, and two date ranges (from 12 to 6 days before today, and from 6 to 12 days after today).
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, including dates in other months or years.

## Best for

- **Appointment booking** Prevent customers from selecting dates when a business is closed, fully booked, or unavailable.
- **Employee leave requests** Block weekends, company holidays, and dates outside an allowed request period.
- **Travel and accommodation booking** Disable sold-out dates, unavailable arrival dates, or maintenance periods.
- **Delivery scheduling** Exclude non-delivery days, public holidays, and dates when capacity is unavailable.
- **Course and event registration** Restrict selection to scheduled session dates and disable dates after registration closes.
