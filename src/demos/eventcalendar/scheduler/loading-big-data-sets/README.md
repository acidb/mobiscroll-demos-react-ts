To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/loading-big-data-sets#).

## Demo description

The scheduler supports virtual horizontal and vertical scrolling. The view virtualization makes it possible to work with many resources across long date ranges.

The following example shows that navigating 20 resources across a whole month with about 2,000 events doesn't pose any problems for the browser, neither on mobile nor on desktop.

View virtualization is enabled by default and doesn't need to be turned on explicitly. The `virtualScroll` option turns it off.

## Implementation instructions

- Use `view: { scheduler: { type: 'month', timeCellStep: 15, timeLabelStep: 15 } }` with `groupBy: 'date'` — a month view with 15-minute cells and labels. The columns are grouped by day: each day has one column for each resource.
- Programmatically generate 20 resources once, before the calendar is created: loop `i = 1..20`, push `{ id: i, name: 'Resource ' + i }`. Pass them to the `resources` option.
- Handle `onPageLoading`: it generates 2,000 random events for the currently visible month on the initial load and on every page navigation.
- Extract `year` and `month` from `args.firstDay.getFullYear()` / `args.firstDay.getMonth()`.
- Wrap the generation loop in `setTimeout` (no delay) to defer heavy computation off the current render cycle.
- For each event, pick a random `day` of the month, `resource`, `color` (from `#ff0101`, `#239a21`, `#8f1ed6`, `#01adff`, `#d8ca1a`), `startHour` (0–22), and `startMinute` (multiples of 15), then compute `end` as 2–8 × 15-minute blocks after `start`. The `title` is `'Event ' + i`. Skip any event whose end is on the next day — all generated events stay within a single day, so there are a few less than 2,000.
- After the loop, inside the `setTimeout` callback, set the events state to the new array. Pass the state to the `data` option.
- View virtualization is enabled by default — no explicit configuration needed. Only `virtualScroll: false` in `view: { scheduler: { ... } }` turns it off.
- The calendar fills the height that it gets and scrolls inside it.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A desktop monthly scheduler layout with a fixed month strip at the top, repeated resources for each day, a fixed all-day row below it, and a scrollable scheduler time grid for the selected month.
- **Virtual scroll** The scheduler supports virtual horizontal and vertical scrolling. The view virtualization makes it possible to work with many resources across long date ranges.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between months and jump back to the current day.
- **Month view** The fixed strip below the header displays the days of the selected month, with the current date highlighted by a blue circle, when the current month is shown.
- **Resources**: Each day repeats the same 20 resources.
- **All-day events** A dedicated row for all-day events stays fixed above the time grid. It is empty here, because all generated events are timed.
- **Time grid** The scheduler grid scrolls vertically through the hours of the day, in steps of 15 minutes, and horizontally through the days of the month and their resources.
- **Timed events** Timed events are displayed in the monthly scheduler grid as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue current-time line appears across the time grid, when the current month is shown.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Virtual scrolling** Demonstrating how horizontal and vertical virtual scroll works with the scheduler.
