To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/dots-colors-labels#).

## Demo description

You can highlight days, mark them with colored dots, add labels or completely color the background of the days using the `marked`, `colors` and `labels` options.
This offers means to add more information to the calendar that could be valuable to users. While you can use the `colors` along with `marked` and `labels`, the latter two are mutually exclusive because they get rendered in the same place on the UI.

You can add them as `exact dates`, `ranges` or specify `recurring rules`. The `recurring` object supports [different ways to describe the rules](https://demo.mobiscroll.com/react/range/recurring-values#).

The passed date-times can also contain timezone data which requires a `timezonePlugin` to be interpreted correctly.
[Check out how timezones work](https://demo.mobiscroll.com/react/range/setting-the-picker-timezone#) in the range.

Use the `onPageLoading` lifecycle event to load the data at runtime. You can [learn about lifecycle events](https://demo.mobiscroll.com/react/range/event-hooks#) and places where to drop logic to customize the experience.

## Implementation instructions

- Set `select: 'range'`, `controls: ['calendar']`, `display: 'inline'`, and `showRangeLabels: false` for all three calendars. The last one hides the start and end fields above the calendar. Each calendar sets one of the options `marked`, `colors` and `labels`.
- Use the `colors` option for cell backgrounds: pass an array of `{ date, background }` entries for a rectangular cell background. An entry can also combine `background` with a `recurring` rule instead of a fixed `date` (e.g. `{ recurring: { repeat: 'yearly', month: 12, day: 25 }, background: '#e88080' }`).
- **Also possible, not in this demo:** `highlight` instead of `background` gives a circular highlight around the day number. An entry can also set both.
- Use the `marked` option for colored dots: an array of `{ date, color }` (or `{ recurring: {...}, color }`) entries; multiple entries sharing the same `date` render multiple dots on that day. Without `color`, the dot has the default color of the theme.
- Use the `labels` option for text labels below a date: an array of `{ date, title, color }` entries (or `{ recurring: {...}, title, color }`), where `color` sets the label background.
- **Also possible, not in this demo:** `textColor` sets the color of the label's text.
- `marked` and `labels` are mutually exclusive — set one or the other, since both render in the same place below the date number. When both are set, only the labels are shown. `colors` can be combined with either.
- All three options accept exact dates, `{ start, end }` ranges, or `recurring` rule objects (e.g. `{ repeat: 'yearly', month, day }`) for the `date`/range key. The last day of a range is included.
- **Also possible, not in this demo: changes at runtime.** Set the `marked`, `colors`, or `labels` option to a new array. Each option can be set independently, and `null` clears it.

## What this demo shows

- These inline examples demonstrate different ways to highlight or mark dates on the date range picker. The three calendars are next to each other, or below each other on a narrow screen.
- **Marked days** The `Marked days` calendar displays one or more colored dots below configured dates, for example four dots on the 13th of the current month.
- **Colored days** The `Colored days` calendar adds rectangular background colors to configured dates, filling the whole cell.
- **Labels** The `Labels` calendar displays colored labels with a short text below configured dates, such as `Concert` on the 3rd of the current month.
- **Ranges and recurring dates** Each calendar also has an entry for four days in a row, from the 15th to the 18th of the next month (`Conference` in the `Labels` calendar), and entries that repeat every year, such as December 25.
- **Inline date range picker** Display the date range picker directly on the page without an input by using inline display mode.
- **No start and end fields** The `Start` and `End` fields that a range picker has above the calendar header are hidden in all three.
- **Header navigation** Open the month and year picker from the label in the upper-left corner, or use the previous and next arrow buttons to navigate between months.
- **Month view** View dates in a grid below a fixed weekday header with abbreviated day names from Sunday through Saturday.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hover over a day to highlight its number with a gray background. The first selected day sets the range start, and the second sets the range end. Both are highlighted in blue, with a light blue band between them.
- **Current date** The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.

## Best for

- **Availability calendars** Highlight available, unavailable, or limited-availability dates in booking and reservation flows.
- **Deadlines and milestones** Mark due dates, release dates, or other important dates while users choose a date.
- **Status indicators** Use colored dots to show one or more compact statuses without replacing the date number.
- **Date-specific context** Use labels when short text provides more useful context than a marker alone.
- **Recurring schedules** Apply consistent visual cues to repeating dates, such as weekly service days or recurring availability.
