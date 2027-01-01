To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/recurring-values#).

## Demo description

Disable recurring days, set marked or colored days with the help of the `recurring` object. Learn how to configure `daily`, `weekly`, `monthly` and `yearly` recurring dates and pass a rule in the `recurring` property under the `invalid`, `marked`, `colors` or `labels` options.

Set the rule with `repeat`, `interval`, `weekDays`, `weekStart`, `day`, `month`, `pos`, `from`, `until` and `count`. Exclude specific dates with `recurringException`, and a repeating pattern with `recurringExceptionRule`.

- **Interested in disabling dates?** [Discover how invalids work →](https://demo.mobiscroll.com/react/range/disabled-invalid-values#)

## Related demos

- [Discover how invalids work →](https://demo.mobiscroll.com/react/range/disabled-invalid-values#)

## Implementation instructions

- Use `controls: ['calendar']`, `select: 'range'`, and `display: 'inline'`. Pass four entries in the `invalid` array, each one with a `recurring` object instead of a fixed date.
- **Every day, with exceptions:** `{ recurring: { repeat: 'daily', from, until }, recurringException: [today, tomorrow], recurringExceptionRule: { repeat: 'monthly', day: 10 } }`. `from` is the first day of the current month, and `until` is the last day of the next month. All four dates are calculated from the current date.
- **Every second Saturday:** `{ recurring: { repeat: 'weekly', weekDays: 'SA', interval: 2 } }`.
- **The 15th of the month, 12 times:** `{ recurring: { repeat: 'monthly', day: 15, count: 12 } }`.
- **January 1 of every year:** `{ recurring: { repeat: 'yearly', day: 1, month: 1 } }`.
- `recurring` supports `repeat` (`'daily'`, `'weekly'`, `'monthly'`, or `'yearly'`), plus: `interval` (repeat every N days/weeks/months/years); `weekDays` (comma-separated day codes `'SU','MO','TU','WE','TH','FR','SA'`, for weekly rules, and together with `pos` for monthly and yearly ones); `weekStart` (the day code of the first day of the week, `'MO'` by default: with an `interval`, it decides which weeks are counted); `day`/`month` (fixed day-of-month / month-of-year, monthly/yearly rules; a negative `day` counts back from the end of the month); `pos` (the nth occurrence of the `weekDays` in the month, negative to count from the end, for "the second Tuesday of every month"-style rules); `count` (stop after N occurrences); `from`/`until` (bound the rule to a date range).
- Leaving out both `until` and `count` repeats a rule indefinitely. Without `from`, a rule with an `interval` or a `count` starts from the current date.
- To exclude specific dates from an otherwise-recurring set, add a sibling `recurringException` array of exact dates, as date strings or `Date` objects. The demo uses one of each.
- To exclude an entire recurring pattern of dates (rather than individual ones), add a sibling `recurringExceptionRule` object with the same shape as `recurring` — any date matching that rule is skipped.
- A rule and its exceptions live on the same array item, as in the first entry above.
- `recurring` (and `recurringExceptionRule`) can alternatively be passed as an RRULE string instead of an object, e.g. `'FREQ=WEEKLY;BYDAY=SA;INTERVAL=2'` — `repeat`/`interval`/`weekDays`/`weekStart`/`day`/`month`/`pos`/`count`/`from`/`until` map to `FREQ`/`INTERVAL`/`BYDAY`/`WKST`/`BYMONTHDAY`/`BYMONTH`/`BYSETPOS`/`COUNT`/`DTSTART`/`UNTIL`.
- By default a range cannot contain a disabled date: after the start is selected, the end can only be selected before the next one. With `inRangeInvalid: true` (not in this demo) the dates in between can be disabled.
- **Also possible, not in this demo: `marked`, `colors`, and `labels`.** Their entries take the same `recurring`, `recurringException`, and `recurringExceptionRule` properties, to mark, color, or label the days instead of disabling them.

## What this demo shows

- An inline date range picker. Four recurring rules disable some of its dates.
- **Daily rule with exceptions** Every day from the first day of the current month to the last day of the next month is disabled, except today, tomorrow, and the 10th of each month.
- **Weekly rule** Every second Saturday is disabled, counted from the current week (it starts on Monday, unless `weekStart` says otherwise).
- **Monthly rule** The 15th of the month is disabled, for the next 12 times.
- **Yearly rule** January 1 is disabled in every year.
- **Disabled values** Disabled dates are pale. They cannot be the start or the end of a range, and a range cannot contain one. The dates of the weekly and the monthly rule stand out from the month after the next one, where the daily rule has ended.
- **Start and end inputs** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. Those that are not disabled can be selected too.

## Best for

- **Learning recurrence setup** Explaining to Mobiscroll users how recurring date rules can be configured.
