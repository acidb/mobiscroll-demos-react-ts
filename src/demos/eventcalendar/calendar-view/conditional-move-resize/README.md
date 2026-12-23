To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/conditional-move-resize-drag-drop-fixed-event-length-fixed-to-resource#).

## Demo description

The drag & drop interactions can be fine-tuned depending on the requirements and situations. Maybe controlled by roles, event types, resources the move and resize can be turned on/off on an event basis or globally on the instance.

- **Events can be fixed in length (cannot be resized)** - by setting  `dragToResize` option to `false` the events cannot be resized.
- **Events can be fixed in time (cannot be moved)** - by setting `dragInTime` option to `false` the events cannot be moved in time. Take in consideration that `dragToMove` must be set to `true`

To control this on an event basis, use [the appropriate properties](https://demo.mobiscroll.com/react/eventcalendar/event-data-structure#) which have precedence over global calendar options.

## Implementation instructions

- Set `view: { calendar: { type: 'month' } }`. Enable `dragToMove: true` and `dragToResize: true` at the calendar level to allow moving and resizing by default across all events.
- To prevent an individual event from being moved in time, set `dragInTime: false` on the event data object — the event can still be resized. To prevent an individual event from being resized, set `resize: false` on the event data object — the event can still be moved. Event-level properties take precedence over the global calendar options.
- To apply restrictions globally, set `dragToResize: false` on the calendar to block resizing for all events, or set `dragInTime: false` on the calendar to block time-based moving for all events. When using `dragInTime: false` globally, `dragToMove` must remain `true`.

## What this demo shows

- A desktop month view event calendar is displayed with event labels rendered inside the day cells.
- **Month grid** Day cells display events, each label has a colored line on the left, the background of the event have the same color, the event title, and an `end` value that shows the event end time.
- **Per-event permissions** The purple `Event 2 (cannot be moved in time)` can be resized but cannot be moved in time.
- **Per-event permissions** The red `Event 3 (cannot be resized)` can be moved in time but cannot be resized.
- **Event interaction** Hovering over or selecting an event label highlights it and shows resize handles on both sides (exception where resizing is disabled), indicating that the event can be resized by clicking and dragging.
- **Global interaction controls** A control panel appears next to the calendar (left side) with this title: `Control the interaction globally (all events)`.
- **Global interaction controls** Two switches are shown and both are disabled by default.
- **Global interaction controls** The `Events cannot be resized dragToResize=false` switch disables resizing for all events while still allowing events to be moved in time.
- **Global interaction controls** The `Events cannot be moved in time dragInTime=false` switch disables moving events in time for all events while still allowing resizing.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** The visible month can be changed by clicing and dragging the calendar left or right.
- **Calendar header** The header shows the current month and year on the left, and blue month navigation arrows with a `Today` button between them on the right.

## Best for

- **Mixed editing rules** Calendars where some events can be moved, some can be resized, and others need to stay fixed in one dimension.
- **Event-type restrictions** Scheduling setups where different event categories need different drag and drop behavior.
- **Role- or policy-driven control** Use cases where interaction rules depend on business logic, permissions, or approval requirements.
