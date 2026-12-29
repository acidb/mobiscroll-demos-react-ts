To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/min-max-restrictions#).

## Demo description

Configuring minimum and maximum selectable values is great for reducing mistakes. Help people by limiting the selections for the task at hand. Use the `min` and `max` options to restrict the selection.
Setting the values will disable dates/times earlier than `min` and dates/times that come after `max`.

By default these options are empty and the date picker supports infinite navigation, while the time picker has all 24 hours/60 minutes/... available for selection.
Values can be passed as [JS date objects, ISO date strings or Moment.js objects](https://demo.mobiscroll.com/react/datetime/date-object-ISO-8601-moment#).

- **Looking to invalidate more dates/times?** [Discover how to disable specific values →](https://demo.mobiscroll.com/react/datetime/disabled-invalid-values#)

## Related demos

- [Discover how to disable specific values →](https://demo.mobiscroll.com/react/datetime/disabled-invalid-values#)

## Implementation instructions

- Create four inline datepickers (`display: 'inline'`) with `controls: ['date']`, `['time']`, `['timegrid']`, and `['datetime']`, and set `min` and `max` on each of them.
- **Date** (`['date']`): `min` is two days before today, and `max` is 14 days after today.
- **Time** (`['time']`): `min` and `max` are time-of-day values, `min: '10:30'` and `max: '19:30'`.
- **Time grid** (`['timegrid']`): the same `min: '10:30'` and `max: '19:30'` as for the time wheels.
- **Date & time** (`['datetime']`): `min` and `max` are full date-and-time values. They are two days before and 14 days after today, both at 12:00 (e.g. `min: '2026-12-27T12:00'`, `max: '2027-01-12T12:00'`).
- Everything before `min` and after `max` is disabled. The two values themselves can be selected.
- The demo calculates the dates from the current date when the page loads, so the allowed period moves with it.
- `min` and `max` can each be set independently, or left unset for no restriction on that bound.
- `min` and `max` can be passed as ISO strings, as in the demo, or as `Date` objects or Moment.js objects.
- **Also possible, not in this demo: changing the limits later.** Keep `min` and `max` in state and pass them as props. The picker follows the state. `controls` can be changed in the same way.
- **Also possible, not in this demo: an age limit.** Set `max` to a dynamically calculated date, e.g. 18 years before today: `new Date(now.getFullYear() - 18, now.getMonth(), now.getDate())`, where `now` is `new Date()`. It is for the date controls only, a time picker has no date.

## What this demo shows

- Four wheel-style and grid-style inline pickers below each other, each one with a minimum and a maximum: a date picker, a time picker, a time grid, and a date and time picker.
- **Date picker** Separate scrollable wheels let users select the month, day, and year. The dates from two days before today to 14 days after today can be selected. The other months and days are pale, and the year wheel has only the years with selectable dates.
- **Time picker** Separate scrollable wheels for the hour, the minute, and AM/PM. The times from 10:30 AM to 7:30 PM can be selected.
- **Time grid** The times are in a grid, in steps of 30 minutes. It lists only the times from `10:30 AM` to `7:30 PM`. The selected time has a blue background.
- **Date and time picker** The date is on one wheel, next to the wheels for the hour, the minute, and AM/PM. The date wheel lists only the days from two days before today to 14 days after today, and the current date is labeled `Today`. The first day starts and the last day ends at 12:00 PM.
- **Inline date picker** The examples embed the pickers directly in the page without an input by using inline display mode.
- **Scrolling behavior** The selected values appear in a central selection area, with the neighboring values above and below them. Users scroll vertically through each wheel to change the selection. Values before the minimum and after the maximum cannot be selected: the wheel moves back to an allowed one.

## Best for

- **Appointment booking** Limit bookings to the dates and times when appointments can be offered.
- **Travel and accommodation** Prevent users from choosing arrival or departure dates outside an available booking window.
- **Age-based eligibility** Apply a dynamically calculated limit for workflows that require users to meet a minimum or maximum age.
- **Campaign and registration periods** Accept date selections only within a defined enrollment, promotion, or event window.
- **Historical and forecast data** Keep date filters within the period covered by the available data.
