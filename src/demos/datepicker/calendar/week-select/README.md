To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/week-select#).

## Demo description

Week selection can be configured by setting the `select` to `'preset-range'`.

Control the parameters of the selection:

- **Define the first day of the selection** - Set it in the `firstSelectDay` option. It can be different than the `firstDay` of the week set in localization
- **Define the number of days** - The `selectSize` option can be any number, where `3` means three days, `7` means a week and `14` means two weeks

- **Looking to select a range with custom start/end dates?** [See how start/end selection works →](https://demo.mobiscroll.com/react/calendar/range-select#)

## Related demos

- [See how start/end selection works →](https://demo.mobiscroll.com/react/calendar/range-select#)

## Implementation instructions

- Use a datepicker with `controls: ['calendar']`, `display: 'inline'`, and `select: 'preset-range'` to select a fixed-length block of consecutive days as a unit (clicking a day selects the whole block).
- Set `firstSelectDay` (`0`–`6`, Sunday–Saturday) to control which weekday the selected block starts on. The demo uses `1`, Monday. The block starts on this weekday on or before the clicked day. When it isn't set, the first day of the week of the `locale` is used.
- Set `selectSize` to the block length in days. The demo uses `14` for two weeks. `7` is one week, which is the default, `21` is three weeks, etc.
- The value is an array with the first and the last day of the block.
- **Also possible, not in this demo: changing the selection later.** Keep `firstSelectDay` and `selectSize` in state and pass them as props. The picker follows the state.

## What this demo shows

- This demo shows an inline calendar from which two weeks are selected with one click.
- **Header navigation** The month and year label in the top left opens a month and year picker. The blue previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with the dates arranged in a grid below it.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Week selection:** Hovering over a day previews the full selection range with a dashed outline. Clicking the day selects the range. Its first and last day are highlighted in blue, with a light blue band between them.
- **First day of the selection:** The selection starts on a Monday, the one on or before the clicked day, although the weeks of the calendar start on Sunday.
- **Number of weeks:** The selection is always two weeks long, 14 days.
- **Current date:** The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months appear with a muted style. They can be selected too.

## Best for

- **Work schedules:** Select complete weekly or multiweek periods for shift planning, timesheets, or rota management.
- **Bookings and reservations:** Choose fixed week-long stays, rentals, or recurring booking periods.
- **Courses and programs:** Select one or more complete weeks for training sessions, camps, or cohort-based activities.
- **Reporting periods:** Pick consistent weekly ranges for reviewing activity, capacity, or operational data.
