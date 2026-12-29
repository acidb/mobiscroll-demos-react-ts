To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/min-max-restrictions#).

## Demo description

Configuring minimum and maximum selectable values is great for reducing mistakes. Help people by limiting the selections for the task at hand. Use the `min` and `max` options to restrict the selection.
Setting the values will disable dates/times earlier than `min` and dates/times that come after `max`.

By default these options are empty and the date picker supports infinite navigation, while the time picker has all 24 hours/60 minutes/... available for selection.
Values can be passed as [JS date objects, ISO date strings or Moment.js objects](https://demo.mobiscroll.com/react/calendar/date-object-ISO-8601-moment#).

- **Looking to invalidate more dates/times?** [Discover how to disable specific values →](https://demo.mobiscroll.com/react/calendar/disabled-invalid-values#)

## Related demos

- [Discover how to disable specific values →](https://demo.mobiscroll.com/react/calendar/disabled-invalid-values#)

## Implementation instructions

- Create two inline datepickers (`display: 'inline'`): one with `controls: ['calendar']`, which is also the default, and one with `controls: ['calendar', 'time']`.
- Set `min` and `max` on each of them. Everything before `min` and after `max` is disabled. The two values themselves can be selected.
- **Date picker:** `min` is two days before today, and `max` is 14 days after today.
- **Date and time picker:** `min` and `max` are full date-and-time values. They are the same two days, both at 12:00 (e.g. `min: '2026-12-27T12:00'`, `max: '2027-01-12T12:00'`).
- The demo calculates the dates from the current date when the page loads, so the allowed period moves with it.
- `min` and `max` can each be set independently, or left unset for no restriction on that bound.
- `min` and `max` can be passed as ISO strings, as in the demo, or as `Date` objects or Moment.js objects.
- **Also possible, not in this demo: changing the limits later.** Keep `min` and `max` in state and pass them as props. The picker follows the state. `controls` can be changed in the same way, for example between `['calendar']` and `['calendar', 'time']`.
- **Also possible, not in this demo: an age limit.** Set `max` to a dynamically calculated date, e.g. 18 years before today: `new Date(now.getFullYear() - 18, now.getMonth(), now.getDate())`, where `now` is `new Date()`.

## What this demo shows

- Two inline pickers below each other: a date picker, and a date and time picker. Both have a minimum and a maximum selectable value.
- **Minimum and maximum dates** Both pickers allow the days from two days before today to 14 days after today. Dates before the minimum and after the maximum are pale and cannot be selected.
- **Minimum and maximum times** In the date and time picker, the first day starts and the last day ends at 12:00 PM. The earlier times of the first day and the later times of the last day are disabled. On the days between them every time can be selected.
- **Header navigation** The month and year label in the upper-left corner opens month and year selection controls. The previous and next arrow buttons on the right move between months. An arrow is inactive when there is no date to select in that direction.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Users can also change the displayed month by dragging the calendar left or right.
- **Day cell states** Hovering over a day gives its number a gray background. Selecting a day gives its number a blue background. The current date is highlighted by default and remains blue when another date is selected.
- **Adjacent months** Dates from the previous and next months use a muted style. Selecting one that is not disabled navigates to the corresponding month.
- **Time picker** In the date and time picker, a scroller-based time picker appears beside the single-month calendar. Separate wheels provide hours from 1 to 12, minutes from 0 to 59, and AM/PM selection.

## Best for

- **Appointment booking** Limit bookings to the dates and times when appointments can be offered.
- **Travel and accommodation** Prevent users from choosing arrival or departure dates outside an available booking window.
- **Age-based eligibility** Apply a dynamically calculated limit for workflows that require users to meet a minimum or maximum age.
- **Campaign and registration periods** Accept date selections only within a defined enrollment, promotion, or event window.
- **Historical and forecast data** Keep date filters within the period covered by the available data.
