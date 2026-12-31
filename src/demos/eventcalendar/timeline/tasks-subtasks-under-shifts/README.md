To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/tasks-subtasks-under-shifts#).

## Demo description

Visualize shifts and tasks within them using the timeline view. With the help of the `order` property of the data object you can always guarantee that shifts are always displayed at the top (alternatively below tasks) and tasks within those shifts are rendered below.

The shift and task events are bind together with custom data properties. Every shift contains the task IDs in the `tasks` property, and every task has a `shift` property which indicates the parent shift. These properties are used later in the validation logic to handle the two distinct event type behaviours. The validation is implemented by dynamically setting invalid ranges through the `onEventCreated`, `onEventUpdated` and `onEventDeleted` lifecycle events.

- **Do you want to learn about the event ordering?** [Learn more about it in the documentation &#8594;](https://mobiscroll.com/docs/react/eventcalendar/timeline#event-order)

## Related demos

- [Learn more about it in the documentation &#8594;](https://mobiscroll.com/docs/react/eventcalendar/timeline#event-order)

## Implementation instructions

- Use `view: { timeline: { type: 'week', startDay: 1, endDay: 5, startTime: '05:00', endTime: '19:00', eventHeight: 'variable' } }` — a Mon–Fri week view with a variable row height so shifts and tasks can stack at different heights in the same resource row.
- Define 5 `resources`: Emma Smith (`#ff0101`), James Brown (`#239a21`), Olivia Miller (`#8f1ed6`), Robert Taylor (`#01adff`), John Doe (`#F58585`). Set `eventDragBetweenResources: false` on every resource — tasks and shifts must stay on their assigned person.
- **Shift/task data model** — every event carries an `id` and an `order` property to control stacking. Lower `order` renders first (top), higher `order` renders below — shifts always appear above their tasks.
- **Shifts**: `order: 1`, `cssClass: 'mds-task-shift'`, `color: '#513737'`, and a `tasks` array listing the IDs of their child subtasks (e.g. `tasks: ['es-1', 'es-2', 'es-3']`).
- **Subtasks**: `order: 2`, `cssClass: 'mds-task-subtask'`, and a `shift` property holding the parent shift's ID (e.g. `shift: 1`).
- **Static invalids** — block 00:00–05:00 and 19:00–00:00 daily (`recurring: { repeat: 'daily' }`) with a custom `workOff: true` on each entry, forming the base `invalid` list that is always active.
- Enable `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`. For creating with a double click too, set `clickToCreate: true`; the demo doesn't.
- **`extendDefaultEvent`** — determines whether a new event is a shift or a subtask. Get the events of its first hour with `getEvents(args.start, new Date(+args.start + 3600000))` of the calendar instance, filtered by `args.resource`: if there is none, the slot is empty → return a shift ("New Shift", `order: 1`, `tasks: []`, the color and class above); otherwise return a subtask ("New Task", `order: 2`, its class, and the `id` of the first event found, the shift, as `shift`).
- Get the calendar instance for `extendDefaultEvent` with a `ref` on the `Eventcalendar`. In the handlers below, `inst` is the second parameter. Every change of the events goes into a copy of the state that is bound to `data`.
- **`onEventCreated`** — if the new event has a `shift` property (it is a task), get the events that overlap it on the same resource with `inst.getEvents(start, end)`:
- If there are more than 2 (shift + existing task + new task), leave the new event out: set a copy of the unchanged array, which removes it from the calendar, and show a toast: "No space for task". Otherwise push the new task's ID into the `tasks` of the shift, clamp the task's start/end within the shift bounds, and add the task to the array. A new shift is only added to the array.
- **`onEventDeleted`** — if the deleted event is a shift, also remove all its child tasks from the events. If it is a subtask, remove its ID from the parent shift's `tasks` array.
- **`onEventDragStart`** — build temporary invalid ranges to visually block illegal drop zones during drag, all with the class `mds-task-blocked` as `cssClass`:
- Dragging a **shift**: mark every other shift on the same resource as blocked (custom `shift: true` flag).
- Dragging a **subtask**: block the 7-day windows before the start and after the end of its shift on the same resource (custom `task: true` flag).
- Merge them with the static invalids and set the result as the current `invalid` list.
- **`onEventDragEnd`** — reset `invalid` back to the static invalids only.
- **`onEventUpdated`** — compare `args.event` with `args.oldEvent`. For a **shift**, the differences of start and end tell a move from a resize. After a move, add the same offset to all child tasks. After a resize that makes the shift longer, leave the tasks where they are. After each resize that makes it shorter, line up the tasks one after the other from the start of the shift, in the order of its `tasks` array. Before that, if the shift became smaller than the combined subtask durations, clamp the edge that was dragged, so that all tasks fit. For a **subtask**: put `args.oldEvent` back and show the toast "No space for task" if it would overlap another task on the same resource.
- **`onEventUpdateFailed`** — inspect `args.invalid`, the invalid range that was hit, for the three custom flags to show a contextual toast:
- `workOff` → "Shift falls out of working hours", `task` → "Task falls out of shift", `shift` → "Shifts cannot overlap".
- Show the messages with a `Toast`, with `isOpen` and `message` from state. Set `isOpen` back to `false` in its `onClose`.
- **`renderTimelineEventContent`** — render the event title plus a duration, `(args.endDate - args.startDate) / 3600000` hours: `"<title> - <N>h"` for 1 hour, or `"<title> - <N>hrs"`, in a `span` of its own. Round the number to two digits at most.
- **CSS for the events**: `.mds-task-shift { height: 30px }` and `.mds-task-subtask { height: 40px }`. In the tasks, `.mds-task-subtask .mbsc-schedule-event-title` and `.mds-task-subtask .mbsc-schedule-event-range` have `font-size: 10px` and `line-height: 13px`. In the shifts, the same two elements (`.mds-task-shift ...`) have `display: inline-block` and `margin: 0 4px`. The `span` of the duration has `font-size: 10px` and `font-weight: 400`.
- **CSS for the blocked places**: `.mds-task-blocked.mbsc-schedule-invalid { background: repeating-linear-gradient(-45deg, #f3f3f3, #f3f3f3 11px, #e5e5e5 11px, #e5e5e5 22px) }`.

## What this demo shows

- A desktop weekly timeline for planning shifts and tasks together, with Monday to Friday workdays arranged horizontally and employee resources listed vertically on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows and the Today button move between weeks or return to the current day.
- **Week view** The fixed date strip shows the selected work week from Monday to Friday, with dates such as "30 Wed Dec 2026" and the current date highlighted.
- **Time grid** The timeline displays working hours from 5 AM to 7 PM with hourly columns under each day.
- **Resources** The left side lists five employee resources.
- **Current time** A vertical line and time label mark the current time.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Shift labels** Shifts are rendered as low labels above the task events, all in the same color (`#513737`): in the iOS and Windows themes a light gray-brown label with a dark stripe at its left, in the Material theme a dark brown one with white text. They can span an employee's working hours, including shift types such as Daily Shift and Flex Shift. Title and time stand side by side.
- **Shift constraints** Shift labels can be moved in time, but they cannot be moved between resources, out of the working hours or onto other shifts.
- **Grouped tasks** Task events are grouped under their parent shifts. When a shift is moved, the tasks assigned to that shift move with it. When it gets shorter, the tasks move together, one after the other, and the shift can't get shorter than all its tasks together. When it is deleted, its tasks go too.
- **Task constraints** Task events can be moved in time only within their parent shift period, and not onto another task.
- **Messages** A move that isn't allowed goes back, and a toast at the bottom says why: "Shift falls out of working hours", "Shifts cannot overlap", "Task falls out of shift" or "No space for task". While a shift or a task is dragged, the places that it can't go to are striped.
- **Event cards** Task events are rendered as cards in the color of the employee, with a task name, a calculated duration next to it, such as "Server Maintenance - 3.5hrs", and the exact start and end time below the title.
- **Event creation** New events can be created by clicking and dragging across a time range.
- **Shift-first creation** Empty time ranges create a shift first, "New Shift"; tasks, "New Task", can then be created under that shift and are assigned to it.
- **Event interaction** Events are highlighted on hover and show resize handles for changing their duration.
- **Event selection** Clicking an event selects and highlights it. The Delete or Backspace key removes the selected event.
- **Horizontal scrolling** Horizontal scrolling moves across multiple days while keeping employee rows visible.

## Best for

- **Workforce scheduling** Planning employee shifts and the tasks assigned within each shift.
- **Shift management** Coordinating daily and flexible shifts while keeping work items tied to the correct employee and time range.
- **Service operations** Scheduling field, support, or operations work where shift coverage and task timing need to be managed together.
- **IT support planning** Assigning support tasks within the shifts of the employees.
- **Maintenance teams** Organizing maintenance work by employee, workday, shift, and task duration.
- **Employee workload management** Reviewing how individual work items fit into each employee's scheduled working hours.
