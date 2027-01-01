To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/control-number-of-concurrently-shown-events#).

## Demo description

The scheduler renders all concurrent (overlapping) events by default, and the available horizontal space will be divided between them.
When there are a lot of concurrent events, displaying all of them isn't always helpful.

A maximum number of concurrent events can be set by passing a number to the `maxEventStack`
property of the `view.scheduler` option.

Alternatively `maxEventStack: 'auto'` can also be set, in this case the value will be determined automatically,
based on the available horizontal space.
It's possible to also set a minimum event width, using the `minEventWidth` property of the `view.scheduler` option.
If not specified, it defaults to 50px;

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, maxEventStack: 2 } }` — a weekly scheduler with the all-day row hidden. `maxEventStack: 2` limits visible concurrent events per time slot to 2; excess overlapping events are collapsed behind a "+N" button, and the calendar opens the popover with the hidden events by itself.
- `maxEventStack` accepts a number (hard cap), `'all'` (the default, no limit) or `'auto'` (limit determined by available horizontal space). When using `'auto'`, set `minEventWidth` on the same `view.scheduler` object to control the minimum column width allocated per event, in pixels; it defaults to 50 if omitted.
- Define events as inline static data in the `data` option. Use `new Date(year, month, day ± N, hour)` offsets to anchor events relative to today, and RRULE strings (e.g., `recurring: 'FREQ=WEEKLY;BYDAY=MO,TH'`) with times such as `start: '20:00'` and `end: '22:00'` for recurring events.
- Make the overlaps visible with three or more events at the same time. The demo has "Webinar" 14–18, "Solution Brainstorm" 16–20 and "Pizza Night" 17–19 for yesterday, and "Status update meeting" 10–14, "Friends binge marathon" 10–16, "Mtg. with Martin" 11–14 and "Road-to-Success Workshop" 12–18 for today. Each event has its own `color`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top and a scrollable scheduler time grid for the selected week. It has no all-day row.
- **Limited events** At most two overlapping events are shown side by side. The demo has overlapping events yesterday, today and tomorrow.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week, Sunday to Saturday. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **Time grid** The scheduler grid scrolls vertically through the 24 hours of the selected week. It opens at the current time.
- **Timed events** Timed events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **More events button** The events above the limit are collapsed into a narrow gray column with a `+X` label, where `X` is the number of hidden events. The column covers the time of the hidden events. Yesterday, for example, it says `+1`.
- **Popover interaction** Clicking the `+X` label opens a popover that lists the hidden events, with their start and end times.
- **Current time** A line across the time grid marks the current time. The time stands at its left end, and a small blue dot on the line marks the current date.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Healthcare scheduling** Keeping a week of doctor appointments, consultations, and overlapping patient visits readable.
- **Field service and maintenance planning** Showing service calls and on-site appointments when multiple jobs can happen at the same time.
- **Educational institutions** Organizing class schedules, office hours, and tutoring sessions throughout the week.
