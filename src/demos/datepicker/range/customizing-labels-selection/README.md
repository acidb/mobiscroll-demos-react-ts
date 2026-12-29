To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/customizing-labels-selection#).

## Demo description

Whether you are using the calendar or scroller for range selection, the microcopy for `rangeStartLabel` and `rangeEndLabel` can be easily overridden. For flight booking *"Outbound"* and *"Return"* makes sense while for accommodation booking *"Check in"* and *"Check out"* might be more appropriate.

The range start/end labels can also be hidden in some cases if needed. Use the `showRangeLabels` option for that.

Furthermore, you have the option to toggle the range highlight with the `rangeHighlight` option, if needed.

## Implementation instructions

- Set `select: 'range'` and `display: 'inline'`, with `controls: ['calendar']` for the calendar and `controls: ['date']` for the scroller; both support the same range-labeling options. The demo has one picker of each kind, with the same labels.
- Set `showRangeLabels: true` to show the start/end fields above the picker, as the demo does. It is the default, and `false` hides them.
- Override the default "Start"/"End" microcopy with `rangeStartLabel`/`rangeEndLabel` (e.g. `'Outbound'`/`'Return'` for flights, as in the demo, or `'Check in'`/`'Check out'` for accommodation).
- Add helper text below each label with `rangeStartHelp`/`rangeEndHelp`. It is shown until a date is selected. The demo uses `'Set dates'` for both.
- Set `rangeHighlight: true` (default) to highlight the full selected range, or `false` to highlight only the start/end dates; `rangeHighlight` only applies to `controls: ['calendar']` — it has no effect on the scroller (`controls: ['date']`).
- **Also possible, not in this demo: changes at runtime.** Change the options. Clear a custom label/helper by setting that option to `undefined`, which reverts to the localized default.

## What this demo shows

- Two inline range pickers below each other, a calendar and a scroller, with customized start and end fields.
- **Calendar and scroller** The first picker selects the range on a month calendar, the second one on scroll wheels for the month, the day, and the year.
- **Custom labels** The default `Start` and `End` labels are replaced with `Outbound` and `Return`.
- **Label helpers** Each field shows the text `Set dates` below its label until a date is selected. Then the date takes its place.
- **Range highlighting** In the calendar, the full selected range is highlighted, not only its start and end dates.
- **Inline date range picker** Display the date range picker directly on the page without an input by using inline display mode.
- **Start and end fields** Use the clickable `Outbound` and `Return` fields at the top of each picker to choose which range boundary to set. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** In the calendar, open the month and year picker from the label in the upper-left corner, or use the previous and next arrow buttons to navigate between months.
- **Month view** View dates in a grid below a fixed weekday header with abbreviated day names from Sunday through Saturday.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hover over a day to highlight its number with a gray background. The first selected day sets the range start, and the second sets the range end. Both are highlighted in blue, with a light blue band between them.
- **Current date** The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.

## Best for

- **Bookings and reservations** Selecting hotel stays, travel dates, rentals, and other reservation periods that require start and end dates.
- **Reporting periods** Choosing a date range for reports and other time-based data views.
