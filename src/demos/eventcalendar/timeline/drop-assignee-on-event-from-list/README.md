To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/drop-assignee-on-event-from-list#).

## Demo description

Assigning people to meetings that are already booked across multiple rooms is a common scheduling challenge.
Instead of dropping external items onto the calendar grid to create new events, the goal here is to drop them onto existing events,
turning each meeting into an individual drop target where attendees can be assigned directly.

This is where the `dropcontainer` comes in. Each event rendered through the `renderTimelineEvent` function is initialized as a drop container, turning every meeting card into a valid drop zone. The external list of team members is set up using the draggable component, so each person can be grabbed and dropped onto any event on the timeline. The `onItemDrop` event handles the assignment, while `onItemDragEnter` and `onItemDragLeave` provide real-time visual feedback.

Beyond simple assignment, the demo includes practical validation.
Before accepting a drop, it checks whether the person is already assigned to the target meeting and whether they have a time conflict with another meeting in the same slot.
Assignments can also be removed by clicking on an attendee chip, with an undo option.

- **Looking for dropping external items onto the calendar grid instead?** [Check out the external drag & drop example &#8594;](https://demo.mobiscroll.com/react/timeline/external-drag-drop-sortable-dragula#)

## Related demos

- [Check out the external drag & drop example &#8594;](https://demo.mobiscroll.com/react/timeline/external-drag-drop-sortable-dragula#)

## Implementation instructions

- Use `type: 'week'` with `startDay: 1`, `endDay: 5`, `startTime: '08:00'`, `endTime: '18:00'`, `timeCellStep: 60`, `timeLabelStep: 60`, and `virtualScroll: false`.
- Define resources as a flat list of rooms. Disable all calendar-level interaction: set `dragToCreate`, `dragToMove`, `dragToResize`, `clickToCreate`, and `eventDelete` to `false`, and `showEventTooltip` to `false`.
- Render each employee item with a ref-callback to obtain its DOM element, then mount a `Draggable` with `dragData={emp}` and `element={elem}`. Show the employee's current assignment count (derived live from the meetings state) beneath their name.
- Track global drag state by attaching `pointermove` and `pointerup` listeners to `document` on each employee item's `onPointerDown`. Set an `isExternalDragging` boolean state on first move and clear it on pointer up. Apply this as a CSS class on the page wrapper to reveal the "Drop people to assign" hint and suppress Mobiscroll's built-in event hover overlays during drag.
- In `renderTimelineEvent` (Angular: `timelineEventTemplate`, Vue: `#timelineEvent` slot), render each meeting as a `MeetingEvent` component that uses a ref-callback for its root element and mounts a `Dropcontainer element={dropEl}` inside. Keep a local `dropState` string for visual feedback CSS classes.
- In `onItemDragEnter`, run the duplicate and conflict checks against `args.data` (the dragged employee) and set `dropState` to an active or conflict class accordingly. In `onItemDragLeave`, reset `dropState` to an empty string.
- In `onItemDrop`, check whether the employee is already in the event's `attendees` array (duplicate) and call `findConflict` to detect time-overlapping assignments across other meetings. Show an error `Toast` with `color: 'danger'` for either failure; call `onAssign` and show a success `Toast` on a valid drop.
- Implement `findConflict(empId, targetEventId)` by scanning all meetings for ones where the employee is already assigned and whose time range overlaps with the target event. Read from a `meetingsRef` (kept in sync via `useEffect`) rather than from state directly to avoid stale closure issues.
- On assignment, spread the employee object into the target event's `attendees` array via a state updater. Render current attendees as colored chips inside the event card; on chip click, call `stopPropagation`, remove the attendee from state, and open a `Snackbar` with an Undo button. On Undo, restore the attendee and show a success `Toast`.

## What this demo shows

- A weekly timeline view shows multiple resources in horizontal lanes, with meetings displayed directly on the timeline for each resource.
- **Timeline header** The top area includes the timeline date header, an hourly scale beneath it. The default navigation controls are above that with a month picker, previous and next arrows, and a Today button.
- **Resource timeline** The main timeline area scrolls horizontally and shows timed events positioned within their matching resource rows.
- **Event cards** Each event uses a gray card with a colored vertical stripe and attendee chips that show the initials of assigned people.
- **Team member list** A separate list of people appears beside the timeline, with each item showing initials, name, and a secondary line that indicates either no assignment or the number of meetings they are currently assigned to.
- **Drag feedback** Team members can be dragged from the list onto existing meetings. While dragging, events show dashed outlines and a placeholder message that says `Drop people to assign`, and a drag preview follows the pointer.
- **Drop validation states** Events highlight in green when a drop is allowed and in red when a drop is blocked.
- **Assignment validation** Dropping is rejected if the same person is already assigned to that event or is assigned to another event that overlaps in time, and an error message appears at the bottom.
- **Successful assignment** A valid drop shows a confirmation message and adds that person's initials as a new attendee chip inside the target event.
- **Removing assignees** Hovering an attendee chip reveals an `X` action that removes that person from the event.
- **Undo flow** Removing an assignee opens a snackbar with a removal message and an Undo action. If Undo is used, the assignment is restored and a confirmation toast appears.

## Best for

- **Team assignment on scheduled work** Assigning people to meetings, sessions, or other already-scheduled timeline events without creating new events.
- **Resource-based planning** Managing assignments across parallel resource lanes such as rooms, workstations, or service areas.
- **Direct manipulation workflows** Interfaces where users need to drag people, equipment, or other external resources onto existing scheduled items.
- **Conflict-aware scheduling** Planning scenarios where duplicate assignments and overlapping time conflicts must be prevented during drop actions.
