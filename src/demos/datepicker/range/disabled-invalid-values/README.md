To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/disabled-invalid-values#).

## Demo description

Enforcing validation is essential to a great UX. First make sure to have the [min & max values right](https://demo.mobiscroll.com/react/range/min-max-restrictions#) and then work your way through disabled values.

Depending on your situation, you have two options:
- **Set invalid** - set the invalids through the `invalid` option.
- **Set valid** - set the valids through the `valid` option.

Both the `invalid` and `valid` options support the following:

- **Exact dates** - Passing exact values like: `'2020-05-20'` will disable/enable the specific day
- **Date ranges** - Passing `start` and `end` value pairs will disable/enable specific days that fall into that range
- **Recurring dates** - Passing recurrence rules as objects or in RRULE string format will be parsed. For [more information on recurrence check out the rule generator](https://demo.mobiscroll.com/react/range/recurring-values#)

Exact dates and the start/end pairs can be passed as [JS date objects, ISO date strings or Moment.js objects](https://demo.mobiscroll.com/react/range/date-object-ISO-8601-moment#).
Having invalids set up correctly not just enhances the UX, but improves performance.

The passed date-times can also contain timezone data which requires a `timezonePlugin` to be interpreted correctly.

- **Using date-times across different timezones?** [Learn more about timezone support →](https://demo.mobiscroll.com/react/range/setting-the-picker-timezone#)

## Implementation instructions

- Set `select: 'range'` with `controls: ['calendar']` and `display: 'inline'`.
- List the dates that cannot be selected in the `invalid` option. Everything else stays selectable. The demo uses `invalid` only, with all of the following entries in one array.
- **Two single days:** two days before and two days after today, as `'YYYY-MM-DD'` date strings.
- **Weekends:** a recurring rule, `{ recurring: { repeat: 'weekly', weekDays: 'SA,SU' } }`.
- **Holidays:** December 24 and December 31 as yearly rules, `{ recurring: { repeat: 'yearly', day: 24, month: 12 } }` and `{ recurring: { repeat: 'yearly', day: 31, month: 12 } }`.
- **First and last day of every month:** `{ recurring: { repeat: 'monthly', day: 1 } }` and `{ recurring: { repeat: 'monthly', day: -1 } }` — a negative `day` counts back from the end of the month.
- **Two date ranges:** `{ start, end }` objects with `'YYYY-MM-DD'` strings, from 12 to 6 days before today and from 6 to 12 days after today.
- Dates covered by `invalid` render disabled. They cannot be the start or the end of a range, and by default a range cannot contain them either: the end can only be selected before the next invalid date.
- To change the dates later, change the `invalid` option: set it to a new array.
- **Also possible, not in this demo: `inRangeInvalid: true`.** Then only the range's start and end need to avoid invalid dates, while the dates in between can be invalid.
- **Also possible, not in this demo: `rangeEndInvalid: true`.** It allows the range end specifically to land on the first invalid date after the start (e.g. an accommodation checkout date), while the start still cannot. It works only while `inRangeInvalid` is `false`, which is the default.
- **Also possible, not in this demo: `valid`.** It takes the same entries as `invalid`, but only the listed dates are selectable, e.g. weekdays (`{ recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`). Set only one of `invalid` and `valid` at a time. If you change from one to the other later, set the other to `undefined`.

## What this demo shows

- An inline date range picker with disabled dates. It shows several ways to disable dates together.
- **Disabled dates and the range** A disabled date cannot be the start or the end of the range, and it cannot be inside the range either. After the start is selected, the next disabled date and every date after it are disabled for the end.
- **Exact dates** Disables two single days, two days before and two days after today.
- **Recurring dates** Disables repeating dates: the weekends, December 24 and 31, and the first and last day of each month.
- **Date ranges** Disables two complete ranges to block longer periods from selection, from 12 to 6 days before today and from 6 to 12 days after today.
- **Combined rules** Applies all these invalid-date rules together to represent more complex availability and booking restrictions.
- **Inline date range picker** Embeds the picker directly in the page without an input by using the inline display mode.
- **Start and end inputs** Displays clickable `Start` and `End` fields above the calendar. The active field has a white background, the inactive field has a gray background, and a clear button appears in the active field when it has a value.
- **Header navigation** Opens the month and year picker from the label in the upper-left corner. Previous and next arrow buttons navigate between months.
- **Month view** Shows a fixed weekday header with abbreviated day names from Sunday through Saturday and dates arranged in a grid.
- **Month navigation** Supports dragging the calendar left or right to move between months.
- **Day cell states** Uses a muted appearance for disabled dates, a gray background on hover, and blue highlighting for the selected start and end, with a light blue band between them. The number of the current date is blue.
- **Range selection** Uses the first selected date as the range start and the second selected date as the range end.
- **Adjacent months** Shows dates from the previous and next months in a muted style. Those that are not disabled can be selected too.

## Best for

- **Accommodation booking** Keeping unavailable dates out of a stay. With the `rangeEndInvalid` option, an unavailable date can still serve as the checkout date, but not as the start of a stay.
- **Reservations and rentals** Enforcing availability windows, blackout periods, and recurring restrictions when users select a date range.
- **Appointment scheduling** Preventing bookings on unavailable dates or during blocked periods.
- **Leave management** Restricting date ranges around weekends, holidays, and other recurring non-working days.
- **Complex availability rules** Combining exact dates, recurring dates, and disabled ranges in a single date selection flow.
