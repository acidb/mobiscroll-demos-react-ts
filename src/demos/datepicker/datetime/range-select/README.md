To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/range-select#).

## Demo description

To enable range selection set the `select` option to `range`.

The microcopy for `rangeStartLabel` and `rangeEndLabel` can be easily overridden. For flight booking *"Outbound"* and *"Return"* makes sense while for accommodation booking *"Check in"* and *"Check out"* might be more appropriate.

Besides [invalidating selection that is before and after a specific date](https://demo.mobiscroll.com/react/datetime/min-max-restrictions#), the minimum and maximum allowed length of a range selection can be enforced through the `minRange` and `maxRange` options.

Dynamically switching between single, multiple or range select can be done with option changes.

- **Looking for more range pickers?** [Learn how to customize range selection →](https://demo.mobiscroll.com/react/range/#)

## Related demos

- [Learn how to customize range selection →](https://demo.mobiscroll.com/react/range/#)

## Implementation instructions

- Use a datepicker with `controls: ['datetime']`, `display: 'inline'`, and `select: 'range'`.
- The value of a range is an array with the start and the end, `[start, end]`. The end is `null` while only the start is selected.
- `showRangeLabels: true` shows the start and end fields above the picker. It is the default, and the demo also sets it. The fields show the selected values, and clicking one of them switches the wheels to the start or the end.
- Override the default wording of the fields with `rangeStartLabel: 'Outbound'` and `rangeEndLabel: 'Return'` — leaving these unset falls back to the localized defaults, `Start` and `End` in English.
- Set `minRange`/`maxRange` to constrain how short/long the selected range can be. The unit depends on `controls`: with a time, as in this demo, it's milliseconds: `minRange: 3 * 24 * 60 * 60 * 1000` is 3 days, and `maxRange: 10 * 24 * 60 * 60 * 1000` is 10 days. Without a time, such as with `controls: ['date']`, it's a whole number of days (e.g. `minRange: 3`, `maxRange: 10`).
- **Also possible, not in this demo: another layout.** Set `controls` to `['date']` (month, day, and year wheels), `['time']` (time wheels), or `['timegrid']` (a grid of times). Change `minRange` and `maxRange` with it: with the 3 and 10 days of this demo in milliseconds, a range with `['time']` can never be completed, and with `['date']` or `['timegrid']` the limit has no effect. For a range of times, use for example `minRange: 9000000` (2h30m) and `maxRange: 36000000` (10h), and for dates a number of days, as above.
- **Also possible, not in this demo: reading and setting the range.** Keep the range in state (`useState`), pass it as `value`, and update it in `onChange` from `ev.value`.
- **Also possible, not in this demo: changing the options later.** Keep the labels, the lengths, or `controls` in state and pass them as props. The picker follows the state.

## What this demo shows

- An inline range picker for selecting a start and an end, each with a date and a time, from a wheel-style picker.
- **Start and end fields** Clickable fields appear above the picker, with the custom labels `Outbound` for the start and `Return` for the end. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value. Clicking the `Return` field switches to selecting the end.
- **Date and time selection** One scrollable wheel has the whole date, and separate wheels have the hour, minute, and AM/PM. The current date is labeled `Today`, while other dates look like `Wed Dec 30`. The selected values appear in a central selection area, with the neighboring values above and below them.
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, including dates in other months or years.
- **Range length** The range can be from 3 to 10 days long. After the start is selected, only the dates in this period can be selected as the end.

## Best for

- **Bookings and reservations** Hotel stays, travel dates, rentals, and other reservation workflows that require start and end dates.
- **Leave requests** Selecting a bounded period for time-off requests.
- **Reporting periods** Choosing a date range for reports and other time-based data views.
- **Constrained date ranges** Workflows that need minimum or maximum selection lengths, or customized start and end labels.
