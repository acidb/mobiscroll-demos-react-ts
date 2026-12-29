To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/event-bulk-actions-edit-delete-update#).

## Demo description

Multiple event selection can be turned on with the `selectMultipleEvents` option. Selecting multiple events can be done through user interaction with `CTRL`/`SHIFT`/`CMD` + click or programmatically eg. click of a button or 'select all' checkbox.

Bulk operations like delete and update can be applied to the selected events. Things like deleting with the `backspace` or `delete` buttons work out of the box but custom actions can be also applied. The selection can be easily retrieved and updated with the `selectedEvents` option and the `onSelectedEventsChange` event.

Custom actions can be performed with external buttons or with context menu activated on right-click.

- **Interested in moving events between two separate calendars?** [Check out the next example for cut, copy, paste events &#8594;](https://demo.mobiscroll.com/react/eventcalendar/cut-copy-paste-events-between-calendars#)

## Related demos

- [Check out the next example for cut, copy, paste events &#8594;](https://demo.mobiscroll.com/react/eventcalendar/cut-copy-paste-events-between-calendars#)

## Implementation instructions

- Use `view: { calendar: { labels: 'all' } }`. Set `selectMultipleEvents: true` to enable Ctrl/Shift/Cmd+click multi-selection. Load events from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. React/Angular/Vue: assign the fetched array to the state/property bound to the `data` prop. JS/jQuery: call `inst.setEvents(events)` on load.
- **Created events**: if users can create events in the calendar, add them in `onEventCreated` to the state that is bound to `data`: `setMyEvents((prevEvents) => [...prevEvents, ...args.eventItems.map((item) => item.event)])`. `eventItems` has one item for each new event. Without it, the calendar shows a new event only until `data` changes the next time.
- Use a two-column layout: the calendar occupies most of the space; the sidebar contains three action buttons and a scrollable list of selected event titles. Button labels: "Select all from view", "Reset selection" and "Update selected".
- Track `firstDay` and `lastDay` via `onPageLoading` (`args.firstDay`, `args.lastDay`). `onSelectedEventsChange` → update the current selection and refresh the displayed titles list.
- **"Select all"**: call `inst.getEvents(firstDay, lastDay)` to retrieve visible events, then set them as selected; in JavaScript and jQuery, call `inst.setSelectedEvents(events)`. Show toast.
- **"Reset selection"**: clear `selectedEvents`; in JavaScript and jQuery, call `inst.setSelectedEvents([])`. Show toast.
- **"Update selected"**: with no event to act on, do nothing. Otherwise iterate the events. For **recurring occurrences**: create a new event from a copy of the occurrence, with `recurring` cleared, `color: 'orange'` and `'_' + formatDate('YYYY-MM-DD', event.start)` appended to the `id`, and add `event.start` to the `recurringException` of the original event. For **non-recurring**: set `color: 'orange'` on a copy. React/Angular/Vue: start from the event in the array bound to `data`, found by its `id`, so several occurrences of one recurring event add up, and skip an event that is no longer there. JavaScript and jQuery: call `inst.updateEvent(updatedEvents)` and `inst.addEvent(newEvents)`. Reset selection, show toast.
- **`deleteSelectedEvents()`**: with no event to act on, do nothing. Otherwise show a confirm dialog ("Are you sure you want to delete the following events?" / okText: "Delete") with selected event titles. In its `onClose`, when the result is `true`: for **recurring** events add `event.start` to the `recurringException` of the original event; for **non-recurring**, remove from the events array; in JavaScript and jQuery, call `inst.removeEvent(eventsToDelete)` and `inst.setSelectedEvents([])`. Reset selection, show "Deleted" toast.
- **Delete entry points**: (1) **`onEventDelete`**; (2) **`onEventUpdate` with `args.isDelete === true`**, for recurring events; (3) **context menu "Delete"**; (4) the keyboard, see below. Use a `confirmOpen` flag to prevent double-triggering, and return `false` from (1) and (2) also when the dialog is already open, so nothing is deleted before the answer.
- **Right-click context menu**: `onEventRightClick` → `args.domEvent.preventDefault()`, open an anchored `Select` popup with "Update" / "Delete" options. If `args.event` is not one of the selected events (compare `id` and `start`, the occurrences of a recurring event share the `id`), store it as `selectedEvent`: `updateSelectedEvents()` and `deleteSelectedEvents()` act on it instead of on the selection. Clear `selectedEvent` when the menu closes, so the buttons only act on the selection.
- **Keyboard delete**: attach a `keydown` listener on the container; if Delete or Backspace is pressed and no confirm dialog is open, call `deleteSelectedEvents()`.

## What this demo shows

- A desktop month view event calendar that supports selecting and managing multiple events from the current view.
- **Calendar** A full month calendar displays multiple events, with all events visible and row height expanding to fit the content.
- **Calendar header** The header shows the current month and year on the left, and blue month navigation arrows with a `Today` button (for jumping back to the current date) between them on the right. 
- **Bulk action panel** A side panel next to the calendar contains `Select all from view`, `Reset selection`, and `Update selected` actions.
- **Select all from view** Clicking this action selects all events currently visible, highlights them in the month view, and shows a bottom-centered toast message: `All events selected from view`.
- **Reset selection** Clicking this action clears the current selection and shows a bottom-centered toast message: `Selection cleared`.
- **Update selected** Clicking this action changes the color of all selected events to orange and shows a bottom-centered toast message: `All selected events' color changed to orange`. With nothing selected, nothing happens.
- **Currently selected** The side panel includes a `Currently selected` section that is empty by default and lists the titles of all selected events when one or more events are selected.
- **Multi-selection** Users can select multiple events with `CTRL`/`SHIFT`/`CMD` + click.
- **Context menu** Right-clicking an event opens a small popup with `Update` and `Delete` actions for that event, or for all selected events if it is one of them.
- **Label interaction** Hovering over or clicking an event label selects it and highlights the selected label.
- **Day cell states for future days** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.

## Best for

- **Scheduling tools** Calendar-based scheduling interfaces where users need to review and manage many visible events in a month view.
- **Resource management** Resource planning workflows that require selecting and adjusting multiple bookings, assignments, or availability blocks together.
- **Operations teams** Internal tools for managing appointments, team shifts, project deadlines, or other time-based records in batches.
- **Mixed individual and batch actions** Use cases that need both multi-event actions and single-event actions from a contextual right-click menu.
