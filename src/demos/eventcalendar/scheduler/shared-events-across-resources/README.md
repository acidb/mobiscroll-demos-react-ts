To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/shared-events-across-resources#).

## Demo description

Events can be shared among resources. This can easily be the same resource type, like **people** in a **shared work calendar** scenario or different resource types, like **aircraft** and **instructor** in a **flight training** scenario where you'll have to schedule an instructor and an aircraft for a class which is the event.

Shared events will render correctly in the appropriate resource columns with drag & drop, validation across invalid dates and times will work out of the box. All you need to do is to set the `resource` property of the event to an array with both ids.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startDay: 1, endDay: 5, startTime: '05:00', endTime: '22:00' } }` — Mon–Fri, 5am–10pm, no all-day row. Enable `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`.
- Define 3 `resources`: Ryan (id: 1, `#f7c4b4`), Kate (id: 2, `#c6f1c9`), John (id: 3, `#e8d0ef`), each with `id`, `name`, and a pastel `color`.
- Define 7 inline events with relative dates (today ±3 days). Set `resource` as a single id or an array of ids to share an event across multiple resources: e.g. `resource: [2, 3]` renders the event in both Kate's and John's column. One event uses all three: `resource: [1, 2, 3]`.
- Three days ago and two days ago, 10:00–15:00: Impact Training, `[2, 3]`, `#35bb5a`
- Today, 8:30–10:00: Quick mtg. with Martin, `3`, `#913aa7`
- Today, 12:00–13:00: General orientation, `[1, 2, 3]`, `#a71111`
- Tomorrow, 10:00–11:00: Product team mtg., `[2, 3]`, `#6e7f29`
- In two days, 14:00–16:00: Stakeholder mtg., `1`, `#dcd234`
- In three days, 10:00–14:00: Innovation mtg., `[1, 2]`, `#de3d83`
- Set `extendDefaultEvent` to a function that returns `{ color: '#4a9e42' }`, so newly created events default to green.
- The popup has `display: 'anchored'`, `width: 350`, `contentPadding: false`, `touchUi: false`, and `closeOnOverlayClick: false`, so that a click outside doesn't close the form and lose what was typed.
- Its `buttons` are `'cancel'` and an object with `text: 'OK'`, `keyCode: 'enter'`, `cssClass: 'mbsc-popup-button-primary'`, and a `handler`. The Enter key works like OK.
- The content is an element with the class `mbsc-form-group`. In it stand the title input (box style, the label "Title" above the field), the text "Select event participants" with the class `mbsc-txt-muted`, in an element with the class `mbsc-padding`, so that it doesn't touch the edge of the popup, and a multi-select segmented control with one segment per resource, the resource id as its value.
- Keep in state: the events, the event that is being edited, the title, the selected ids, the anchor of the popup, whether the popup is open, and whether the event is new. The content of the popup is an `Input` with `value` and `onChange`, and a `SegmentedGroup` with `select="multiple"`, `value` and its change event, with one `Segmented` per resource. When a segment changes, its id arrives as text in `ev.target.value`, and the ids of the resources are numbers. Convert it (`+ev.target.value`), then add it to the selected ones, or take it out.
- In `onEventCreated`, mark the event as new and open the popup. In `onEventDoubleClick`, clear the mark and open the popup to edit the existing event. To open it, copy the `title` and the `resource` of `args.event` into the state (a single id as an array with one item), set the anchor to `args.target`, or to `args.domEvent.target` when there is none, and set the open state.
- On OK, make a copy of the event with the title and the selected ids. Add it to the events when it is new, or replace the one with the same `id`. Then clear the mark for a new event and close the popup.
- In `onClose` of the popup, take the event out of the events state when it is still marked as new, and set the open state to `false`.
- In `onEventDeleted`, take the deleted event out of the events state by its `id`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its whole time grid, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler from Monday to Friday, with a fixed resource and week strip, and a vertically scrollable time grid running from 5 AM to 10 PM. It opens at the current day and time.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Resource grouping** The selected week is repeated under each resource, Ryan, Kate, and John, so every resource has its own week view in the scheduler grid.
- **Time grid** The scheduler shows a 17-hour range from 5 AM to 10 PM and can be scrolled vertically. It also scrolls horizontally when the resources are wider than the page.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Multi-resource events** Events assigned to more than one resource appear in each involved resource column for the same day.
- **Synchronized multi-resource updates** Dragging or resizing a multi-resource event updates the corresponding event instance for the other assigned resources.
- **Repeated event examples** The demo includes multi-resource events such as Impact Training for Kate and John on two days, General orientation for Ryan, Kate, and John on the current day, and Product team mtg. for Kate and John on the next day.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event interaction** Hovering over an event highlights it in all its columns and shows resize handles for changing its duration. It can be dragged to another time, day, or resource.
- **Event selection** Clicking an event selects and highlights it. The Delete key removes the selected event from all its columns.
- **Event creation** Double-clicking the time grid or clicking and dragging on it creates a new green event and opens a popup next to the event card.
- **Popup form** The popup includes a `Title` text field prefilled with `New event`, and under `Select event participants` a multi-select segmented control with the resource names Ryan, Kate, and John, where the resource of the clicked column is selected. The same popup opens with the data of an event when its card is double-clicked. A click outside doesn't close it.
- **Popup confirmation** The popup footer includes an `OK` button to confirm the event details and a `Cancel` button. For a new event, `Cancel` removes the event again.

## Best for

- **Shared work calendars** Scheduling meetings, training sessions, or other events that involve more than one person while keeping the event visible under each assigned resource.
- **Mixed resource scheduling** Modeling scenarios where an event needs multiple resource types, such as scheduling both an instructor and an aircraft for a flight training class.
- **Multi-resource event editing** Keeping shared events in sync when users drag, resize, create, or edit events across resource columns.
