To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/min-max-length#).

## Demo description

Besides [invalidating selection that is before and after a specific date](https://demo.mobiscroll.com/react/range/min-max-restrictions#), the minimum and maximum allowed length of a range selection can be enforced through the `minRange` and `maxRange` options.

This form of validation is easy to understand and reduces erroneous entries.

## Implementation instructions

- Create two inline datepickers (`display: 'inline'`) with `select: 'range'`: one with `controls: ['calendar']`, and one with `controls: ['date']` (wheels).
- Set `minRange: 3` and `maxRange: 10` on both, together with `select: 'range'`, to constrain how short or how long a range selection may be.
- With a date-only `controls` value (`['calendar']` or `['date']`), `minRange`/`maxRange` are counted in whole days, with the start and the end day included.
- Omit `minRange`/`maxRange` (pass `undefined`) to remove that constraint — the picker then accepts any range length again.
- **Also possible, not in this demo: ranges with times.** With a time-only `controls` value (`['time']`) or a date-and-time `controls` value (`['date', 'time']`), `minRange`/`maxRange` are counted in milliseconds (e.g. `minRange: 9000000` ≈ 2h30m, `maxRange: 300000000` ≈ 3d11h20m).
- **Also possible, not in this demo: changing the length later.** Keep `minRange` and `maxRange` in state and pass them as props. The picker follows the state. `controls` can be changed in the same way, for example from the calendar to the wheels.

## What this demo shows

- Two inline date range pickers below each other for selecting a start and end date: one from a calendar, and one on wheels.
- **Range length** Both pickers allow ranges from 3 to 10 days, with the start and the end counted in. After the start is selected, only the third to the tenth day of the range can be selected as the end. The other dates are disabled.
- **Start and end inputs** Clickable `Start` and `End` fields appear at the top of each picker. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. Those that are not disabled can be selected too.
- **Date wheels** The second picker has separate scrollable wheels for the month, day, and year. Clicking the `End` field switches to the end of the range.

## Best for

- **Bookings and reservations** Hotel stays, travel dates, rentals, and other reservation workflows that require start and end dates.
- **Leave requests** Selecting a bounded period for time-off requests.
- **Reporting periods** Choosing a date range for reports and other time-based data views.
- **Constrained date ranges** Workflows that need minimum or maximum selection lengths.
