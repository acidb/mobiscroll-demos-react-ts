To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/conditional-move-resize-drag-drop-fixed-event-length-fixed-to-resource#).

## Demo description

The drag & drop interactions can be fine-tuned depending on the requirements and situations. Maybe controlled by roles, event types or resources, the move and resize can be turned on globally on the instance, and turned off per resource or on an event basis.

- **Events can be fixed in length (cannot be resized)** - by setting  `dragToResize` option to `false` the events cannot be resized.
- **Events can be fixed in time (cannot be moved)** - by setting `dragInTime` option to `false` the events cannot be moved in time. Take in consideration that `dragToMove` must be set to `true`
- **Events can be fixed to resource (cannot be moved to another resource)** - by setting `dragBetweenResources` option to `false` the events cannot be moved between resources. Take in consideration that `dragToMove` must be set to `true`

To control this on a `resource` or an event basis, allow the interaction on the calendar and set [the appropriate property](https://demo.mobiscroll.com/react/scheduler/event-data-structure#) of the resource or the event to `false`.

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }`. Enable globally: `dragToMove: true`, `dragToResize: true`.
- Define 6 resources (A–F), each with `id` (1 to 6) and `name`. Resources A–C are unrestricted. Resources D–F carry resource-level drag restrictions, which their names also tell: "Resource D (Events cannot be moved in time)", "Resource E (Events cannot be moved between resources)", "Resource F (Events cannot be resized)".
- Resource D: `eventDragInTime: false` — events on this resource cannot be moved along the time axis.
- Resource E: `eventDragBetweenResources: false` — events on this resource cannot be moved to another resource.
- Resource F: `eventResize: false` — events on this resource cannot be resized.
- Add 9 events, all on the current day, each with `title`, `color`, `start`, `end` and `resource`. Three of them carry a per-event override:
- Event 1 (`cyan`, resource A, 9:00–14:00): `resize: false` — locked length. Its title is "Event 1 (cannot be resized)".
- Event 3 (`green`, resource B, 10:00–16:00): `dragBetweenResources: false` — locked to its resource. Its title is "Event 3 (cannot be moved between resources)".
- Event 5 (`blue`, resource C, 11:00–15:00): `dragInTime: false` — can only be moved between resources, not along time. Its title is "Event 5 (cannot be moved in time)".
- The other events have no property of their own: Event 2 (`pink`, resource A, 16:00–19:00), Event 4 (`yellow`, resource B, 17:00–20:00), Event 6 (`gray`, resource C, 16:00–18:00), Event 7 (`red`, resource D, 9:00–13:00), Event 8 (`brown`, resource E, 11:00–15:00), Event 9 (`teal`, resource F, 13:00–18:00). Events 7–9 inherit the restrictions of their resources.
- **Restrictions add up**: an interaction is blocked when it is `false` on the event (`resize`, `dragBetweenResources`, `dragInTime`), on its resource (`eventResize`, `eventDragBetweenResources`, `eventDragInTime`) or on the calendar (`dragToResize`, `dragBetweenResources`, `dragInTime`). A `true` on the event or on the resource doesn't bring back what another level forbids. So allow the interactions on the calendar, and take them away with `false` on a resource or an event.
- The calendar fills the height that it gets and scrolls inside it. Give every element around the calendar, up to the page, a height, for example `height: 100%`. Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop day scheduler with date navigation, multiple resources, and a vertically scrollable time grid for the selected day. The short weekday name and the selected date are shown below the main navigation.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between days and jump back to the current day. They are blue in the iOS theme.
- **Resources** Six resources are displayed: `Resource A`, `Resource B`, `Resource C`, `Resource D (Events cannot be moved in time)`, `Resource E (Events cannot be moved between resources)` and `Resource F (Events cannot be resized)`.
- **Event-level restrictions** Resource A, Resource B, and Resource C have no resource-level restrictions, but their events use per-event interaction rules.
- **Resource A events** `Event 1 (cannot be resized)` can be moved, but it has no resize handles. `Event 2` has no restriction.
- **Resource B events** `Event 3 (cannot be moved between resources)` can be moved in time and resized. `Event 4` has no restriction.
- **Resource C events** `Event 5 (cannot be moved in time)` can be moved to another resource and resized. `Event 6` has no restriction.
- **Resource-level restrictions** Resource D, Resource E, and Resource F apply interaction rules to events placed on those resources, also to events that are dragged there from another resource.
- **Resource D** Events on Resource D, such as `Event 7`, cannot be moved in time.
- **Resource E** Events on Resource E, such as `Event 8`, cannot be moved between resources.
- **Resource F** Events on Resource F, such as `Event 9`, cannot be resized.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected day.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Hover feedback** Hovering over the time grid shows the time at the pointer, in 15-minute increments.
- **Timed events** Events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS theme adds a colored stripe on the left side of the card and shows the title in bold.
- **Event interaction** Hovering over events highlights them and shows resize handles when the event allows resizing.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Mixed editing rules** Schedulers where some events can be moved, some can be resized, and others need to stay fixed in time, length, or resource.
- **Event-type restrictions** Scheduling setups where different event categories need different drag, drop, and resize behavior.
- **Resource-based rules** Resource schedules where interaction rules depend on the assigned resource.
- **Role- or policy-driven control** Use cases where editing behavior depends on business rules, permissions, or approval requirements.
