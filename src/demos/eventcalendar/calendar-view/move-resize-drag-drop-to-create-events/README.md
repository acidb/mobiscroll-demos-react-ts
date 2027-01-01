To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/move-resize-drag-drop-to-create-events#).

## Demo description

Drag & drop is a core feature of the event calendar and it is composed of five sub-features:

- **Click to create events** - double click to create events. This can be turned off or set to single click
- **Drag to create events** - tap/click to start creating an event and drag to the desired length
- **Move events** - grab an event and move it wherever needed
- **Resize events** - change the length of an event, grab it from either end and resize it
- **Delete events** - pressing the `Delete` or `Backspace` keys on the keyboard will delete the focused event

You have granular control over features through the
`clickToCreate`,
`dragToCreate`,
`dragToMove`,
`dragToResize` and
`eventDelete` options. The first four are off by default; `eventDelete` is on when events can be created.

Multi-event drag & drop is also available. When the
`selectMultipleEvents` option is set to `true`, multiple selected events can be moved or resized together, with no additional configuration.

Events can be marked as fixed by setting their `editable` property to false. This turns delete, drag & drop move and resize off for the event. The `mbsc-readonly-event` CSS class will be added to the events. This means if you would like to add opacity, override the mouse cursor or apply any other CSS override, you can add it to this class.

## Implementation instructions

- Set `view: { calendar: { labels: true } }` for a month grid with inline event labels.
- Define 4 events: "Fixed event" (gray `#9e9e9e`, `editable: false`) from the 18th to the 19th of the current month, "Drag me" (yellow `#cc9900`) from the 3rd to the 5th, "Resize me" (red `#ca4747`) from the 24th to the 29th, and "Move me around" (green `#339966`) from the 11th to the 14th. All but the first can be moved and resized, whatever their title says.
- Enable interaction features: set `dragToCreate: true`, `dragToMove: true`, and `dragToResize: true`. The focused event can then also be deleted with the keyboard: `eventDelete` is on by itself where `dragToCreate` or `clickToCreate` is `true`; set `eventDelete: false` to turn it off.
- A double click creates an event only with `clickToCreate: true`, a single click with `clickToCreate: 'single'`. The code of the demo doesn't set it.
- Leave `dragTimeStep` out: it sets the steps of dragging in the scheduler and timeline views, and has no effect in a month grid, where events move by days.
- Multi-event drag & drop: set `selectMultipleEvents: true`, and the selected events can be moved and resized together. No extra option is needed; it works automatically with `dragToMove` and `dragToResize`.
- Set an event's `editable` property to `false` to mark it as fixed — this disables move, resize, and delete for that specific event regardless of which global interaction options are enabled.
- Mobiscroll automatically adds the `mbsc-readonly-event` CSS class to fixed events; use it to apply visual overrides such as reduced opacity or a different cursor. The demo has no CSS of its own.
- The calendar fills the height that it gets, and the height of the cells decides how many labels fit into a day. Give every element around the calendar, up to the page, a height, for example `height: 100%`.

## What this demo shows

- A desktop month view event calendar with drag-and-drop interactions enabled.
- **Month grid** Day cells display four events: `Fixed event`, `Drag me`, `Resize me` and `Move me around`. Each label has a colored line on the left, a background in a light shade of the same color, the event title, and an `end` value that shows the event end time where there is room for it.
- **Event interaction** Hovering over or selecting an event label highlights it and shows resize handles on both ends, indicating that the event can be resized by clicking and dragging.
- **Drag-create interactions** Clicking and dragging across empty space in the day cells creates a new event.
- **Move interactions** Existing events can be dragged to a different date.
- **Resize interactions** Existing events can be resized from either end.
- **Multiple selection** More events can be selected with Ctrl + click (Cmd + click on a Mac), and then moved or resized together.
- **Delete interactions** The focused event can be deleted with the `Delete` or `Backspace` key.
- **Read-only events** The gray events with the title `Fixed event` remain visible but cannot be moved, resized, or deleted.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Calendar header** The header shows the current month and year on the left, and month navigation arrows with a `Today` button between them on the right, blue in the iOS theme.

## Best for

- **Scheduling UIs with permissions** Scenarios where event creation, moving, resizing, and deletion need to be enabled or disabled independently, each by its own option.
- **Role-based workflows** Products where different users or application modes should allow different editing actions in the same calendar UI.
- **Interactive planning tools** Team calendars, availability planners, and internal scheduling tools where users need direct drag-and-drop editing in month view.
- **Guardrailed editing** Use cases where users should be able to interact with the calendar while specific actions stay restricted.
- **Mixed editable and fixed events** Calendars that combine movable events with locked entries that should remain visible but not editable.
