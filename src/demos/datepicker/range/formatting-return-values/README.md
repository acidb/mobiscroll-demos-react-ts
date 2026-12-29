To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/formatting-return-values#).

## Demo description

Use the `dateFormat`, `timeFormat` options to customize how the values show up in the inputs after selection. If the formats are not explicitly set, they are inherited from the localization settings.

Besides customizing the date and time formats you can reorder the time picker wheels and change its formats with the `timeWheels` options.

- **Interested in learning about localization?** [Check out how the displayed format changes based on locale →](https://demo.mobiscroll.com/react/range/localization#)

## Related demos

- [Check out how the displayed format changes based on locale →](https://demo.mobiscroll.com/react/range/localization#)

## Implementation instructions

- Twelve independent input-based date pickers, all with `select: 'range'`, so each one returns a start/end pair instead of a single value.
- **Date examples** (`controls: ['calendar']`) vary only `dateFormat`: default (unset), `'DD.MM.YYYY'` (separator), `'D MMMM YYYY'` (full month name), `'DDD DD MMM, YYYY'` (weekday + abbreviated month), `'YYYY-MM-DD'` (ATOM), and `'DDD, DD MMM YYYY'` (COOKIE).
- **Time examples** (`controls: ['time']`) vary only `timeFormat`: default (unset), `'hh:mm A'` (12-hour), `'HH:mm'` (24-hour), and `'HH:mm:ss'` (24-hour with seconds).
- **Date & time examples** (`controls: ['calendar', 'time']`) show the default formats (both unset) and a custom combination: `dateFormat: 'DDD D MMM, YYYY'` with `timeFormat: 'H:mm'`.
- `dateFormat` and `timeFormat` set how the value looks in the input. When they are not set, the formats of the active `locale` are used.
- The last picker also sets `dateWheels: '|DDD D MMM, YYYY|'`, which puts the whole date on one wheel. This has an effect only where the date is on wheels (`controls: ['date', 'time']`), so with the calendar it can be left out.
- **Also possible, not in this demo: `timeWheels`.** It sets the order and the format of the time wheels, independently of the value in the input, with the same characters as `timeFormat`.
- Each picker starts with a range, an array with the start and the end. The date examples start with today and the date six days later, the other examples with the start of the current hour and the time two hours later.
- Keep the range of each picker in state (`useState`). Pass it as `value`, and update it in `onChange` from `ev.value`.

## What this demo shows

- Twelve input-based date, time, and date-time range pickers demonstrate different ways to format selected values.
- **Example groups** The inputs are in three groups, for dates, times, and dates with times. The label of each input names its format.
- **Initial values** Each input starts with a range in its own format: the date examples with the seven days from today, the time and date-time examples with two hours from the start of the current hour.
- **Input behavior** Clicking an input opens its range picker in a popup next to the input. Clicking outside the popup closes it.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms the selected range. Until a start and an end are selected, the `Set` button remains inactive. With a mouse there are no buttons, because a selection goes into the input at once.
- **Start and end fields** Clickable `Start` and `End` fields appear at the top of each picker. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** Clicking the month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Dragging the calendar left or right moves between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. In the date examples the first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Selecting an end time** In the examples with a time, clicking the `End` field switches to the end of the range.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Input value** The selected range appears in the input, with both the start and the end in the format of the example.
- **Example 1 - Default date format** Displays the month, day, and year as numbers separated by `/`.
- **Example 2 - Numeric date** Uses `dateFormat: 'DD.MM.YYYY'`.
- **Example 3 - Full month name** Uses `dateFormat: 'D MMMM YYYY'`.
- **Example 4 - Weekday and abbreviated month** Uses `dateFormat: 'DDD DD MMM, YYYY'`.
- **Example 5 - ATOM date** Uses `dateFormat: 'YYYY-MM-DD'`.
- **Example 6 - COOKIE date** Uses `dateFormat: 'DDD, DD MMM YYYY'`.
- **Example 7 - Default time format** Uses a time-only scroller with the default time format, such as `9:05 AM`.
- **Example 8 - 12-hour time** Uses a time-only scroller with `timeFormat: 'hh:mm A'`.
- **Example 9 - 24-hour time** Uses a time-only scroller with `timeFormat: 'HH:mm'`.
- **Example 10 - 24-hour time with seconds** Uses a time-only scroller with `timeFormat: 'HH:mm:ss'`.
- **Example 11 - Default date and time** Combines a calendar with a time scroller, with the default date and time formats.
- **Example 12 - Custom date and time** Combines a calendar with a time scroller, using `dateFormat: 'DDD D MMM, YYYY'` and `timeFormat: 'H:mm'`.

## Best for

- **Regional date conventions** Displaying date ranges in the numeric or text-based order expected by a specific audience.
- **Standardized date values** Presenting selections in formats such as the ATOM-style `YYYY-MM-DD` pattern.
- **Time entry** Supporting 12-hour or 24-hour time values, with optional seconds.
- **Date-time forms** Showing combined date and time range selections in a format suited to the surrounding form or workflow.
- **Readable summaries** Using weekday and month names when a more descriptive input value is easier to scan than a fully numeric date.
