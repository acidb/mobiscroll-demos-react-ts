To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/event-bulk-actions-edit-delete-update#).

## Demo description

Multiple event selection can be turned on with the `selectMultipleEvents` option. Selecting multiple events can be done through user interaction with `CTRL`/`SHIFT`/`CMD` + click, by dragging an area over the events (holding `SHIFT` when events can be created by dragging), or programmatically eg. click of a button or 'select all' checkbox.

Bulk operations like delete and update can be applied to the selected events. Things like deleting with the `backspace` or `delete` buttons work out of the box but custom actions can be also applied. The selection can be easily retrieved and updated with the `selectedEvents` option and the `onSelectedEventsChange` event.

Custom actions can be performed with external buttons or with context menu activated on right-click.

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }`. Set `selectMultipleEvents: true` to enable Ctrl/Shift/Cmd+click multi-selection and Shift + drag area selection. Load events from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. React/Angular/Vue: assign the fetched array to the state/property bound to the `data` prop. JavaScript and jQuery: call `inst.setEvents(events)` on load.
- **Created events**: if users can create events in the calendar, add them in `onEventCreated` to the state that is bound to `data`: `setMyEvents((prevEvents) => [...prevEvents, ...args.eventItems.map((item) => item.event)])`. `eventItems` has one item for each new event. Without it, the calendar shows a new event only until `data` changes the next time.
- Use a two-column layout: the calendar occupies most of the space; the sidebar contains three action buttons and a scrollable list of selected event titles. Button labels: "Select all from view", "Reset selection" and "Update selected".
- Track `firstDay` and `lastDay` via `onPageLoading` (`args.firstDay`, `args.lastDay`). `onSelectedEventsChange` → update the current selection and refresh the displayed titles list.
- **"Select all"**: call `inst.getEvents(firstDay, lastDay)` to retrieve visible events, then set them as selected; in JavaScript and jQuery, call `inst.setSelectedEvents(events)`. Show toast.
- **"Reset selection"**: clear `selectedEvents`; in JavaScript and jQuery, call `inst.setSelectedEvents([])`. Show toast.
- **"Update selected"**: with no event to act on, do nothing. Otherwise iterate the events. For **recurring occurrences**: create a new event from a copy of the occurrence, with `recurring` cleared, `color: 'orange'` and `'_' + formatDate('YYYY-MM-DD', event.start)` appended to the `id`, and add `event.start` to the `recurringException` of the original event. For **non-recurring**: set `color: 'orange'` on a copy. React/Angular/Vue: start from the event in the array bound to `data`, found by its `id`, so several occurrences of one recurring event add up, and skip an event that is no longer there. JavaScript and jQuery: call `inst.updateEvent(updatedEvents)` and `inst.addEvent(newEvents)`. Reset selection, show toast.
- **`deleteSelectedEvents()`**: with no event to act on, do nothing. Otherwise show a confirm dialog ("Are you sure you want to delete the following events?" / okText: "Delete") with selected event titles joined by `', '`. In its `onClose`, when the result is `true`: for **recurring** events add `event.start` to the `recurringException` of the original event; for **non-recurring**, remove from the events array; in JavaScript and jQuery, call `inst.removeEvent(eventsToDelete)` and `inst.setSelectedEvents([])`. Reset selection, show "Deleted" toast.
- **Delete entry points**: (1) **`onEventDelete`**; (2) **`onEventUpdate` with `args.isDelete === true`**, for recurring events; (3) **context menu "Delete"**; (4) the keyboard, see below. Use a `confirmOpen` flag to prevent double-triggering, and return `false` from (1) and (2) also when the dialog is already open, so nothing is deleted before the answer.
- **Right-click context menu**: `onEventRightClick` → `args.domEvent.preventDefault()`, open an anchored `Select` popup with "Update" / "Delete" options. If `args.event` is not one of the selected events (compare `id` and `start`, the occurrences of a recurring event share the `id`), store it as `selectedEvent`: `updateSelectedEvents()` and `deleteSelectedEvents()` act on it instead of on the selection. Clear `selectedEvent` when the menu closes, so the buttons only act on the selection.
- **Keyboard delete**: attach a `keydown` listener on the container; if Delete or Backspace is pressed and no confirm dialog is open, call `deleteSelectedEvents()`.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Week view** The fixed strip below the header displays the days of the selected week, with the current date highlighted by a blue circle.
- **All-day events** All-day events appear in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected week.
- **Bulk action panel** A side panel next to the scheduler contains `Select all from view`, `Reset selection`, and `Update selected` actions.
- **Select all from view** Clicking this action selects all events currently visible, highlights them in the week view, and shows a bottom-centered toast message: `All events selected from view`.
- **Reset selection** Clicking this action clears the current selection and shows a bottom-centered toast message: `Selection cleared`.
- **Update selected** Clicking this action changes the color of all selected events to orange and shows a bottom-centered toast message: `All selected events' color changed to orange`. With nothing selected, nothing happens.
- **Currently selected** The side panel includes a `Currently selected` section that is empty by default and lists the titles of all selected events when one or more events are selected.
- **Multi-selection** Users can select multiple events with `CTRL`/`SHIFT`/`CMD` + click.
- **Area selection** Holding `SHIFT` and dragging from an empty cell draws an area and selects every event it touches.
- **Context menu** Right-clicking an event opens a small popup with `Update` and `Delete` actions for that event, or for all selected events if it is one of them.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed above the title.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue current-time line appears across the time grid, with a small blue dot marking the current date.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event interaction** Hovering over events highlights them and shows drag and resize handles for repositioning or changing duration.

## Best for

- **Scheduling tools** Scheduling interfaces where users need to review and manage many visible events in a week view.
- **Resource management** Resource planning workflows that require selecting and adjusting multiple bookings, assignments, or availability blocks together.
- **Operations teams** Internal tools for managing appointments, team shifts, project deadlines, or other time-based records in batches.
- **Mixed individual and batch actions** Use cases that need both multi-event actions and single-event actions from a contextual right-click menu.
