To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/customize-marked-day-shapes#).

## Demo description

The default shape of day marks is a dot. If you want to mark a day for something you can add one or more colored dots through the marked option. There are cases when you might want to change the shape of the marks or use different marks that carry specific meaning.

When you want to update the shape you can simply use CSS and override the styling: `.mbsc-calendar-marks .mbsc-calendar-mark { /* your custom override */ }`.

If you need to show different shapes, you can pass a custom CSS class in the `markCssClass` property of the marked option. Use it to show triangles, squares and dots for different marks.

- **What else can you use to add extra information to the day cells?** [Learn how to add labels and color days →](https://demo.mobiscroll.com/react/range/dots-colors-labels#)

## Related demos

- [Learn how to add labels and color days →](https://demo.mobiscroll.com/react/range/dots-colors-labels#)

## Implementation instructions

- Set `controls: ['calendar']`, `select: 'range'`, and `display: 'inline'` to render an inline range calendar.
- Pass `marked` as an array of `{ date, color }` entries (one entry per dot/mark; multiple entries can share the same `date` to show several marks on one day).
- Add `markCssClass` (e.g. `'square-mark'`, `'triangle-mark'`) to a `marked` entry to render a custom shape instead of the default dot; entries without `markCssClass` render as a colored dot.
- Define the shapes in CSS, after the library's CSS, with the selectors `.mbsc-calendar-mark.square-mark` and `.mbsc-calendar-mark.triangle-mark`, keyed off the class passed in `markCssClass`. The new class alone (`.square-mark`) isn't enough: in the iOS theme, the library's own rule for the dot is stronger.
- Both shapes have `border-radius: 0`. The triangle is a square turned by 45 degrees, with its lower half cut off by the row of the marks: `width: 8px; height: 8px; transform: rotate(45deg); transform-origin: left bottom; position: relative; top: -2px; right: 1px`.
- To restyle the default dot shape globally instead of per-mark, override `.mbsc-calendar-marks .mbsc-calendar-mark` in CSS, also after the library's CSS.

## What this demo shows

- This demo shows an inline date range picker calendar month view with custom-shaped marked dots.
- **Inline date range picker** This example embeds the date range picker directly in the page without an input by using inline display mode.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Marked days** The default shape of day marks is a dot. You can add one or more colored dots to a date through the `marked` option. In cases where different marks need to carry specific meanings, you can customize their shape using CSS and override the default styling. The demo marks ten days of the current month with squares, triangles, and dots in different colors. The 6th has one of each, the 16th a square and a triangle.

## Best for

- **Event calendars** Use different shapes to distinguish meetings, deadlines, holidays, and other event types.
- **Availability calendars** Mark available, unavailable, or partially available dates with visually distinct indicators.
- **Booking and reservation calendars** Show dates with reservations, special rates, promotions, or limited availability.
- **Task and deadline tracking** Use custom marks to differentiate tasks, milestones, reminders, and due dates.
- **Status-based calendars** Represent different statuses or categories with shapes in addition to colors, making calendar information easier to scan and distinguish.
