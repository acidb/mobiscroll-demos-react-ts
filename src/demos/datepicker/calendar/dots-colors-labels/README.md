To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/dots-colors-labels#).

## Demo description

You can highlight days, mark them with colored dots, add labels or completely color the background of the days using the `marked`, `colors` and `labels` options.
This offers means to add more information to the calendar that could be valuable to users. While you can use the `colors` along with `marked` and `labels`, the latter two are mutually exclusive because they get rendered in the same place on the UI.

You can add them as `exact dates`, `ranges` or specify `recurring rules`. The `recurring` object supports [different ways to describe the rules](https://demo.mobiscroll.com/react/calendar/recurring-values#).

The passed date-times can also contain timezone data which requires a `timezonePlugin` to be interpreted correctly.
[Check out how timezones work](https://demo.mobiscroll.com/react/calendar/setting-the-picker-timezone#) in the calendar.

Use the `onPageLoading` lifecycle event to load the data at runtime. You can [learn about lifecycle events](https://demo.mobiscroll.com/react/calendar/event-hooks#) and places where to drop logic to customize the experience.

- **Looking to show event data and use multiple labels?** [Check out the event calendar →](https://demo.mobiscroll.com/react/eventcalendar/event-labels#)

## Related demos

- [Check out the event calendar →](https://demo.mobiscroll.com/react/eventcalendar/event-labels#)

## Implementation instructions

- Use `controls: ['calendar']` and `display: 'inline'` for all three calendars. Each of them sets one of the options `marked`, `colors` and `labels`.
- **Marked days**: pass an array to `marked`, each entry with `date` (or a `recurring` rule) and `color` — renders as one or more small colored dots below the date. Multiple entries can share the same `date` to show several dots. Without `color`, the dot has the default color of the theme.
- **Cell backgrounds**: pass an array to `colors`, each entry with `date` (or `recurring`) and `background` (rectangular cell background color).
- **Also possible, not in this demo:** `highlight` instead of `background` gives a circular highlight around the day number. An entry can also set both.
- **Labels**: pass an array to `labels`, each entry with `date` (or `recurring`), `title`, and `color` — renders a colored text label below the date.
- **Also possible, not in this demo:** `textColor` sets the color of the label's text.
- `marked` and `labels` are mutually exclusive — set one or the other, since both render in the same place below the date number. When both are set, only the labels are shown. `colors` can be combined with either.
- All three options (`marked`, `colors`, `labels`) accept a `recurring` object instead of a fixed `date` for repeating entries, e.g. `{ recurring: { repeat: 'yearly', month: 5, day: 1 } }`.
- For several days in a row, use `start` and `end` instead of `date`, as the demo does from the 15th to the 18th of the next month. The last day is included.
- **Also possible, not in this demo: changes at runtime.** Set the `marked`, `colors`, or `labels` option to a new array. Each option can be set independently, and `null` clears it.

## What this demo shows

- These inline examples demonstrate different ways to highlight or mark dates on the date picker calendar. The three calendars are next to each other, or below each other on a narrow screen.
- **Header navigation** The month and year label in the top left opens a month and year picker. The blue previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with the dates arranged in a grid below it.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is highlighted by default and remains blue when the user selects another date.
- **Adjacent months** Dates from the previous and next months appear with a muted style. Selecting one navigates the calendar to the corresponding month.
- **Marked days** The `Marked days` calendar displays one or more colored dots below configured dates, for example four dots on the 13th of the current month.
- **Colored days** The `Colored days` calendar adds rectangular background colors to configured dates, filling the whole cell.
- **Labels** The `Labels` calendar displays colored labels with a short text below configured dates, such as `Concert` on the 3rd of the current month.
- **Ranges and recurring dates** Each calendar also has an entry for four days in a row, from the 15th to the 18th of the next month (`Conference` in the `Labels` calendar), and entries that repeat every year, such as December 25.

## Best for

- **Availability calendars** Highlight available, unavailable, or limited-availability dates in booking and reservation flows.
- **Deadlines and milestones** Mark due dates, release dates, or other important dates while users choose a date.
- **Status indicators** Use colored dots to show one or more compact statuses without replacing the date number.
- **Date-specific context** Use labels when short text provides more useful context than a marker alone.
- **Recurring schedules** Apply consistent visual cues to repeating dates, such as weekly service days or recurring availability.
