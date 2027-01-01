To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/move-resize-drag-drop-to-create-events#).

## Demo description

Drag & drop is a core feature of the event calendar and it is composed of five sub-features:

- **Click to create events** - double click to create events. This can be turned off or set to single click
- **Drag to create events** - tap/click to start creating an event and drag to the desired length
- **Move events** - grab an event and move it wherever needed
- **Resize events** - change the length of an event, grab it from either end and resize it
- **Delete events** - pressing the `Delete` or `Backspace` keys on the keyboard will delete the focused event

You have granular control over features through the `clickToCreate`,
`dragToCreate`, `dragToMove`,
`dragToResize` and `eventDelete` options. The first four are off by default; `eventDelete` is on when events can be created.

Use the `dragTimeStep` option (defaults to 15 minutes) to set the snap resolution of all drag actions.

Multi-event drag & drop is also available. When the
`selectMultipleEvents` option is set to `true`, multiple selected events can be moved or resized together, with no additional configuration.

Events can be marked as fixed by setting their `editable` property to false. This turns delete, drag & drop move and resize off for the event. The `mbsc-readonly-event` CSS class will be added to the events. This means if you would like to add opacity, override the mouse cursor or apply any other CSS override, you can add it to this class.

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }`.
- Define 9 events in 4 groups, with dates relative to the current day. Only the first group is locked: the others can all be moved and resized, whatever their title says.
- **"Fixed event"** (gray `#9e9e9e`, `editable: false`), locked against all interactions: 2 days ago 16:00–20:00, today 6:00–9:00, tomorrow 12:00–14:00.
- **"Drag me"** (yellow `#cc9900`): yesterday 11:00–15:00, in 2 days 4:00–8:00.
- **"Resize me"** (red `#ca4747`): 2 days ago 2:00–6:00, in 2 days 13:00–18:00.
- **"Move me around"** (green `#339966`): today 19:00–23:00, in 3 days 8:00–11:00.
- Enable interaction features: set `dragToCreate: true`, `dragToMove: true`, and `dragToResize: true`. The focused event can then also be deleted with the keyboard: `eventDelete` is on by itself where `dragToCreate` or `clickToCreate` is `true`; set `eventDelete: false` to turn it off.
- A double click creates an event only with `clickToCreate: true`, a single click with `clickToCreate: 'single'`. The code of the demo doesn't set it.
- Set `dragTimeStep: 15` to snap all drag actions to 15-minute increments. This is also the default.
- Multi-event drag & drop: set `selectMultipleEvents: true`, and the selected events can be moved and resized together. No extra option is needed; it works automatically with `dragToMove` and `dragToResize`.
- Set an event's `editable` property to `false` to mark it as fixed — this disables move, resize, and delete for that specific event regardless of which global interaction options are enabled.
- Mobiscroll automatically adds the `mbsc-readonly-event` CSS class to fixed events; use it to apply visual overrides such as reduced opacity or a different cursor. The demo has no CSS of its own.
- The calendar fills the height that it gets and scrolls inside it. Give every element around the calendar, up to the page, a height, for example `height: 100%`. Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day. They are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week, with the current date highlighted, in the iOS and Material themes by a blue circle.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected week.
- **Timed events** Events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS theme adds a colored stripe on the left side of the card and shows the title in bold.
- **Drag-create interactions** Clicking and dragging across empty space on the time grid creates a new event.
- **Move interactions** Existing events can be dragged to a different date or hour.
- **Resize interactions** Existing events can be resized from either end.
- **Multiple selection** More events can be selected with Ctrl + click (Cmd + click on a Mac), and then moved or resized together.
- **Delete interactions** The focused event can be deleted with the `Delete` or `Backspace` key.
- **Read-only events** The gray events with the title `Fixed event` remain visible but cannot be moved, resized, or deleted.
- **Snapping** Events snap to steps of 15 minutes while they are created, moved or resized.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current day.
- **Hover feedback** Hovering over the time grid shows the time at the pointer, in 15-minute increments.
- **Event interaction** Hovering over events highlights them and shows resize handles for changing the duration.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Scheduling UIs with permissions** Scenarios where event creation, moving, resizing, and deletion need to be enabled or disabled independently, each by its own option.
- **Role-based workflows** Products where different users or application modes should allow different editing actions in the same scheduler UI.
- **Guardrailed editing** Use cases where users should be able to interact with the calendar while specific actions remain restricted.
- **Mixed editable and fixed events** Schedulers that combine movable events with locked entries that should remain visible but not editable.
- **Admin and operator dashboards** Interfaces where administrators need full editing capabilities while other users have limited access.
