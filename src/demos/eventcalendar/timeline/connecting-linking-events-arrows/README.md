To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/connecting-linking-events-arrows#).

## Demo description

Link events together, show dependency or event sequence through the
`connections` option.

Pass an array of connection objects where you can specify:

- `from`- The ID of the event where the connection starts
- `to`- The ID of the event where the connection ends
- `color`- Defines the color of the connection
- `arrow`- Defines the arrow style of the connection. Can be:
    + `'from'`- The arrow points to the starting event
    + `'to'`- The arrow points to the ending event
    + `'bidirectional'`- The arrow points to both events
    + `false`- No arrow is displayed
- `type`- Defines the type of the connection. Can be:
    + `'fs'`- finish-to-start: connects the finish of the starting event with the start of the ending event
    + `'sf'` - start-to-finish: connects the start of the starting event with the finish of the ending event
    + `'ss'` - start-to-start: connects the events' start times
    + `'ff'` - finish-to-finish: connects the events' finish times
- `cssClass` A custom css class to the connection SVG paths. E.g. if you want to render a dashed line in some cases or add hover effects, you can do it through a custom `cssClass`

## Implementation instructions

- Use `view: { timeline: { type: 'month' } }` — a full-month view.
- Define 6 resources in `resources`, with the `id`s 1 to 6, the names "Resource 1" to "Resource 6" and distinct colors: yellow `#fdf500`, orange-red `#ff4600`, red `#ff0101`, green `#239a21`, purple `#8f1ed6`, blue `#01adff`.
- Add 12 events to `data` ("Event 1" to "Event 12"), distributed in pairs across the 6 resources: events 1 and 2 on resource 1, events 3 and 4 on resource 2, and so on. Each has a numeric `id`, 1 to 12 — connections reference events by `id`. They have no `color`, so they get the one of their resource.
- Each event starts and ends at midnight on a day of the current month, so that they are in the view that opens. The days, from start to end: 1–4, 3–5, 6–8, 6–9, 9–11, 10–12, 13–16, 14–17, 18–20, 19–22, 22–26, 24–28.
- Pass a `connections` array as a separate calendar option (not part of `data`). Each connection object specifies `from` (source event id), `to` (target event id), `color`, and `arrow`. The demo uses all four `arrow` values to illustrate the differences:
- `'bidirectional'` — arrowheads on both ends: 1→2 (`green`), 5→4 (`blue`), 10→11 (`orange`)
- `'to'` — arrow points toward the target event: 2→3 (`orange`), 3→4 (`olive`)
- `'from'` — arrow points back toward the source event: 6→8 (`black`), 9→12 (`brown`)
- `false` — plain line, no arrowhead: 7→6 (`purple`), 8→10 (`green`), 10→9 (`red`)
- One connection (5→4) uses `cssClass: 'dashed-line'` to apply custom CSS rules to the SVG paths, rendering the line as a dashed line. Define `.dashed-line { stroke-dasharray: 5; }`. The arrowheads are paths with the same class, so keep their outline solid with `.dashed-line.mbsc-connection-arrow { stroke-dasharray: initial; }`.
- The default connection type is `'fs'` (finish-to-start) when `type` is omitted, as in all connections of the demo. The `type` option (`'fs'`, `'sf'`, `'ss'`, `'ff'`) controls which endpoints of the two events are joined.

## What this demo shows

- A desktop monthly timeline where days are arranged horizontally and resources are listed as rows on the left. It opens at the current date.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between months, and the Today button returns to the current date.
- **Month view** The strip below the header shows the days of the selected month, with the current date highlighted.
- **Resources** Six resources, Resource 1 to Resource 6, are shown as separate timeline rows.
- **Event cards** 12 events, Event 1 to Event 12, two in each row, appear as cards in the color of their resource, with a colored stripe on the left, a bold event title, and the exact start and end time below the title. They start and end at midnight, so each card says "12:00 AM - 12:00 AM".
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event connections** Ten connector lines visualize dependencies between events directly on the timeline.
- **Dependency direction** Arrows show predecessor and successor relationships so the execution order of scheduled tasks is easier to follow. Two lines have an arrow at the event where they end, two at the event where they start, three at both ends, and three have no arrow.
- **Cross-resource dependencies** Connections link events in the same row, and across different resources and dates.
- **Connection type** All ten connections are finish-to-start: the line leaves the first event at its end and reaches the second event at its start.
- **Connection styling** The lines have different colors: green, orange, olive, blue, black, purple, brown and red. The blue line between Event 5 and Event 4 is dashed, by a CSS class.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Task dependencies** Applications that need to show predecessor and successor relationships between scheduled tasks.
- **Critical path planning** Project schedules where users need to understand task order, downstream impact, and dependency chains.
- **Workflow management** Resource-based workflows where work items depend on other tasks being started or completed.
- **Project scheduling** Planning interfaces that need to connect events across teams, equipment, rooms, jobs, or other resources.
- **Production planning** Manufacturing, maintenance, construction, and production schedules where task sequencing needs to stay visible on the timeline.
