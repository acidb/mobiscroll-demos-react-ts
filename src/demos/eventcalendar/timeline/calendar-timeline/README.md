To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/calendar-timeline#).

## Demo description

Get an overview across all resources over a full month. Easily zoom in by controlling the `timeCellSteps` and `timeLabelSteps` as seen in [this example](https://demo.mobiscroll.com/react/timeline/daily-weekly-monthly-yearly-timeline#). By default the `timeline: { type: 'month' }` as configured under the view option renders with daily horizontal resolution.

## Implementation instructions

- Use `timeline: { type: 'month' }` under the `view` option to render a horizontal timeline with one column per day spanning the full current month. This is the default resolution for a monthly timeline — no `timeCellSteps` or `timeLabelSteps` adjustment is needed for a daily-column view.
- Define a `resources` array where each entry has an `id`, a `name`, and a `color`. The color is applied to all events on that resource row by default.
- Assign each event a `resource` field matching a resource `id`, plus `start`, `end`, and `title`. Use relative date offsets from the current month (e.g. the 2nd, the 10th–15th) so events remain visible regardless of when the demo is opened.
- No custom renderers, interactions, or remote data loading are required — the default timeline layout handles the resource column, event blocks, and navigation controls.

## What this demo shows

- A desktop monthly timeline layout with days arranged horizontally and resources arranged vertically on the left.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Day headers** Displays day numbers with abbreviated weekday names for each timeline column.
- **Resources** Shows multiple resources vertically on the left side of the timeline, from Resource A through Resource O, as individual rows.
- **Event cards** Renders events as colored cards with a colored stripe on the left, the exact start and end time above the title, and the event title shown in bold.
- **Date positioning** Positions events according to both their assigned resource and exact date and time range.
- **Event interaction** Highlights events on hover and shows drag and resize handles for repositioning or changing duration.
- **Event selection** Selects and highlights an event when it is clicked.
- **Event creation** Creates a new event by double-clicking the timeline or by clicking and dragging on it.
- **Vertical scrolling** Supports a scrollable resource area so many resources can be displayed in one timeline.
- **Horizontal scrolling** Supports horizontal timeline scrolling for navigating a larger date range.

## Best for

- **Monthly resource overview** Visualizing resource availability across an extended date range.
- **Resource planning** Comparing scheduled work across many resources in a single timeline.
- **Mixed event durations** Displaying single-day, multi-day, and longer events together in the same timeline.
- **Dense resource layouts** Working with many resource rows while keeping the timeline readable through scrolling.
- **Interactive scheduling** Creating, selecting, moving, and resizing events directly on the timeline.
