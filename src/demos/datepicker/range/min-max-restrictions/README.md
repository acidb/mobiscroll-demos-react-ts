To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/min-max-restrictions#).

## Demo description

Configuring minimum and maximum selectable values is great for reducing mistakes. Help people by limiting the selections for the task at hand. Use the `min` and `max` options to restrict the selection.
Setting the values will disable dates/times earlier than `min` and dates/times that come after `max`.

By default these options are empty and the date picker supports infinite navigation, while the time picker has all 24 hours/60 minutes/... available for selection.
Values can be passed as [JS date objects, ISO date strings or Moment.js objects](https://demo.mobiscroll.com/react/range/date-object-ISO-8601-moment#).

- **Looking to invalidate more dates/times?** [Discover how to disable specific values →](https://demo.mobiscroll.com/react/range/disabled-invalid-values#)

## Related demos

- [Discover how to disable specific values →](https://demo.mobiscroll.com/react/range/disabled-invalid-values#)

## Implementation instructions

- Create two inline datepickers (`display: 'inline'`) with `select: 'range'`: one with `controls: ['calendar']`, and one with `controls: ['calendar', 'time']`.
- Set `min` and `max` on each of them to disable the dates and times outside the given bounds. They limit both the start and the end of the range. The two values themselves can be selected.
- **Date range:** `controls: ['calendar']` restricts by date only. `min` is two days before today, and `max` is 14 days after today.
- **Date and time range:** `controls: ['calendar', 'time']` restricts by date and time together, so `min` and `max` include a time of day. They are the same two days, both at 12:00 (e.g. `min: '2026-12-27T12:00'`, `max: '2027-01-12T12:00'`).
- The clickable start and end fields are there by default (`showRangeLabels`). With a time in the picker, the user switches to the end of the range with the `End` field.
- `min` and `max` accept an ISO date string, as in the demo, a JS `Date` object, or a Moment.js object. Omitting either (passing `undefined`) removes that bound and restores infinite navigation on that side.
- The demo calculates the bounds once, from the current date when the page loads. Recompute and re-apply them if they need to stay current. Other dynamically calculated bounds (e.g. "18 years in the past") work in the same way.
- **Also possible, not in this demo: changing the limits later.** Keep `min` and `max` in state and pass them as props. The picker follows the state.
- To disable additional individual dates/times inside the `min`–`max` window (e.g. holidays, sold-out days), combine this with the `invalid`/`valid` options described in the disabled-invalid-values demo.

## What this demo shows

- Two inline range pickers below each other: a date range picker, and a date and time range picker. Both have a minimum and a maximum selectable value.
- **Minimum and maximum dates** Both pickers allow the days from two days before today to 14 days after today. Dates before the minimum and after the maximum are pale and cannot be selected.
- **Minimum and maximum times** In the date and time range picker, the first day starts and the last day ends at 12:00 PM. The earlier times of the first day and the later times of the last day are disabled.
- **Start and end inputs** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months. An arrow is inactive when there is no date to select in that direction.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. In the date range picker, the first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Selecting an end with a time** In the date and time range picker, scrollable wheels next to the calendar set the time. Clicking the `End` field switches to the end of the range.
- **Adjacent months** Dates from the previous and next months use a muted style. Those that are not disabled can be selected too.

## Best for

- **Appointment booking** Limit bookings to the dates and times when appointments can be offered.
- **Travel and accommodation** Prevent users from choosing arrival or departure dates outside an available booking window.
- **Age-based eligibility** Apply a dynamically calculated limit for workflows that require users to meet a minimum or maximum age.
- **Campaign and registration periods** Accept date selections only within a defined enrollment, promotion, or event window.
- **Historical and forecast data** Keep date filters within the period covered by the available data.
