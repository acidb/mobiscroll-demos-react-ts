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

- Use `view: { scheduler: { type: 'week', startDay: 1, endDay: 5, startTime: '08:00', endTime: '18:00', timeCellStep: 30, timeLabelStep: 30, virtualScroll: false } }`.
- Define 4 rooms in `resources`: 1 is Conference Room, 2 is Board Room, 3 is Meeting Room, and 4 is Training Room.
- Disable all calendar-level interaction: set `dragToCreate`, `dragToMove`, `dragToResize`, `clickToCreate`, and `eventDelete` to `false`, and `showEventTooltip` to `false`.
- Define 9 employees, each with `id`, `name`, `avatar` (the initials) and `color`: Alice Martin (AM, `#e74c3c`), Bob Johnson (BJ, `#3498db`), Carol Smith (CS, `#2ecc71`), David Lee (DL, `#f39c12`), Eva Chen (EC, `#9b59b6`), Frank Diaz (FD, `#1abc9c`), Grace Kim (GK, `#e67e22`), Henry Patel (HP, `#34495e`), Ivy Torres (IT, `#e84393`).
- Define 25 meetings, from 2 days before to 3 days after the current day, each with `id`, `title`, `start`, `end`, `resource`, `color`, and an `attendees` array, where each entry is a copy of an employee. Those of the current day: Sprint Planning (room 1, 9:00–11:00, with Alice Martin and Bob Johnson), Budget Review (2, 10:00–13:00), Client Presentation (2, 15:00–18:00, with Carol Smith and David Lee), Project Kickoff (3, 9:00–11:00), New Hire Orientation (4, 13:00–16:00) and Design Review (1, 13:00–15:00). All others start without attendees.
- Lay the page out with the grid classes: `mbsc-grid mbsc-no-padding`, in it `mbsc-row`, and in this one a column `mbsc-col-sm-3 mbsc-flex-col` with the title "Team Members" (`mbsc-form-group-title`) and the list, and a column `mbsc-col-sm-9` with the calendar.
- Build the team sidebar as a list of draggable items, each showing a round avatar with the initials, the name, and a line with the count of current meeting assignments ("1 meeting", "2 meetings") or "No assignments". The drag data of an item is the employee object.
- Put everything into the `Page` component. Make an item draggable with the `Draggable` component inside it: `dragData`, and `element`, the DOM element of the item. Keep the element in the state of the item's own component, set by a ref callback. Derive the count from the state of the meetings.
- Track the drag state: in `onPointerDown` of an item, attach `pointermove` and `pointerup` listeners to `document`. Set a boolean state on the first move, clear it on pointer up, and remove both listeners. While it is `true`, the page has the class `mds-drop-on-events-external-dragging`.
- Render each meeting with `renderSchedulerEvent`, as a component of your own: keep its root element in state with a ref callback, and pass it as `element` to a `Dropcontainer` inside it. A local state holds the class for the feedback. The meeting object is `data.original`, the formatted times are `data.start` and `data.end`.
- In `onItemDragEnter`, check `args.data`, the dragged employee: is the person already in the `attendees` of this event, or is there a time conflict? Set the class to `mds-drop-conflict` or `mds-drop-active`. Clear it in `onItemDragLeave` and in `onItemDrop`.
- Implement `findConflict(empId, targetEventId)` by scanning all other meetings for one where the employee is already assigned and whose time range overlaps with the target event: `start < targetEnd && end > targetStart`.
- Read the meetings in it from a ref that a `useEffect` keeps in sync with the state, so that it never sees old data.
- In `onItemDrop`, run the same checks again. If one fails, show a `Toast` with `color="danger"`. If the drop is valid, add the employee to the `attendees` of the meeting in a copy of the state, and show a `Toast` with `color="success"`.
- On a click on a chip, call `stopPropagation()`, remove the attendee from the state, and open a `Snackbar` with `button = { text: 'Undo', action }`. The action adds the attendee again and shows a success `Toast`. Set `isOpen` of both back to `false` in their `onClose`.
- The texts of the messages: "NAME is already assigned", "NAME already has a MEETING on this timeslot", "NAME assigned to MEETING", "NAME removed from MEETING" and "Assignment restored". In the second one MEETING is the other meeting, the one that `findConflict` returns.
- **CSS of the meetings**: the card has `background: #cccccc`, `border-left: 4px solid` in the color of the event, `border-radius: 6px`, `padding: 6px 8px`, `height: 100%`, `box-sizing: border-box`, `display: flex` (the class `mbsc-flex`), `flex-direction: column`, `gap: 4px`, `position: relative` and `overflow: hidden` (`.mbsc-schedule-event-inner` has `height: 100%`). The title and the time stand below each other in a flex column of their own; the title is `14px` and `600` with `color: #181818`, the time `12px` with `color: #545454`. The title stays on one line and ends with "..." when it is too long (`white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`). The chips stand in a flex row with `flex-wrap: wrap` and `gap: 3px`. They are circles of `25px` (`box-sizing: border-box`) in the color of the person, with `border: 2px solid rgba(255, 255, 255, 0.5)`, `font-size: 9px` and white text, `position: relative`, and `display: flex` with `align-items: center` and `justify-content: center` for the initials in the center. The X has the same centering and lies over the whole chip (`position: absolute`, `inset: 0`), as a dark circle over the initials (`background: rgba(0, 0, 0, 0.5)`, `border-radius: 50%`) with `font-size: 12px`; it has `display: none`, and `display: flex` while the chip is hovered.
- **CSS of the feedback**: the text "Drop people to assign" has `font-size: 11px`, `font-style: italic`, `color: #686868` and `display: none`. Below `.mds-drop-on-events-external-dragging` it is shown, and the cards have `outline: 2px dashed #b9b9b9`. `.mds-drop-active` has `background: rgba(180, 223, 173, 0.8)` and `outline: 2px solid rgba(54, 133, 43, 0.8)`, `.mds-drop-conflict` `background: rgba(235, 194, 194, 0.8)` and `outline: 2px solid rgba(145, 34, 34, 0.8)`.
- **CSS of the list**: the list is a flex column (`mbsc-flex` and `flex-direction: column`) with `gap: 4px` and `padding: 8px`. The items are flex rows (`mbsc-flex` and `align-items: center`), with the avatar on the left and the name and the count below each other beside it, in a flex column. The items have `padding: 10px 12px`, `border-radius: 10px`, `gap: 10px`, `background: rgba(128, 128, 128, .5)`, `cursor: grab`, `user-select: none` and `touch-action: none`. The avatars are circles of `34px` in the color of the person, with `flex-shrink: 0`, white text of `11px`, and `mbsc-flex`, `align-items: center` and `justify-content: center` for the initials in the center. The column of the list has `overflow-y: auto`.
- Give the grid, the row, the page element itself and every element around it, up to `html`, `height: 100%`.

## What this demo shows

- A weekly scheduler layout that displays multiple resources across the top, weekdays from Monday through Friday below each of them, an all-day row, and a scrollable time grid from 8:00 AM to 6:00 PM in steps of 30 minutes.
- **Scheduler layout** The resources are the rooms `Conference Room`, `Board Room`, `Meeting Room` and `Training Room`. The default navigation controls stand above the calendar, including the month picker, previous and next arrows, and the Today button.
- **Events** Meetings are rendered as gray event cards with a colored stripe on the left, the title with the start and end time below it, and round attendee chips showing the initials of the assigned participants.
- **Team list** A separate list titled `Team Members` is shown on the left of the scheduler, with each item displaying initials, name, and a second line that shows either `No assignments` or the number of meetings currently assigned to that person.
- **External drag and drop** Team members can be dragged from the side list and dropped onto existing meetings instead of onto empty cells. A copy of the list item follows the pointer.
- **Drop feedback** While a person is dragged, all meetings show a dashed outline and the text `Drop people to assign`, so each event becomes an obvious drop target.
- **Validation state** The hovered event indicates whether the drop is allowed, using green for a valid assignment and red when the assignment would be rejected.
- **Assignment rules** The demo prevents assigning the same person to the same event more than once and blocks assignments when that person is already booked in an overlapping event.
- **Messages** Invalid drops show a red error message, such as `Alice Martin is already assigned` or `Alice Martin already has a Sprint Planning on this timeslot`. Successful drops show a green confirmation message, such as `Eva Chen assigned to Sprint Planning`, and add the person's initials to the event. All messages stand at the bottom center of the page.
- **Chip actions** Hovering a chip shows an X on it, and clicking the chip removes the person from the event.
- **Undo flow** Removing an assignment shows a snackbar, such as `Eva Chen removed from Sprint Planning`, with an `Undo` action. Restoring the assignment displays the confirmation toast `Assignment restored`.
- **No other changes** The meetings themselves can't be created, moved, resized or deleted.
- **Scrolling** The full view supports both vertical and horizontal scrolling.

## Best for

- **Room and team coordination** Scheduler setups where meetings are already scheduled and people need to be assigned to those meetings across multiple rooms or resources.
- **External resource assignment** Workflows that require dragging people, equipment, or other external items onto existing events instead of creating new events from the external list.
- **Conflict-aware planning** Scheduling interfaces where assignment conflicts, duplicate assignments, and overlapping bookings need immediate validation during drag and drop.
- **Operations dashboards** Resource planning views that benefit from a side list of assignable items and a scheduler that shows the impact of changes in context.
