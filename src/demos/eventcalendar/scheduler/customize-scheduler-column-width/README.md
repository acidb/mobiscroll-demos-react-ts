To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/customize-scheduler-column-width#).

## Demo description

Customize the width of scheduler columns using the `.mbsc-schedule-col-width` CSS class. This allows you to define fixed or dynamic column widths to fit your layout needs.

When using resources, the defined width is applied to resource columns. If no resources are present, it applies to day columns instead.

- **Interested in individually adjusting resource widths?** [Discover how &#8594;](https://demo.mobiscroll.com/react/scheduler/dynamic-content-based-resource-width#)

## Implementation instructions

- Use `view: { scheduler: { type: 'month', startTime: '08:00', endTime: '20:00', allDay: false } }` — a monthly scheduler with a custom visible time range and the all-day row hidden.
- Define 6 resources, each with `id`, `name`, and `color`: Bart (`#328E39`), Jake (`#00AABB`), Carl (`#EA72C0`), Dana (`#FF5733`), Evan (`#3366FF`), and Faye (`#FFD700`), with the ids 1 to 6. Set `groupBy: 'date'` so the days are the primary group, and each day has the six resources as its columns.
- Maintain two event datasets with dates relative to today: one with `resource` references (for resource mode) and one without (for no-resource mode). In the first one, each resource has one event a day, from 3 days before today to 3 days after it. The second one has events from 14 days before today to 14 days after it, but none today.
- **Column width**: The `.mbsc-schedule-col-width` CSS class sets the width of the columns. Scope a rule for each width with a class of your own: `.mds-col-width-small .mbsc-schedule-col-width { width: 50px; }`, `.mds-col-width-medium .mbsc-schedule-col-width { width: 100px; }`, and `.mds-col-width-large .mbsc-schedule-col-width { width: 150px; }`. When resources are active, it controls the resource column width; without resources, it controls the day column width.
- Keep the selected width (`small`, `medium` or `large`, at the start `small`) in state, and pass the class to the calendar as `cssClass={'mds-col-width-' + width}`. The columns follow the state.
- Build the two controls from a `SegmentedGroup` with a `value` and its `Segmented` items, which have the values `small`, `medium`, `large` and `on`, `off`. In the change event of each group, set the state from `ev.target.value`.
- With resources, pass the six resources to `resources` and the first dataset to `data`. Without resources, pass an empty array to `resources` and the second dataset to `data`. Switch both from the same state.
- The demo doesn't move the calendar after a switch. When the resources are switched, the scheduler keeps its scroll position in pixels, so other days come into view. The Today button leads back to the current day.
- Put everything into a `Page`, and in it into a flex column, an element with the class `mbsc-flex-col`. The two groups get the class `mbsc-flex-none`, and the calendar comes below them. The `Page` and the flex column get `height: 100%`, and so does every element around them, up to the page (`html` and `body`). The calendar then takes the rest of the height and scrolls inside it.

## What this demo shows

- A desktop monthly scheduler layout with a fixed month strip, repeated resources for each day, and a scrollable 12-hour time grid for the selected month. Two segmented controls stand above it, one below the other.
- **Column width switcher**: The first segmented control lets users switch between `50px`, `100px`, and `150px` scheduler column widths.
- **Default width**: The `50px` column width option is selected by default.
- **Column width behavior**: When resources are shown, the configured width applies to resource columns, and a day is as wide as its six resources together. When resources are hidden, the same width applies to day columns.
- **Resource toggle**: The second segmented control switches between `With resources` and `Without resources`.
- **Default resource mode**: Resources are shown by default.
- **No-resource mode**: Switching to the no-resource option updates the scheduler so resource columns are no longer displayed, and shows other events.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between months, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Month strip**: The fixed strip below the header displays the days of the selected month. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **Resources**: Each day shows the same resources: Bart, Jake, Carl, Dana, Evan, and Faye.
- **Resource columns**: Each resource has its own column inside the day column when resources are enabled.
- **Time grid**: The scheduler displays time from 8 AM to 8 PM. It has no all-day row.
- **Scrolling behavior**: The scheduler can be scrolled vertically through the time grid and horizontally across the days of the month and their resource columns. It opens at the current day.
- **Timed events** Timed events are displayed in the monthly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Event interaction** Hovering an event highlights it.
- **Event selection**: Clicking an event highlights the selected event.

## Best for

- **Scheduler column sizing**: Showing how to customize scheduler column width with fixed pixel values.
- **Dense desktop schedules**: Working with month-based scheduler views that need horizontal and vertical scrolling.
