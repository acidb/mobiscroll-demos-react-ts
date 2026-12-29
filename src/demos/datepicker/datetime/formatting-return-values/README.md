To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/formatting-return-values#).

## Demo description

Use the `dateFormat`, `timeFormat` options to customize how the values show up in the inputs after selection. If the formats are not explicitly set, they are inherited from the localization settings.

Besides customizing the date and time formats you can reorder the picker wheels and change its formats with the `dateWheels` and `timeWheels` options.

- **Interested in learning about localization?** [Check out how the displayed format changes based on locale →](https://demo.mobiscroll.com/react/datetime/localization#)

## Related demos

- [Check out how the displayed format changes based on locale →](https://demo.mobiscroll.com/react/datetime/localization#)

## Implementation instructions

- Fourteen independent input-based date pickers, which differ only in `controls` and in the format options.
- **Date examples** (`controls: ['date']`) vary only `dateFormat`: default (unset), `'DD.MM.YYYY'` (separator), `'MMMM'` (month only), `'D MMMM YYYY'` (full month name), `'MM/YYYY'` (month & year), `'DDD DD MMM, YYYY'` (weekday + abbreviated month), `'YYYY-MM-DD'` (ATOM), and `'DDD, DD MMM YYYY'` (COOKIE).
- **Time examples** (`controls: ['time']`) vary only `timeFormat`: default (unset), `'hh:mm A'` (12-hour), `'HH:mm'` (24-hour), and `'HH:mm:ss'` (24-hour with seconds).
- **Date & time examples** (`controls: ['date', 'time']`) show the default formats (both unset) and a custom combination: `dateFormat: 'DDD D MMM, YYYY'` with `timeFormat: 'H:mm'`.
- `dateFormat` and `timeFormat` set how the value looks in the input. When they are not set, the formats of the active `locale` are used.
- The date wheels follow the `dateFormat`: its order is the order of the wheels, and a part that is missing from it has no wheel (`'MMMM'` shows only the months).
- The last picker also sets `dateWheels: '|DDD D MMM, YYYY|'`. The `|` characters put the whole date on one wheel, in this format. Without `dateWheels`, the month, the day, and the year are on separate wheels.
- `dateWheels` and `timeWheels` set only the wheels, not the value in the input.
- **Also possible, not in this demo: `timeWheels`.** It sets the order and the format of the time wheels, independently of the value in the input, with the same characters as `timeFormat`.
- The pickers have no initial value and keep their selection themselves, so they need no state. To start with a value, set `defaultValue`, for example to `new Date()`.
- The initial value only fills the inputs with an example. The format options work without it.

## What this demo shows

- Fourteen input-based wheel-style date, month, time, and date-time pickers demonstrate different ways to format selected values.
- **Example groups** The inputs are in three groups, for dates, times, and dates with times. The label of each input names its format.
- **Initial values** The inputs are empty until something is selected.
- **Input behavior** Clicking an input opens its picker in a popup next to the input. Clicking outside the popup closes it.
- **Date selection** Separate scrollable wheels let users select the month, day, and year. The order of the wheels follows the date format of the example.
- **Time selection** Separate scrollable wheels for the hour and the minute, and for AM/PM in the 12-hour formats or the second in the example with seconds.
- **Scrolling behavior** The selected values appear in a central selection area, with the neighboring values above and below them. Users scroll vertically through each wheel to change the selection.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms it. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected value appears in the input in the format of the example.
- **Example 1 - Default date format** Displays the month, day, and year as numbers separated by `/`.
- **Example 2 - Numeric date** Uses `dateFormat: 'DD.MM.YYYY'`.
- **Example 3 - Month only** Uses `dateFormat: 'MMMM'`. Its picker has only a month wheel.
- **Example 4 - Full month name** Uses `dateFormat: 'D MMMM YYYY'`.
- **Example 5 - Month and year** Uses `dateFormat: 'MM/YYYY'`. Its picker has only a month and a year wheel.
- **Example 6 - Weekday and abbreviated month** Uses `dateFormat: 'DDD DD MMM, YYYY'`.
- **Example 7 - ATOM date** Uses `dateFormat: 'YYYY-MM-DD'`.
- **Example 8 - COOKIE date** Uses `dateFormat: 'DDD, DD MMM YYYY'`.
- **Example 9 - Default time format** Uses a time-only scroller with the default time format, such as `9:05 AM`.
- **Example 10 - 12-hour time** Uses a time-only scroller with `timeFormat: 'hh:mm A'`.
- **Example 11 - 24-hour time** Uses a time-only scroller with `timeFormat: 'HH:mm'`.
- **Example 12 - 24-hour time with seconds** Uses a time-only scroller with `timeFormat: 'HH:mm:ss'`.
- **Example 13 - Default date and time** Combines month, day, and year wheels with time wheels, with the default date and time formats.
- **Example 14 - Custom date and time** Uses `dateFormat: 'DDD D MMM, YYYY'` and `timeFormat: 'H:mm'`. The whole date is on one wheel, where the current date is labeled `Today` and the other dates look like `Thu 19 Nov, 2026`.

## Best for

- **Regional date conventions** Displaying dates in the numeric or text-based order expected by a specific audience.
- **Standardized date values** Presenting selections in formats such as the ATOM-style `YYYY-MM-DD` pattern.
- **Month-based workflows** Collecting a month or a month-and-year value without displaying a full date in the input.
- **Time entry** Supporting 12-hour or 24-hour time values, with optional seconds.
- **Date-time forms** Showing combined date and time selections in a format suited to the surrounding form or workflow.
- **Readable summaries** Using weekday and month names when a more descriptive input value is easier to scan than a fully numeric date.
