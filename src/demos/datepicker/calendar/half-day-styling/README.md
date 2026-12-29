To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/half-day-styling#).

## Demo description

In situations when you need to style the days a little differently you'll get built-in tools for setting [background color, highlight color, add day marks or labels](https://demo.mobiscroll.com/react/calendar/dots-colors-labels#).

But sometimes that is not enough. Luckily you can use the `cellCssClass` property of the `colors` option to pass a CSS class that will be added to the day cell and apply any custom styling you write in CSS. These days can be recurring days, ranges or individual days.

You can use the `cellCssClass` in combination with custom cell `background` to highlight a range of days and show the ends as check-in and check-out days.

## Implementation instructions

- Use `controls: ['calendar']` and `display: 'inline'` on a single inline datepicker.
- Pass an array to `colors`. For half-colored "check-in"/"check-out" cells, use single-date entries with `cellCssClass` (e.g. `{ date: ..., cellCssClass: 'check-in' }`, `{ date: ..., cellCssClass: 'check-out' }`) instead of `background`/`highlight`. For the solid-colored days between them, use a `{ start, end, background: '#46c4f3' }` entry, from the day after the check-in to the day before the check-out.
- Define the diagonal half-day look with CSS `linear-gradient` backgrounds. Target the custom class combined with Mobiscroll's direction classes: `.mbsc-datepicker .mbsc-calendar-cell.mbsc-ltr.check-in { background: linear-gradient(to left top, #46c4f3 50%, transparent 50%) no-repeat; }`, and the inverted gradient (`transparent 50%, #46c4f3 50%`) for `.mbsc-datepicker .mbsc-calendar-cell.mbsc-ltr.check-out`. The variants for right-to-left (`.mbsc-rtl.check-in` and `.mbsc-rtl.check-out`) use `to right bottom` instead of `to left top`.
- Also set `border-color: #46c4f3` on the LTR check-out and the RTL check-in cells (`.mbsc-datepicker .mbsc-calendar-cell.mbsc-ltr.check-out`, `.mbsc-datepicker .mbsc-calendar-cell.mbsc-rtl.check-in`), so that the color reaches the edge of the cell. For the Windows theme, the demo sets it to `transparent` (`.mbsc-datepicker .mbsc-calendar-cell.mbsc-windows.check-in`, `.mbsc-datepicker .mbsc-calendar-cell.mbsc-windows.check-out`).

## What this demo shows

- An inline date picker calendar with a month view and custom day cell styling.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right move between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar horizontally to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. Selecting a day highlights its number with a blue background. The current date remains highlighted in blue when another date is selected.
- **Custom day cell styling** The `cellCssClass` property and a custom cell `background` highlight a date range and distinguish its check-in and check-out dates: the 12th and the 16th of the current month are half colored, with a diagonal split, and the days between them have a solid blue background.
- **Adjacent months** Dates from the previous and next months use a muted style. Selecting one moves the calendar to the corresponding month.

## Best for

- **Accommodation booking** Distinguishing check-in and check-out dates within a selected stay.
- **Availability calendars** Marking available, unavailable, or partially available dates with custom styles.
- **Date-based pricing** Highlighting dates with special rates, discounts, or pricing tiers.
- **Deadlines and milestones** Drawing attention to due dates, release dates, or other important days.
