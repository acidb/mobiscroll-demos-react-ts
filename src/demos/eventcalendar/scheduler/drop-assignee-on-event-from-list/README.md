To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/drop-assignee-on-event-from-list#).

## Demo description

Assigning people to meetings that are already booked across multiple rooms is a common scheduling challenge.
Instead of dropping external items onto the calendar grid to create new events, the goal here is to drop them onto existing events,
turning each meeting into an individual drop target where attendees can be assigned directly.

This is where the `dropcontainer` comes in. Each event rendered through the `renderSchedulerEvent` function is initialized as a drop container, turning every meeting card into a valid drop zone. The external list of team members is set up using the draggable component, so each person can be grabbed and dropped onto any event on the scheduler. The `onItemDrop` event handles the assignment, while `onItemDragEnter` and `onItemDragLeave` provide real-time visual feedback.

Beyond simple assignment, the demo includes practical validation.
Before accepting a drop, it checks whether the person is already assigned to the target meeting and whether they have a time conflict with another meeting in the same slot.
Assignments can also be removed by clicking on an attendee chip, with an undo option.

- **Looking for dropping external items onto the calendar grid instead?** [Check out the external drag & drop example &#8594;](https://demo.mobiscroll.com/react/scheduler/external-drag-drop-sortable-dragula#)

## Related demos

- [Check out the external drag & drop example &#8594;](https://demo.mobiscroll.com/react/scheduler/external-drag-drop-sortable-dragula#)

## Implementation instructions

- Configure the scheduler with `type: 'week'`, `startDay: 1`, `endDay: 5`, `startTime: '08:00'`, `endTime: '18:00'`, and a list of room resources.
- Use `renderSchedulerEvent` (Angular: `schedulerEventTemplate`, Vue: `#schedulerEvent` slot) to render each event as a `Dropcontainer`; display current assignees as initials chips inside the card, and apply a dashed-outline and placeholder-text CSS state to all event cards while a `Draggable` drag is active.
- Build the team sidebar as a list of `Draggable` items, each showing initials, name, and a status line with a count of current meeting assignments or a "No assignments" label.
- In `onItemDragEnter` on each event's `Dropcontainer`, check for a duplicate assignment on that event and for a time conflict with any other event the person is already in; apply a green or red card highlight. Clear the highlight in `onItemDragLeave`.
- In `onItemDrop`, re-run the same validation: if invalid, show an error toast; if valid, add the person to the event's attendee list, show a confirmation toast, and update their sidebar assignment status.
- Make each attendee chip removable via a close icon; on removal show a `Snackbar` with an Undo action, and on undo restore the assignment and show a confirmation toast.

## What this demo shows

- A weekly scheduler layout that displays multiple resources across the top, weekdays from Monday through Friday, an all-day row, and a scrollable time grid from 8:00 AM to 6:00 PM.
- **Scheduler layout** Each resource column contains sequential timed events, with default scheduler navigation controls above the calendar, including the month picker, previous and next arrows, and the Today button.
- **Events** Meetings are rendered as gray event cards with a colored stripe on the left and attendee chips inside the card showing the initials of assigned participants.
- **Team list** A separate list of team members is shown beside the scheduler, with each item displaying initials, name, and a status line that shows either no assignment or the meeting currently assigned to that person.
- **External drag and drop** Team members can be dragged from the side list and dropped onto existing meetings instead of onto empty scheduler cells.
- **Drop feedback** When dragging starts, meetings show a dashed outline and a placeholder message so each event becomes an obvious drop target.
- **Validation state** The hovered event indicates whether the drop is allowed, using green for a valid assignment and red when the assignment is rejected.
- **Assignment rules** The demo prevents assigning the same person to the same event more than once and blocks assignments when that person is already booked in an overlapping event.
- **Messages** Invalid drops show an error message, while successful drops show a confirmation message and add the person's initials to the event.
- **Chip actions** Assigned people can be removed directly from an event by clicking the close action on their chip.
- **Undo flow** Removing an assignment shows a snackbar with an Undo action, and restoring the assignment displays a confirmation toast.
- **Scrolling** The full view supports both vertical and horizontal scrolling.

## Best for

- **Room and team coordination** Scheduler setups where meetings are already scheduled and people need to be assigned to those meetings across multiple rooms or resources.
- **External resource assignment** Workflows that require dragging people, equipment, or other external items onto existing events instead of creating new events from the external list.
- **Conflict-aware planning** Scheduling interfaces where assignment conflicts, duplicate assignments, and overlapping bookings need immediate validation during drag and drop.
- **Operations dashboards** Resource planning views that benefit from a side list of assignable items and a scheduler that shows the impact of changes in context.
