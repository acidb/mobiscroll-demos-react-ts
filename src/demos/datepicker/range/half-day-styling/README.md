To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/half-day-styling#).

## Demo description

In situations when you need to style the days a little differently you'll get built-in tools for setting [background color, highlight color, add day marks or labels](https://demo.mobiscroll.com/react/range/dots-colors-labels#).

But sometimes that is not enough. Luckily you can use the `cellCssClass` property of the `colors` option to pass a CSS class that will be added to the day cell and apply any custom styling you write in CSS. These days can be recurring days, ranges or individual days.

You can use the `cellCssClass` in combination with custom cell `background` to highlight a range of days and show the ends as check-in and check-out days.

## Implementation instructions

- Use `controls: ['calendar']`, `select: 'range'`, and `display: 'inline'` to show an inline range calendar.
- Use the `colors` option's `cellCssClass` property on single-date entries (e.g. `{ date, cellCssClass: 'check-in' }`, `{ date, cellCssClass: 'check-out' }`) to attach a custom CSS class to specific day cells for fully custom styling beyond `background`/`highlight`.
- Use a `{ start, end, background: '#46c4f3' }` entry in the same `colors` array to fill the days between them with a solid background color, from the day after the check-in to the day before the check-out.
- Define the diagonal half-day look with CSS `linear-gradient` backgrounds. Target the custom class combined with Mobiscroll's direction classes: `.mbsc-datepicker .mbsc-ltr.check-in { background: linear-gradient(to left top, #46c4f3 50%, transparent 50%) no-repeat; }`, and the inverted gradient (`transparent 50%, #46c4f3 50%`) for `.mbsc-datepicker .mbsc-ltr.check-out`. The variants for right-to-left (`.mbsc-rtl.check-in` and `.mbsc-rtl.check-out`) use `to right bottom` instead of `to left top`.
- Also set `border-color: #46c4f3` on the LTR check-out and the RTL check-in cells (`.mbsc-datepicker .mbsc-ltr.check-out`, `.mbsc-datepicker .mbsc-rtl.check-in`), so that the color reaches the edge of the cell. This rule has to come after the library's CSS: in the iOS theme, the library's own rule for the border is just as strong. For the Windows theme, the demo sets it to `transparent` (`.mbsc-datepicker .mbsc-windows.check-in`, `.mbsc-datepicker .mbsc-windows.check-out`).
- `date`, `start`, and `end` accept `'YYYY-MM-DD'` strings (or JS Date objects); `cellCssClass` and `background` can be combined with `recurring` rules the same way as fixed dates.

## What this demo shows

- An inline date range picker calendar with a month view and custom day cell styling.
- **Inline date range picker** This example embeds the date range picker directly in the page without an input by using inline display mode.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Custom day cell styling** The `cellCssClass` property and a custom cell `background` highlight a date range and distinguish its check-in and check-out dates: the 12th and the 16th of the current month are half colored, with a diagonal split, and the days between them have a solid blue background.

## Best for

- **Accommodation booking** Distinguishing check-in and check-out dates within a selected stay.
- **Availability calendars** Marking available, unavailable, or partially available dates with custom styles.
- **Date-based pricing** Highlighting dates with special rates, discounts, or pricing tiers.
- **Deadlines and milestones** Drawing attention to due dates, release dates, or other important days.
