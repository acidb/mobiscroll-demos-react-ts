To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/show-cell-summary-on-hover#).

## Demo description

This demo demonstrates how to surface detailed cell summaries through tooltips when hovering over schedule cells.

Using `onCellHoverIn` and `onCellHoverOut` events, each tooltip dynamically displays the total number of events, invalid and colors in the hovered cell.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', startTime: '08:00', endTime: '18:00', timeCellStep: 30 } }`. No resources — this is a single-column scheduler. No create or drag interactions.
- Define 17 events, Task 1 to Task 17, each with `title`, `start` and `end`, on dates counted from the current day (three days before to four days after). Task 12, tomorrow 18:00–20:00, is outside of the visible hours, so it never shows. They have no color, so they get the default blue. Let some of them overlap: on the current day 8:00–11:00, 9:00–12:00, 10:00–12:00, 10:00–13:00 and 10:00–14:00.
- Define 5 `invalid` ranges: two days ago 12:00–13:00, yesterday 8:00–10:00, today 13:00–15:00, tomorrow 15:00–17:00, and `{ start: '10:00', end: '11:00', recurring: { repeat: 'weekly', weekDays: 'TU,TH,SA,SU' } }`.
- Define 8 `colors` entries, all with `cssClass: 'mds-cell-summary-color'`, which draws the stripes: yesterday 12:00–14:00, today 10:00–12:00, tomorrow 8:00–11:00, in two days 14:00–17:00, and four with `recurring: { repeat: 'weekly', weekDays }`: `'MO,FR'` 8:00–9:00, `'TU,TH'` 14:00–16:00, `'FR'` 10:00–12:00, `'SU,SA'` 16:00–17:00.
- Keep the text and the three numbers of the tooltip in state, and also its anchor and whether it is open.
- **`onCellHoverIn`**: compute the cell's end time by creating a copy of `args.date` and adding 30 minutes to it (the same as `timeCellStep`). Format the date label as `formatDate('DDDD MMM D, YYYY, h:mm A - ', args.date) + formatDate('h:mm A', endDate)`, with `formatDate` from `@mobiscroll/react`. Read the counts from the lengths of `args.events`, `args.invalids` and `args.colors`, which can be missing: then the count is 0. Set the anchor to `args.target` and the open state to `true`.
- **`onCellHoverOut`**: set the open state to `false`, which closes the tooltip.
- **Tooltip popup**: a `Popup` next to the calendar, with `anchor`, `isOpen` and `onClose` (set the open state to `false` there, too), and with `display: 'anchored'`, `showOverlay: false`, `touchUi: false`, `scrollLock: false`.
- **Content of the tooltip**: a title element with the formatted date and time range, then a row of three equal columns (`mbsc-flex`, each column `flex: 1`) with "Events", "Invalid", and "Colors" as labels (`mbsc-txt-muted`) and the number below each.
- Give the calendar a class of your own with `cssClass`, such as `mds-cell-summary-on-hover`, and start the CSS rules for the calendar's own elements with it.
- **CSS for the calendar**: `.mds-cell-summary-on-hover .mbsc-schedule-events.mbsc-ltr` gets `right: 20px`, so a strip of each cell stays free next to the events (in right-to-left languages `.mbsc-rtl` and `left: 20px`). `.mds-cell-summary-on-hover .mbsc-schedule-item:hover` gets `box-shadow: 0 1px 6px 3px rgba(0, 0, 0, .2)`.
- **CSS for the colored cells**: `.mds-cell-summary-color` gets `background: repeating-linear-gradient(-45deg, #cce9d3, #cce9d3 10px, #c5dfc1 10px, #c5dfc1 20px)` and `opacity: .5`.
- **CSS for the tooltip**: the title is `15px` with `font-weight: 600` and `margin-bottom: 10px`, the numbers have `font-weight: 500`, `opacity: .8` and `margin-top: 5px`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its whole time grid, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid from 8 AM to 6 PM for the selected week.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the seven days of the selected week. The current day is marked by a blue circle in the iOS and Material themes, and by a blue line above it in the Windows theme.
- **All-day row** A dedicated row for all-day events stays fixed above the time grid. It is empty here, because the sample data has no all-day events.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected week, in cells of 30 minutes. It opens at the current time.
- **Invalid cells** Disabled time grid cells are shown with a gray background.
- **Colored cells** Colored time grid ranges are shown with a light green striped background.
- **Timed events** Timed events are displayed in the weekly scheduler grid as blue cards with the title, such as Task 5, and the exact start and end time below it. The iOS and Windows themes add a blue stripe on the left side of the card, and the iOS theme shows the title in bold. The right edge of each day stays free, so the cells can also be hovered next to an event.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts. On the current day, five of them overlap at 10 AM.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current day.
- **Cell summary tooltip** Hovering a cell of the time grid gives it a shadow and opens a tooltip next to it. It shows the day and the time range of the cell, such as `Wednesday Dec 30, 2026, 10:00 AM - 10:30 AM`, and below it the number of `Events`, `Invalid`, and `Colors` in the cell. It closes when the pointer leaves the cell. The events and the all-day row open no tooltip.
- **Event interaction** Hovering an event highlights it, and clicking it selects it.

## Best for

- **Healthcare scheduling** Display appointments, unavailable periods, and special hours in one weekly scheduler view, with a count for each time slot.
- **Workforce and shift planning** See at a glance how many tasks overlap in a time slot, and whether it is blocked.
- **Facility and resource booking** Show the reservations of a room or a machine with blocked periods and special availability, and sum them up for each slot.
- **Field service and maintenance planning** Show technician visits and service appointments while making restricted time periods visible.
- **Education and training schedules** Show classes and recurring weekly sessions alongside holidays or unavailable periods.
- **Manufacturing and production planning** Show the jobs of a week while highlighting maintenance windows and downtime.
