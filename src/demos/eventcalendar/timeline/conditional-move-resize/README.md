To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/conditional-move-resize-drag-drop-fixed-event-length-fixed-to-resource#).

## Demo description

The drag & drop interactions can be fine-tuned depending on the requirements and situations. Maybe controlled by roles, event types, resources the move and resize can be turned on/off on an event basis, per resource or globally on the instance.

- **Events can be fixed in length (cannot be resized)** - by setting  `dragToResize` option to `false` the events cannot be resized.
- **Events can be fixed in time (cannot be moved)** - by setting `dragInTime` option to `false` the events cannot be moved in time. Take in consideration that `dragToMove` must be set to `true`
- **Events can be fixed to resource (cannot be moved to another resource)** - by setting `dragBetweenResources` option to `false` the events cannot be moved between resources. Take in consideration that `dragToMove` must be set to `true`

To control this on a `resource` an event basis, use [the appropriate properties](https://demo.mobiscroll.com/react/timeline/event-data-structure#) which have precedence over global calendar options.

## Implementation instructions

- Use `timeline: { type: 'day' }` — a single-day view with each resource as a row.
- Enable globally: `dragToMove: true`, `dragToResize: true`. These are the baseline; per-event and per-resource properties selectively override them.
- Define 6 resources (A–F). Resources A–C are unrestricted. Resources D–F carry resource-level drag restrictions:
  - Resource D: `eventDragInTime: false` — events on this resource cannot be moved along the time axis
  - Resource E: `eventDragBetweenResources: false` — events on this resource cannot be moved to another resource row
  - Resource F: `eventResize: false` — events on this resource cannot be resized
- Add 9 events with `dyndatetime` offsets, all on today. Events 1, 3, and 5 carry per-event drag overrides on resources A–C; events 7–9 sit on resources D–F and inherit their resource-level restrictions:
  - Event 1 (cyan, resource A): `resize: false` — locked length regardless of global `dragToResize`
  - Event 3 (green, resource B): `dragBetweenResources: false` — locked to its resource row
  - Event 5 (blue, resource C): `dragInTime: false` — can only be moved between resources, not along time
- **Per-event properties** (`resize`, `dragBetweenResources`, `dragInTime`) and **per-resource properties** (`eventResize`, `eventDragBetweenResources`, `eventDragInTime`) both take precedence over the global calendar options. Event-level properties override resource-level properties when both are set.

## What this demo shows

- A desktop daily timeline where hours are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between weeks and the Today button returns to the current date.
- **Day view** The strip below the header shows the selected day, with the current date highlighted. The timeline displays hourly columns from 12 AM to 12 PM.
- **Current time** A vertical blue line with a time label marks the current time.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.

- **Resources** Six resources are displayed: Resource A, Resource B, Resource C, Resource D, Resource E, and Resource F.
- **Event-level restrictions** Resource A, Resource B, and Resource C have no resource-level restrictions, but their events use per-event interaction rules.
- **Resource A event** Event 1 is shown on Resource A and cannot be resized.
- **Resource B event** Event 3 is shown on Resource B and cannot be moved between resources.
- **Resource C event** Event 5 is shown on Resource C and cannot be moved in time.
- **Resource-level restrictions** Resource D, Resource E, and Resource F apply interaction rules to events placed on those resources.
- **Resource D** Events on Resource D cannot be moved in time.
- **Resource E** Events on Resource E cannot be moved between resources.
- **Resource F** Events on Resource F cannot be resized.
- **Global interaction controls** A control panel next to the timeline is titled `Control the interaction globally (all events/resources)`.
- **Global resize control** The `Events cannot be resized dragToResize=false` switch disables resizing for all events while still allowing events to be moved in time.
- **Global time-move control** The `Events cannot be moved in time dragInTime=false` switch disables moving events in time while still allowing resizing.
- **Global resource-move control** The `Events cannot be moved between resources dragBetweenResources=false` switch disables moving events between resources.
- **Event cards** Events are shown as colored cards with a left color stripe, a bold title, and the start and end time of the event.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Events highlight on hover and show drag and resize handles for repositioning or changing duration.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created by double-clicking the timeline or by clicking and dragging across a time range.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Mixed editing rules** Timelines where some events can be moved, some can be resized, and others need to stay fixed in time, length, or resource.
- **Event-type restrictions** Timeline setups where different event categories need different drag, drop, and resize behavior.
- **Resource-based rules** Resource schedules where interaction rules depend on the assigned resource.
- **Role- or policy-driven control** Use cases where editing behavior depends on business rules, permissions, or approval requirements.
- **Global interaction modes** Interfaces that need to turn drag and resize capabilities on or off across the whole timelines.
