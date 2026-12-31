To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/event-bulk-actions-edit-delete-update#).

## Demo description

Multiple event selection can be turned on with the `selectMultipleEvents` option. Selecting multiple events can be done through user interaction with `CTRL`/`SHIFT`/`CMD` + click, by dragging an area over the events (holding `SHIFT` when events can be created by dragging), or programmatically eg. click of a button or 'select all' checkbox.

Bulk operations like delete and update can be applied to the selected events. Deleting with the `backspace` or `delete` keys works when event creation or the `eventDelete` option is turned on, and custom actions can be also applied. The selection can be easily retrieved and updated with the `selectedEvents` option and the `onSelectedEventsChange` event.

Custom actions can be performed with external buttons or with context menu activated on right-click.

## Implementation instructions

- Use `view: { timeline: { type: 'week' } }`.
- Set `selectMultipleEvents: true` to enable multi-event selection with `CTRL`/`SHIFT`/`CMD` + click, and area selection with a mouse drag on empty cells. When events can be created by dragging (`dragToCreate: true`), the area needs `SHIFT` + drag.
- Define 6 named resources for the `resources` option, each with `id` (1 to 6), `name` and `color`: Ryan (`#fdf500`), Kate (`#ff4600`), John (`#ff0101`), Mark (`#239a21`), Sharon (`#8f1ed6`), Ashley (`#01adff`).
- Load the events as JSON from `https://node.mobiscroll.com/trial/timeline-events/`.
- Call `getJson(url, callback)` in `useEffect`, and set the state that is passed as `data` in the callback.
- **Created events**: if users can create events in the calendar, add them in `onEventCreated` to the state that is bound to `data`: `setMyEvents((prevEvents) => [...prevEvents, ...args.eventItems.map((item) => item.event)])`. `eventItems` has one item for each new event. Without it, the calendar shows a new event only until `data` changes the next time.
- Use a two-column layout in a Mobiscroll page, which has the background of the theme. In it is an element with `mbsc-grid mbsc-no-padding`, and in that one `mbsc-row`: the calendar takes 9 of 12 columns and stands on the right (`mbsc-col-sm-9 mbsc-push-sm-3`), the side panel takes 3 and stands on the left (`mbsc-col-sm-3 mbsc-pull-sm-9`). The panel contains three action buttons ("Select all from view", "Reset selection", "Update selected") in an `mbsc-button-group-block`, the title "Currently selected" (`mbsc-form-group-title`), and a scrollable list of the titles of the selected events.
- The page is the `Page` component.
- CSS: the list of titles has `height: 500px`, `overflow: auto` and no padding at the top and the bottom. The calendar has `border-left: 1px solid #ccc` as a line between the columns.
- Keep the selection in state: pass it as `selectedEvents`, set it in `onSelectedEventsChange` from `args.events`, and draw the list of titles from it.
- Keep the first and the last day of the view, `args.firstDay` and `args.lastDay` of `onPageLoading`, for "Select all from view".
- Set them in a `setTimeout`, because the event fires while the calendar renders.
- **"Select all from view"**: get the visible events with `getEvents(firstDay, lastDay)` of the calendar instance, set them as the selection, and show the toast "All events selected from view".
- Get the instance with a ref: `calRef.current.getEvents(firstDay, lastDay)`.
- **"Reset selection"**: set the selection to `[]`, and show the toast "Selection cleared".
- **"Update selected"**: with no event to act on, do nothing. Otherwise change the color of each event to orange, set the selection to `[]`, and show the toast "All selected events' color changed to orange".
- Update a copy of the array that is bound to `data`: find each event in it by its `id`, start from the event in the array and not from the selected one, so several occurrences of one recurring event add up, and skip an event that is no longer there. **Non-recurring**: replace it with a copy that has `color: 'orange'`. **Occurrence of a recurring event** (`event.recurring` is set): add `event.start` to the `recurringException` array of a copy of the original event (start with an empty array when it has none yet), and append a new event, a copy of the occurrence with `color: 'orange'`, `recurring: undefined` and `'_' + formatDate('YYYY-MM-DD', event.start)` added to its `id`.
- **Delete**: with no event to act on, do nothing. Otherwise show a confirm dialog with the title "Are you sure you want to delete the following events?", the titles of the events joined by `', '` as the message, and "Delete" as `okText`. Delete when its result is `true`, then set the selection to `[]` and show the toast "Deleted".
- In a copy of the array that is bound to `data`, remove a **non-recurring** event, found by its `id`. For an **occurrence of a recurring event**, add `event.start` to the `recurringException` array of a copy of the original event (start with an empty array when it has none yet).
- The dialog is the `Confirm` component and the toast is the `Toast` component, both with `isOpen`. Read the result in the `onClose` of `Confirm`, `(result) => { ... }`. Keep the events to delete in a state of their own when you open the dialog, and take the message and the events to delete from it: the menu closes before the user answers, so `selectedEvent` is already empty then. Set `isOpen` back to `false` in the `onClose` of both, or they don't open again.
- **Delete with the keyboard**: add a `keydown` listener to the container of the page, and call the delete function when Delete or Backspace is pressed and the dialog isn't open. It works with the focus on an event, and also after a click on "Select all from view".
- When users can create events (`clickToCreate` or `dragToCreate`), or with `eventDelete: true`, the calendar deletes the focused event with these keys by itself. It fires `onEventDelete` before that, or `onEventUpdate` with `args.isDelete` for a recurring event. Call the delete function in both, and return `false`, so nothing is deleted before the answer. Return `false` also when the dialog is already open, and keep a flag for that, so it doesn't open twice.
- **Right-click context menu**: in `onEventRightClick`, call `args.domEvent.preventDefault()`, and open a select with the options "Update" and "Delete", anchored to `args.domEvent.target`. If `args.event` is not one of the selected events (compare `id` and `start`, the occurrences of a recurring event share the `id`), keep it as `selectedEvent`: update and delete act on it instead of on the selection. Clear `selectedEvent` when the menu closes, so the buttons only act on the selection.
- The menu is a `Select` with `display="anchored"`, `touchUi={false}`, the options in `data`, and `inputProps={{ type: 'hidden' }}`, so that no field shows. Keep the `anchor` in state, and set `isOpen` to `true` in a `setTimeout`. Act in `onChange` on `args.value`. In `onClose`, set `isOpen` to `false` and empty the `value`, so that the same action can be chosen again.

## What this demo shows

- A desktop weekly timeline where days are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between weeks, and the Today button returns to the current date.
- **Week view** The strip below the header shows the days of the selected week, Sunday to Saturday, each one above its hours, with the current date highlighted.
- **Time grid** The timeline displays hourly columns, 24 for each day, and opens at the current time.
- **Resources** Six resources, Ryan, Kate, John, Mark, Sharon and Ashley, are shown as separate timeline rows.
- **Current time** A vertical line with a blue time label marks the current time.
- **Bulk action panel** A side panel on the left of the timeline contains `Select all from view`, `Reset selection`, and `Update selected` actions. Below a width of 576px, it stands under the timeline.
- **Select all from view** Clicking this action selects all events currently visible, highlights them in the week view, and shows a bottom-centered toast message: `All events selected from view`.
- **Reset selection** Clicking this action clears the current selection and shows a bottom-centered toast message: `Selection cleared`.
- **Update selected** Clicking this action changes the color of all selected events to orange and shows a bottom-centered toast message: `All selected events' color changed to orange`. With nothing selected, nothing happens.
- **Currently selected** The side panel includes a `Currently selected` section that is empty by default and lists the titles of all selected events when one or more events are selected.
- **Multi-selection** Users can select multiple events with `CTRL`/`SHIFT`/`CMD` + click.
- **Area selection** Dragging the mouse from an empty cell draws an area and selects every event it touches.
- **Context menu** Right-clicking an event opens a small popup with `Update` and `Delete` actions for that event, or for all selected events if it is one of them.
- **Delete** The `Delete` action of the context menu and the Delete and Backspace keys open a confirm dialog, `Are you sure you want to delete the following events?`, with the titles of the events and the buttons `Cancel` and `Delete`. After `Delete`, a toast message says `Deleted`.
- **Event cards** Events appear as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Resource row height** Resource rows grow with the number of events that overlap in them.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Bulk schedule updates** Selecting several events and applying the same change, such as updating the color of multiple scheduled items at once.
- **Resource planning workflows** Managing schedules where events are grouped by resource and users need to act on several assignments in the same timeline view.
- **Operational cleanup** Reviewing a week of visible events and clearing, updating, or deleting selected items without editing each event individually.
- **Multi-event review** Tracking the current selection in a side panel so users can confirm which events will be affected before running a bulk action.
- **Context-specific actions** Giving users quick access to update and delete actions from a right-click menu while still supporting toolbar-style bulk actions.
