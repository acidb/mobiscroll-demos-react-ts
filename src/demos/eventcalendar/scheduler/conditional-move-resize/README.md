To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/conditional-move-resize-drag-drop-fixed-event-length-fixed-to-resource#).

## Demo description

The drag & drop interactions can be fine-tuned depending on the requirements and situations. Maybe controlled by roles, event types, resources the move and resize can be turned on/off on an event basis, per resource or globally on the instance.

- **Events can be fixed in length (cannot be resized)** - by setting  `dragToResize` option to `false` the events cannot be resized.
- **Events can be fixed in time (cannot be moved)** - by setting `dragInTime` option to `false` the events cannot be moved in time. Take in consideration that `dragToMove` must be set to `true`
- **Events can be fixed to resource (cannot be moved to another resource)** - by setting `dragBetweenResources` option to `false` the events cannot be moved between resources. Take in consideration that `dragToMove` must be set to `true`

To control this on a `resource` an event basis, use [the appropriate properties](https://demo.mobiscroll.com/react/scheduler/event-data-structure#) which have precedence over global calendar options.

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }`. Enable globally: `dragToMove: true`, `dragToResize: true`.
- Define 6 resources (A–F). Resources A–C are unrestricted. Resources D–F carry resource-level drag restrictions:
  - Resource D: `eventDragInTime: false` — events on this resource cannot be moved along the time axis
  - Resource E: `eventDragBetweenResources: false` — events on this resource cannot be moved to another resource row
  - Resource F: `eventResize: false` — events on this resource cannot be resized
- Add events with `dyndatetime` offsets, all on today. Events on resources A–C carry per-event overrides:
  - On Resource A: `resize: false` — locked length
  - On Resource B: `dragBetweenResources: false` — locked to its row
  - On Resource C: `dragInTime: false` — can only be moved between resources, not along time
- **Precedence**: per-event properties (`resize`, `dragBetweenResources`, `dragInTime`) and per-resource properties (`eventResize`, `eventDragBetweenResources`, `eventDragInTime`) both override the global calendar options. Event-level properties override resource-level when both are set.

## What this demo shows

- A desktop day scheduler with date navigation, multiple resources, and a vertically scrollable time grid for the selected day.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between days and jump back to the current day.
- **Day header** The short weekday name and the selected date are shown below the main navigation.
- **Resource strip** Six resources are displayed across the scheduler: Resource A, Resource B, Resource C, Resource D, Resource E, and Resource F.
- **Event-level restrictions** Resource A, Resource B, and Resource C have no resource-level restrictions, but their events use per-event interaction rules.
- **Resource A event** Event 1 is shown on Resource A and cannot be resized.
- **Resource B event** Event 3 is shown on Resource B and cannot be moved between resources.
- **Resource C event** Event 5 is shown on Resource C and cannot be moved in time.
- **Resource-level restrictions** Resource D, Resource E, and Resource F apply interaction rules to events placed on those resources.
- **Resource D** Events on Resource D cannot be moved in time.
- **Resource E** Events on Resource E cannot be moved between resources.
- **Resource F** Events on Resource F cannot be resized.
- **Global interaction controls** A control panel next to the scheduler is titled `Control the interaction globally (all events/resources)`.
- **Global resize control** The `Events cannot be resized dragToResize=false` switch disables resizing for all events while still allowing events to be moved in time.
- **Global time-move control** The `Events cannot be moved in time dragInTime=false` switch disables moving events in time while still allowing resizing.
- **Global resource-move control** The `Events cannot be moved between resources dragBetweenResources=false` switch disables moving events between resources.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected day.
- **Current time** A horizontal blue line marks the current time across the scheduler.
- **Hover feedback** Hovering over the time grid shows a time indicator that follows the pointer in 15-minute increments.
- **Timed events** Events are displayed as colored cards with a colored left stripe, the event title, and the exact start and end time.
- **Event interaction** Hovering over events highlights them and shows drag and resize handles when the event allows those interactions.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** Double-clicking the time grid or clicking and dragging on it creates a new event.

## Best for

- **Mixed editing rules** Schedulers where some events can be moved, some can be resized, and others need to stay fixed in time, length, or resource.
- **Event-type restrictions** Scheduling setups where different event categories need different drag, drop, and resize behavior.
- **Resource-based rules** Resource schedules where interaction rules depend on the assigned resource.
- **Role- or policy-driven control** Use cases where editing behavior depends on business rules, permissions, or approval requirements.
- **Global interaction modes** Interfaces that need to turn drag and resize capabilities on or off across the whole scheduler.
