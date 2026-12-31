To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/calendar-timeline#).

## Demo description

Get an overview across all resources over a full month. Easily zoom in by controlling the `timeCellSteps` and `timeLabelSteps` as seen in [this example](https://demo.mobiscroll.com/react/timeline/daily-weekly-monthly-yearly-timeline#). By default the `timeline: { type: 'month' }` as configured under the view option renders with daily horizontal resolution.

## Implementation instructions

- Use `view: { timeline: { type: 'month' } }` to render a horizontal timeline with one column per day spanning the full current month. This is the default resolution for a monthly timeline: no `resolutionHorizontal`, `timeCellStep` or `timeLabelStep` is needed for a daily-column view.
- Define a `resources` array where each entry has an `id`, a `name`, and a `color`. The color is applied to all events on that resource row by default. The demo has 15 resources with the ids 1 to 15, Resource A to Resource O.
- The colors, from Resource A to Resource O: `#e20000`, `#76e083`, `#4981d6`, `#e25dd2`, `#1dab2f`, `#d6d145`, `#34c8e0`, `#9dde46`, `#166f6f`, `#f7961e`, `#34c8e0`, `#af0000`, `#446f1c`, `#073138`, `#4caf00`.
- Assign each event a `resource` field matching a resource `id`, plus `start`, `end`, and `title`, and pass the events as `data`. Compute the dates from the current year and month (e.g. the 2nd, the 10th–15th), so that events remain visible regardless of when the demo is opened.
- The events, with their resource and their days in the current month. Where no hour is given, the event starts and ends at midnight, so the last day is not covered:
- Event 1 (Resource A): 2–5. Event 2 (Resource C): 10, 9 AM – 15, 3 PM. Event 3 (Resource D): 12–14. Event 4 (Resource E): 15, 7 AM – 20, 12 PM. Event 5 (Resource F): 3–10.
- Event 6 (Resource G): 10, 8 AM – 11, 8 PM. Event 7 (Resource G): 22–28. Event 8 (Resource O): 8–13. Event 9 (Resource J): 25–27. Event 10 (Resource L): 20–23.
- No custom renderers or remote data loading are required: the default timeline layout handles the resource column, event blocks, and navigation controls.
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The rows then stretch to fill it, or scroll inside the timeline when there are more than fit. Without a height, the calendar is as tall as its rows, and the page scrolls.
- With these steps, the events can be hovered and selected, but not changed. If users should move, resize or create events, set `dragToMove: true`, `dragToResize: true`, `dragToCreate: true` and `clickToCreate: true` (a double click on an empty place creates an event).

## What this demo shows

- A desktop monthly timeline layout with days arranged horizontally and resources arranged vertically on the left. It opens on the current month, scrolled to the current day.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between months and jump back to the current day.
- **Day headers** Displays the day number with the abbreviated weekday name for each timeline column, such as `10 Thu`, with the current day highlighted.
- **Resources** Shows 15 resources vertically on the left side of the timeline, from Resource A through Resource O, as individual rows, each with its own color.
- **Event cards** Renders ten events, Event 1 to Event 10, as cards in the color of their resource, with the event title and the exact start and end time below it.
- **Date positioning** Positions events according to both their assigned resource and exact date and time range. An event that starts at 9 AM starts inside the column of its day, not at its edge.
- **Event interaction** Highlights events on hover.
- **Event selection** Selects and highlights an event when it is clicked.
- **Vertical scrolling** The rows scroll inside the timeline when the calendar has a fixed height that is too small for all 15 of them.
- **Horizontal scrolling** Supports horizontal timeline scrolling for the days of the month that don't fit on the screen.

## Best for

- **Monthly resource overview** Visualizing resource availability across an extended date range.
- **Resource planning** Comparing scheduled work across many resources in a single timeline.
- **Mixed event durations** Displaying shorter and longer multi-day events together in the same timeline.
- **Dense resource layouts** Working with many resource rows while keeping the timeline readable through scrolling.
