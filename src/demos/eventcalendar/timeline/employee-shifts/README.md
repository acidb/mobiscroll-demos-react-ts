To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/employee-shifts#).

## Demo description

Use the summary mode of the timeline view with `eventDisplay: 'fill'` that can be configured under the `timeline` settings of the `view` option.

This will give you summarized daily events similar to the [event calendar labels](https://demo.mobiscroll.com/react/eventcalendar/event-labels#) where each event is printed under the appropriate day, time slot (shift) for the appropriate resource one after the other.

Build a custom add/edit dialog with the necessary fields. The event dialog can be fully custom as seen in this [CRUD example](https://demo.mobiscroll.com/react/scheduler/create-read-update-delete-CRUD#).

Customize the dialog header with a custom header renderer function using the `renderHeader` option.

## Implementation instructions

- Use the timeline view in summary mode, `view: { timeline: { type: 'week', eventDisplay: 'fill', startDay: 1, endDay: 5 } }`, to render shift events within resource rows and named slot buckets. `startDay` and `endDay` show only work days.
- Define the Morning and Afternoon shift buckets with the `slots` option: `[{ id: 1, name: 'Morning' }, { id: 2, name: 'Afternoon' }]`. Each event references its slot via the `slot` field, next to its `resource`.
- Give each employee a `color` property on the resource object, next to `id`, `name`, and the custom `title` (job title) and `img` (address of the picture). Mobiscroll automatically applies the resource color to its events, so no extra event-level styling is needed.
- Use `renderResource` to display a custom resource row with the employee's avatar image, name, and job title.
- Enable `clickToCreate: true` so users can create a new shift by double-clicking an empty cell. Set `dragToMove: true` so existing shifts can be repositioned by dragging, and set `dragToCreate: false` and `dragToResize: false` to prevent accidental event creation by drag and to keep shift boundaries tied to the slot definition.
- Use `extendDefaultEvent` to set the correct `start`, `end` and `title` on every newly created event based on which slot it lands in, the `slot` of the event that it receives: Morning maps to 07:00–13:00 and Afternoon to 12:00–18:00.
- Set `eventOverlap: false` to block placing a second shift for the same employee in the same slot on the same day.
- Use the `invalid` option to mark specific resource-slot-day combinations where shifts cannot be created or moved, such as an employee's day off or a slot they are not eligible for. Each entry has a `start` (0:00) and an `end` (23:59) of one day, a `resource` and a `slot`.
- Use `onEventCreated` to intercept the newly created event, populate the popup with the slot-derived time range, and open the add form. The `slotObj` in the event args provides the slot name for the popup header. The new shift isn't in your state yet: until you add it, the calendar only shows it temporarily.
- Use `onEventClick` to open the edit form for an existing shift. Read `resourceObj` and `slotObj` from the event args to build a descriptive popup header showing the employee name, day, and slot.
- Use `onEventUpdated` to detect when a shift has been dragged from one slot to another: `args.event.slot` differs from `args.oldEvent.slot`. When the slot changes, recalculate and overwrite the event's start, end, and title to match the new slot's fixed time range, and replace the event in a copy of the state.
- Use `onEventDeleted` to do the same for the Delete key as for the Delete button.
- Use `onEventCreateFailed` and `onEventUpdateFailed` to show a `Toast` when a shift cannot be placed or moved, for example because the target cell is marked invalid or blocked by `eventOverlap`. Its `isOpen` and `message` come from state. Set `isOpen` back to `false` in its `onClose`.
- Build the add/edit popup with the `Popup` component and open it with `isOpen`, from state. Set `isOpen` back to `false` in its `onClose`.
- Set `display: 'bottom'` and `fullScreen: true` on the popup, and use its `responsive` option to switch from this full-screen bottom sheet on mobile to a centered fixed-width dialog on larger screens: `responsive: { medium: { display: 'center', width: 400, fullScreen: false, touchUi: false } }`. Set `closeOnOverlayClick: false` on the popup, so that a click outside doesn't close the form and lose what was typed. `contentPadding: false` lets the fields reach the sides of the popup, and `scrollLock: false` leaves the page scrollable.
- Set `buttons: ['cancel', { text: 'Add', keyCode: 'enter', handler, cssClass: 'mbsc-popup-button-primary' }]` on the popup, with "Save" as the text for editing. `keyCode: 'enter'` lets the Enter key do the same.
- Render a custom popup header with the popup's `renderHeader`: a primary line — such as "Edit Ryan's hours" or "New shift" — and a secondary line with the day name, slot name, and date.
- Inside the popup, use a `Datepicker` and connect it to two `Input` fields (`dropdown`, for the arrow) via `startInput` and `endInput`, so the start and end times appear as separate labelled inputs that open the shared range picker. Pass state setters as the `ref` of the fields, and the two values to the picker. Keep its `value` in state, and set it in its `onChange`, from `args.value`.
- Set these options on the date picker: `controls: ['time']`, `select: 'range'`, `display: 'anchored'`, `touchUi: false`, `showRangeLabels: false`, `stepMinute: 30` and `timeWheels: '|h:mm A|'`, for one list with the whole times. Constrain the allowed range with `minTime` and `maxTime` derived from the current slot: `'07:00'` and `'13:00'`, or `'12:00'` and `'18:00'`.
- Add a text area for the notes, and save them in a custom `notes` field of the event.
- Lay out the form with our classes: the two time fields, with the labels "Shift start" and "Shift end", stand in an element with the class `mbsc-form-group`, and the text area, with the label "Notes", in a second one. The Delete button, "Delete shift", has the class `mbsc-button-block` and stands in an element with the class `mbsc-button-group`. Without them the fields touch the header, and the button is small, at the left edge.
- On save, when only one of the two times is set, use it for both `start` and `end`. When the user emptied both, the value of the date picker is `null`: keep the event's own `start` and `end`. Take only the hours and minutes from the picker, keep the day of the event, and write the times into the title, such as "07:00 - 13:00".
- Format the times of the title with `formatDate('HH:mm', date)`.
- **Saving and Cancel**: in edit mode, replace the event in a copy of the array and set the state. In add mode, add the new event to a copy. When the popup closes after the add form was canceled, set the state to a copy of the array, to remove the temporary event.
- For deletion, add a Delete button (`color="danger"`, `variant="outline"`) to the edit popup that removes the shift from the state immediately and closes the popup, then shows a `Snackbar` with an Undo action, `button={{ text: 'Undo', action }}`, that adds the deleted shift to the state again. Keep the deleted shift in a state of its own for it. Open the `Snackbar` with `isOpen`, with `message="Shift deleted"`, and set `isOpen` back to `false` in its `onClose`.
- **CSS for the calendar**, with a class of your own on it, here `mds-employee-shifts`: `.mds-employee-shifts .mbsc-timeline-resource-col { width: 200px }`, and `.mds-employee-shifts .mbsc-schedule-event-inner { text-align: center; height: 36px; line-height: 36px }`, so that the times stand in the middle of the shifts.
- **CSS for the resources**: picture and texts stand side by side in an element with the class `mbsc-flex`. The picture is `40px` wide and high, the texts have `padding: 0 7px`. The name is `14px` with `line-height: 24px`, the job title `12px`, `font-weight: 400`, with `line-height: 16px`.
- **CSS for the popup header**: the first line is `16px`, the second `14px` with `font-weight: 600` and `opacity: .6`, both with `line-height: 20px`.

## What this demo shows

- A weekly timeline-based shift planner that displays employees as resource rows and shows only work days, Monday to Friday.
- **Shift structure** Each day is divided into two named slots, Morning and Afternoon, instead of showing shifts by exact position on a time grid.
- **Resources** Each of the eight rows represents an employee, with a picture, the name and the job title, and the events shown in that row are the scheduled shifts for that employee.
- **Visual distinction** Each employee has an assigned color, and their shifts use that color in the timeline. The text of a shift is its time, such as "07:00 - 13:00".
- **Blocked slots** Two slots are gray: the afternoon of the day before today for Kate, and the morning of the day after today for Mark. No shift can be created there or moved there.
- **Editing shifts** Clicking an existing shift opens a popup with an edit form where the shift start and end times can be changed and notes can be added. Its header says, for example, "Edit Ryan's hours" and "Tuesday Morning, 29 December 2026".
- **Deleting shifts** The edit popup includes a "Delete shift" button that removes the shift immediately, then shows a snackbar at the bottom, "Shift deleted", with an Undo action to restore it.
- **Deleting with the keyboard** The Delete or Backspace key removes the selected shift, with the same snackbar.
- **Creating shifts** Double-clicking an empty timeline slot opens a popup for adding a new shift. Its header says "New shift" and shows the day, the slot and the date.
- **Add form** The create popup lets users set the shift start and end times and add notes before saving. The times start as those of the slot, 7:00 AM to 1:00 PM or 12:00 PM to 6:00 PM. Cancel removes the new shift again.
- **Time picker** The two time fields open a list of times in steps of 30 minutes. Only the times of the slot can be chosen.
- **Moving shifts** A shift can be dragged to another day, slot or employee. In another slot it gets the times of that slot. A slot takes one shift for each employee: on a taken or blocked slot the shift goes back, and a toast says "Can't move shift". A double click on a blocked slot gives the toast "Can't create shift".
- **Popup size** The popup stands in the center of the screen, 400px wide. On screens narrower than 768px it stands at the bottom and takes nearly the full height. A click outside doesn't close it.

## Best for

- **Employee shift planning** Weekly rota and shift scheduling interfaces where employees are shown as resources.
- **Work-week scheduling** Setups that focus on working days only rather than a full seven-day timeline.
- **Named-shift layouts** Scenarios where shifts are organized into fixed slots such as Morning and Afternoon instead of being positioned by exact time.
- **Color-coded teams** Calendars where resource-based color coding helps users quickly identify which shifts belong to which employee.
- **Direct calendar editing** Applications where users need to create, update, delete, and restore shifts directly from the calendar UI.
