To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/cut-copy-paste-events-between-calendars#).

## Demo description

While copy & pasting one or more events is useful, sometimes being able to move events between two separate calendars can improve productivity. How the calendars are laid out depends on the application, but the basic idea is that you will need to be able to tell where the events from the clipboard will be pasted.

In this example this is implemented by tracking the active instance, which is determined by the active tab of the segmented control. With this out of the way, `CTRL`/`CMD`+`C`/`X`/`V` handle the copy, cut and paste actions. `CTRL`/`CMD`+`Z` takes back the last change, and pressed again the one before it: new, moved, resized, pasted and deleted events.

- **Looking for multiple event selection & bulk operations?** [Take a look at the previous example &#8594;](https://demo.mobiscroll.com/react/eventcalendar/event-bulk-actions-edit-delete-update#)

## Related demos

- [Take a look at the previous example &#8594;](https://demo.mobiscroll.com/react/eventcalendar/event-bulk-actions-edit-delete-update#)

## Implementation instructions

- Use `view: { calendar: { labels: 'all' } }` (not `true` — `'all'` shows every event label without collapsing). Enable `clickToCreate: true` (a double click), `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`, and `selectMultipleEvents: true` on both calendars.
- The first calendar starts with five events of the current month, for example `Business of Software Conference` from the 2nd, 9:00, to the 6th, 18:00 (`#ff6d42`), and `Green box to post office` on the 10th, 7:00 to 8:00 (`#6e7f29`). The second one starts with four, for example `General orientation` on the 8th, 15:00 to 16:00 (`#a71111`), and `Friends binge marathon` from the 10th, 13:00, to the 14th, 21:00 (`#7bde83`). The events have a `title`, a `start`, an `end` and a `color`, and no `id`: the calendar gives them one.
- Render two calendars in a stacked container. Both are always in the DOM; the inactive one is hidden with a CSS class: `visibility: hidden; position: absolute; top: 0; right: 0; bottom: 0; left: 0`. A segmented control above the container switches between "First calendar" and "Second calendar". On switch, move the class to the other calendar, set `toDate` to the last known month of the calendar that shows now, and clear the selection of the hidden one.
- Keep `activeCalendar` (`'first'` or `'second'`) in state. Set it in the change event of the `SegmentedGroup`, use it for `checked` of the two `Segmented`, and set the class with `className` on each `Eventcalendar`. Keep the events and the selected events of each calendar in state too: `data` and `selectedEvents`, with `onSelectedEventsChange` to store `args.events`.
- **CSS**: the segmented control has `width: 300px` and `margin-left` and `margin-right: auto`. The page, the container and the elements around the two calendars have `height: 100%`, and so have their parents, so that the calendar fills the page. The container is a column (class `mbsc-flex-col`): the control stands in `mbsc-flex-none`, the calendars in `mbsc-flex-1-1`.
- In `onEventCreated`, add the new event to the events of the active calendar, the state that is bound to its `data`: `(events) => [...events, args.event]` in its setter. Without it, the calendar shows a new event only until `data` changes the next time. Then record it for Undo.
- Record a move or a resize for Undo in `onEventUpdated`: `args.eventItems` has one item for each event, also when several selected events are dragged together, with the event before (`oldEvent`) and after (`event`).
- Track each calendar's current month separately (`firstToDate`, `secondToDate`) via `onPageLoading` using `args.month`. Also keep a shared `toDate` pointing to the active calendar's current month — this is the paste destination month.
- Set them in a `setTimeout`, because the event fires while the calendar renders.
- Maintain clipboard state: `selectedEvents` (events to paste), `action` (`'copy'` or `'cut'`), the calendar that events were cut from, `originDate` (the active `toDate` at copy/cut time), and `changes`, the list of changes for Undo.
- Each create, move, resize, paste and delete is one entry of `changes`, which is kept in a ref: `removed`, the events that were taken out, and `setSource`, the state setter of the calendar they came from; `added`, the events that were put in, and `setTarget`, the state setter of the calendar they went to. For a move or a resize, `removed` has the events as they were before and `added` the ones after.
- **Shortcuts**: listen to `keydown` on an element around the control and both calendars. With `ev.ctrlKey` or `ev.metaKey`, and without `ev.shiftKey`, pass `ev.key` to one function, `detectAction(key)`: `c`, `x`, `v` and `z`. When `ev.key` is `Delete`, call it with `delete`: after a move or a paste the focus is on the hidden dummy element (see "Focus"), and the calendar doesn't hear the key. When the calendar has deleted the events itself, none of them is left, and nothing more happens. The context menu calls the same function, also with `delete`.
- **Copy** (`Ctrl/Cmd+C`): store copies of the active calendar's selected events in `selectedEvents`, so that a later move or an Undo doesn't change what is pasted. Leave out selected events that are no longer in the calendar. Record `originDate = toDate`, set `action = 'copy'`, show toast.
- **Cut** (`Ctrl/Cmd+X`): same as copy but `action = 'cut'`, and record the calendar. Events are not removed until paste. A cut alone changes nothing in the calendar, so it isn't recorded for Undo.
- **Paste** (`Ctrl/Cmd+V`): for each event in `selectedEvents`, clone it, delete its `id`, so that it gets a new one, then adjust start/end by subtracting `monthDiff(toDate, originDate)` months (preserving duration). When the month has no such day, `setMonth()` runs over into the next one: `setDate(0)` takes it back to the last day of the month. Add the cloned event to the active calendar, and add the paste to `changes`. For **cut**: paste only the events that are still in their calendar, also remove the originals from the source calendar, show snackbar with "Undo"; for **copy**: show toast. After paste, clear `selectedEvents` only if action was cut.
- **Delete** (context menu): remove the selected events from the active calendar, add the delete to `changes`, show snackbar with "Undo" that takes back this delete. Skip selected events that are already gone, so that Undo doesn't bring them back twice.
- On the `Delete` key the calendar deletes the selected events itself, before the key handler of the page runs. Handle it in `onEventDeleted`: remove `args.events` from the events of the active calendar, add the delete to `changes`, and show the snackbar.
- **Focus**: after each change, move the focus to a hidden dummy element (with a `tabindex` of -1) inside the element that listens to the keys: after a drag the focus is on the page's body, and the next shortcut, such as Undo, would not be heard. Do the same in `onEventDragEnd`, because a drop that changes nothing takes the focus away too. Use `focus({ preventScroll: true })`, so that the page doesn't jump.
- **Undo**: `Ctrl/Cmd+Z` takes back the last entry of `changes`, and pressed again the one before it. The snackbar's button takes back the change that the snackbar is about, also when there are newer ones. Do it only when the entry is still in the list, so that each change is taken back once. Remove the `added` events from their calendar, put the `removed` ones back into theirs, clear the selection, and show a toast ("Event reverted", or "Events reverted" for more than one). The change can be in the calendar that isn't shown, so the toast comes for a delete too. When a paste is taken back by the snackbar, take the pasted events out of the later entries too, otherwise the next Undo would bring them back. Drop the entries that are empty then, or the next Undo would only show the toast.
- To take events out, filter the array of the calendar by the `id` of the `added` events; to put them back, append the `removed` ones, each time in a new array.
- There is no redo. Leave out the shortcuts while `Shift` is held, so that `Ctrl/Cmd+Shift+Z`, which many apps use for redo, doesn't undo one more change.
- **Right-click context menu**: a select without a visible field, with the options `Copy` (value `c`), `Cut` (`x`), `Paste` (`v`) and `Delete` (`delete`). Set `touchUi: false`, `display: 'anchored'`, `buttons: []`, the clicked element (`args.domEvent.target`) as `anchor`, and `focusTrap: false`, so that the page can take the focus after an action. Pass the chosen value to `detectAction`, and clear the value of the select when it closes, so that the same action can be chosen again.
- Render the menu as a `Select` with `inputProps={{ type: 'hidden' }}`, and open it with `isOpen`, in a `setTimeout` after its `data` and `anchor` are set. Act in `onChange`; in `onClose` set `isOpen` to `false` and `value` to `null`.
- On `onEventRightClick`: open the menu with all options enabled; if the right-clicked event is not among the selected ones, select just that event. On `onCellRightClick` (empty cell): open it with Copy/Cut/Delete disabled, only Paste enabled. Call `args.domEvent.preventDefault()` in both, against the menu of the browser. A right click on an event fires both: keep in a flag that the menu of the event opens, do nothing in the second one then, and clear the flag in `onClose` of the menu.
- **Messages**: `Event copied`, `Event cut`, `Event pasted`, `Event deleted` and `Event reverted`, with `Events` for more than one. The snackbar has `duration: 3000` and a `button` with `text: 'Undo'` and an `action`.
- Render a `Toast` and a `Snackbar` with `isOpen`, `message` and `onClose`, which sets `isOpen` back to `false`. Keep the change that the snackbar is about in a state of its own, for its `action`.
- `monthDiff(d1, d2)`: returns `d2.getMonth() - d1.getMonth() + 12 * (d2.getFullYear() - d1.getFullYear())` — used to shift pasted event dates to the destination calendar's current month.

## What this demo shows

- A desktop month view event calendar with multiple events and the standard calendar header controls.
- **Calendar header** The header shows the current month and year on the left, and month navigation arrows with a `Today` button (for jumping back to the current date) between them on the right. The arrows are blue in the iOS theme.
- **Event creation** Users can create events by clicking and dragging across day cells or by double-clicking a day cell.
- **Calendar switcher** A segmented control, centered above the calendar, lets users switch between the First calendar and the Second calendar. Each calendar has its own events and keeps its own month.
- **Default state** The First calendar is selected when the demo loads.
- **Selection and transfer** One or more events can be selected in the active calendar, several with `CTRL`/`SHIFT`/`CMD` + click, and then copied or cut for transfer to the other calendar.
- **Keyboard actions** `CTRL`/`CMD` + `C`, `X` and `V` copy, cut and paste the selected events. `CTRL`/`CMD` + `Z` takes back the last change, and pressed again the one before it.
- **Undo** Creating, moving, resizing, pasting and deleting events can be undone, in both calendars. After a delete, or after pasting events that were cut, a snackbar also offers an `Undo` button for that change.
- **Messages** A message at the bottom center tells what happened, such as `Event copied`, `Events cut`, `Event pasted`, `Events deleted` or `Event reverted`.
- **Context menu** Right-clicking an event selects it, unless it is selected already, and opens a popup with Copy, Cut, Paste, and Delete actions for the selected events. On an empty part of a day cell only Paste is enabled.
- **Cross-calendar workflow** After selecting events in one calendar, users can switch to the other calendar and paste them there. Events that were cut stay in their calendar until they are pasted.
- **Pasting in another month** A pasted event keeps its day and its length. When the month has no such day, it goes to the last day of the month.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Label interaction** Clicking an event label selects the event, and the label is filled with its color.
- **Event interaction** Hovering over an event label highlights it and shows resize handles on both sides, indicating that the event can be resized by clicking and dragging. An event can also be dragged to another day; when several events are selected, they move together.

## Best for

- **Multi-calendar workflows** Applications where users need to move or duplicate events between separate calendars.
- **Planning tools** Scheduling and planning interfaces that need month-based visibility together with fast event transfer actions.
- **Desktop-heavy use cases** Workflows where keyboard shortcuts and right-click actions help users work more efficiently.
- **Bulk event handling** Scenarios where users may need to select and move multiple events instead of updating them one by one.
- **Forgiving editing** Calendars where users move, resize and paste events a lot, and need a way back from a mistake.
