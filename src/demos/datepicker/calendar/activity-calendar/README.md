To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/activity-calendar#).

## Demo description

Add custom content to the day cells of the calendar. This can be dynamic content based on the date like an activity tracker that uses daily move data from an array of records.

Use the `renderDayContent` function to return custom markup that will be used when the day cells are being rendered.

## Implementation instructions

- Use `controls: ['calendar']`, `display: 'inline'`, and `touchUi` set to `true`.
- Keep the daily records in a local array of `{ date, move, exercise, stand }` objects, one for each day. The three numbers are angles from 0 to 360, the length of each ring. The `date` needs a time, such as `'2026-05-22T00:00'`: a date without a time is read as UTC, and then it isn't the midnight of the day in the user's time zone.
- Pass `renderDayContent`, a function returning custom markup to show below each day number. It receives the day, with its date in `day.date`.
- For each day, look up the record with the same date (`+new Date(record.date) === +day.date`) and render the custom indicator (concentric activity rings, built from plain `div`s with inline `transform`/`background` styles). It appears alongside the default day number: custom content doesn't replace the day number itself, only adds to the cell. For a day without a record, the demo renders the wrapper of the rings without the rings.
- Each ring is two half circles in the color of the ring (`#fc1d20` for move, `#9cfc33` for exercise, `#32cbd4` for stand) on a darker circle (`#752a2a`, `#4a6915`, `#157b76`). Turn the first half circle by the value, up to 180 degrees, and the second one by what is above 180: `transform: rotateZ(…deg)`. Each half circle is in a container of its own with `overflow: hidden`, which covers one half of the ring: the right half for the first one, the left half for the second one. The half circle itself starts in the opposite half, where its container hides it, and turns into view around the center of the ring. Without it, the ring looks longer than its value. The shapes and the sizes come from CSS.

## What this demo shows

- Shows an inline monthly date picker example with custom day cell for selecting a single date.
- **Inline date picker** Embeds a monthly date picker directly in the page without an input by using the inline display mode.
- **Header navigation** Opens the month and year picker from the label in the upper-left corner. The blue previous and next arrow buttons on the right navigate between months.
- **Month view** Displays a fixed weekday header with abbreviated day names from Sunday through Saturday and arranges the dates in a grid below it.
- **Month navigation** Changes the displayed month when the user clicks and drags the calendar left or right.
- **Day cell states** Highlights a day number with a gray background on hover and a blue background on selection. The current date is highlighted by default and remains blue when another date is selected.
- **Custom day content** Displays an activity indicator below the dates using daily move, exercise and stand data from an array of records, demonstrating how day cells can render dynamic content based on the date. The indicator is three rings, one inside the other: red for move, green for exercise, and blue for stand. The dates from 6 days before today to 7 days after today have one.
- **Adjacent months** Shows dates from the previous and next months in a muted style. Selecting one navigates the calendar to the corresponding month.

## Best for

- **Activity tracking** Showing daily progress, exercise totals, completed habits, or other date-based metrics directly in the calendar.
- **Availability calendars** Indicating available, limited, or unavailable dates before the user makes a selection.
- **Booking and pricing** Displaying daily prices, promotions, capacity, or booking status alongside each date.
- **Deadlines and milestones** Marking due dates, project milestones, or days with scheduled work in a compact monthly view.
- **Operational monitoring** Surfacing daily counts, status indicators, or exceptions so users can identify dates that need attention.
