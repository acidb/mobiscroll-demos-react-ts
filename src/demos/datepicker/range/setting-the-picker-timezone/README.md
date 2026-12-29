To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/setting-the-picker-timezone#).

## Demo description

The range works with local times by default, but ships with support for changing the timezone. The conversions rely on one of these three external libraries: [luxon](https://moment.github.io/luxon/), [moment-timezone](https://momentjs.com/timezone/) and [day.js](https://day.js.org/). For installing and using these libraries check out this guide.

There are two angles regarding timezones:

- `dataTimezone` - the timezone in which the range reads and returns the date-times. If it is not set, it is the same as the `displayTimezone`. A date-time with its own timezone information is read in that timezone.
- `displayTimezone` - the calendar displays everything in this timezone. The date-times will be converted from the `dataTimezone` and displayed accordingly. It is `'local'` by default

[Invalids](https://demo.mobiscroll.com/react/range/disabled-invalid-values#) as well as [marked, colored and labels](https://demo.mobiscroll.com/react/range/dots-colors-labels#) date-times will all be interpreted in `dataTimezone` when they contain no timezone info and will be shown in `displayTimezone` on the calendar, if they have a `start` and an `end`. An item with only a `date` is a whole day.

## Implementation instructions

- Use an input-based datepicker with `controls: ['calendar', 'time']` and `select: 'range'`.
- The timezone conversion needs an external library. The demo uses Day.js: install `dayjs`, and import it with its two plugins, `dayjs/plugin/utc` and `dayjs/plugin/timezone`. Call `dayjs.extend(utc)` and `dayjs.extend(timezone)` before the picker is created.
- Import `dayjsTimezone` from `@mobiscroll/react`, connect it to the library with `dayjsTimezone.dayjs = dayjs`, and pass it as the `timezonePlugin` prop.
- Set `dataTimezone: 'utc'`. It is the timezone in which the picker reads and returns the range.
- Set `displayTimezone: 'local'`. It is the timezone in which the picker shows the dates and times to the user.
- Both options take `'local'`, `'utc'`, or an IANA timezone name such as `'America/New_York'`. The picker converts between the two by itself.
- Set both. `displayTimezone` is `'local'` by default, but `dataTimezone` defaults to the `displayTimezone`. With only a `displayTimezone`, dates and times without timezone information are therefore shown as they are, without a conversion.
- `dataTimezone` stays fixed for the app's storage contract, while `displayTimezone` can be different for each user or session.
- The value of the range is an array with the start and the end, `[start, end]`. Both are in the `dataTimezone`. The end is `null` while only the start is selected.
- With a timezone plugin, the picker always returns ISO 8601 strings, whatever the `returnFormat` option says.
- Keep the range in state (`useState`). Pass it as `value`, and update it in `onChange` from `ev.value`, which is in the `dataTimezone`.
- **Also possible, not in this demo: changing the display timezone later.** Keep `displayTimezone` in state and pass it as a prop. The picker follows the state. The input and the picker show the same moment in the new timezone, and the returned value doesn't change.
- **Also possible, not in this demo: another library.** Use Luxon with `luxonTimezone.luxon = luxon`, or Moment Timezone with `momentTimezone.moment = moment`, and pass that object as the `timezonePlugin`.
- **Also possible, not in this demo: dates in other options.** In `invalid`, `marked`, `colors`, and `labels`, an item with a `start` and an `end` is converted too, unless it has `allDay: true`: without timezone information, both are read in the `dataTimezone` and shown in the `displayTimezone`. A single date (a plain date in `invalid`, `date` in the others) stands for a whole day and isn't converted.

## What this demo shows

- An input-based date and time range picker. It shows the dates and times in the local timezone and returns them in UTC.
- **Input behavior** Clicking the input opens the picker in a popup next to it. Clicking outside the popup closes it.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value. Clicking the `End` field switches to the end of the range.
- **Header navigation** Clicking the month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Dragging the calendar left or right moves between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. Clicking a day sets the start or the end of the range, depending on which field is active. The start and the end are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Scroller time picker** Select an exact time from the scroller next to the single-month calendar. Its three columns contain hours from 1 to 12, minutes from 0 to 59, and AM/PM options.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms it. Until a start and an end are selected, the `Set` button remains inactive. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected start and end appear in the input in the local timezone, using a month, day, year, and time format such as `12/10/2026 12:47 AM`.

## Best for

- **Travel booking** Let users choose date and time ranges in the timezone of a flight, hotel, rental, or destination.
- **Remote appointments** Display appointment time ranges in each participant's local timezone while keeping the underlying date-time values in a consistent data timezone.
- **International scheduling** Support date and time range selection for meetings, interviews, or services involving users in different regions.
- **UTC-based systems** Store and return date-time range values in UTC while presenting them in a user-selected display timezone.
