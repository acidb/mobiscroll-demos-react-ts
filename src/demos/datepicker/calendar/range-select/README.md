To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/range-select#).

## Demo description

To enable range selection set the `select` option to `range`.

The microcopy for `rangeStartLabel` and `rangeEndLabel` can be easily overridden. For flight booking *"Outbound"* and *"Return"* makes sense while for accommodation booking *"Check in"* and *"Check out"* might be more appropriate.

The range start/end labels can also be hidden in some cases if needed. Use the `showRangeLabels` option for that.

Furthermore, you have the option to toggle the range highlight with the `rangeHighlight` option, if needed.

Besides [invalidating selection that is before and after a specific date](https://demo.mobiscroll.com/react/calendar/min-max-restrictions#), the minimum and maximum allowed length of a range selection can be enforced through the `minRange` and `maxRange` options.

Dynamically switching between single, multiple or range select can be done with option changes.

- **Looking for more range pickers?** [Learn how to customize range selection →](https://demo.mobiscroll.com/react/range/#)

## Related demos

- [Learn how to customize range selection →](https://demo.mobiscroll.com/react/range/#)

## Implementation instructions

- Use a datepicker with `controls: ['calendar']`, `display: 'inline'`, and `select: 'range'`.
- The value of a range is an array with the start and the end, `[start, end]`. The end is `null` while only the start is selected.
- `showRangeLabels: true` shows the start and end fields above the calendar. It is the default, and the demo also sets it. The fields show the selected dates, and clicking one of them chooses whether the next day is the start or the end. With `false`, the calendar has no such fields.
- `rangeHighlight` isn't set, so its default, `true`, applies, and the full range between the start and the end is shaded. With `false`, only the start and end dates themselves are visually marked.
- **Also possible, not in this demo: custom labels.** `rangeStartLabel` and `rangeEndLabel` replace the `Start` and `End` texts of the fields (e.g. with `'Outbound'` and `'Return'`), and `rangeStartHelp` and `rangeEndHelp` replace the placeholder text shown before a value is picked. When they are not set, the texts of the `locale` are used.
- **Also possible, not in this demo: a minimum or maximum length.** Set `minRange`/`maxRange` to constrain how short/long the selected range can be — a number of days for a date-only selection, with the start and the end counted in, or milliseconds when the picker includes a time part.
- **Also possible, not in this demo: changing these options later.** Keep them in state and pass them as props. The picker follows the state.

## What this demo shows

- An inline date range picker for selecting a start and end date from a calendar.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.

## Best for

- **Bookings and reservations** Hotel stays, travel dates, rentals, and other reservation workflows that require start and end dates.
- **Leave requests** Selecting a bounded period for time-off requests.
- **Reporting periods** Choosing a date range for reports and other time-based data views.
- **Constrained date ranges** Workflows that need minimum or maximum selection lengths, configurable range highlighting, or customized start and end labels.
