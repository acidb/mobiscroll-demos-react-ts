To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/external-drag-drop-sortable-dragula#).

## Demo description

**Dragging events on the Mobiscroll event calendar**

Events can be scheduled by dragging and dropping an external item onto the scheduler with Mobiscroll `draggable`.
In order for that to work you will need to have two things set up:

- Enable the scheduler to receive external events by setting `externalDrop` to `true`.

- Initialize the external events (containers) as `draggable` components.

Use the `Draggable` component to specify a skeleton event through its `dragData` option and reference the draggable container in the `element` option. The `dragData` accepts a full event definition that will be added to the event calendar on drop. If omitted, a default event will be created.

**Working together with SortableJS and Dragula lists**

Mobiscroll provides built-in support for two widely used reorderable drag-and-drop list libraries: [SortableJS](https://sortablejs.github.io/Sortable/) and
[Dragula](https://bevacqua.github.io/dragula/). If you are already using any of these libraries to reorder list items,
they can be seamlessly integrated with the scheduler. This integration enables a smooth workflow where items can be dragged from external lists and scheduled directly onto the calendar.

Events can be created and scheduled by dragging items from third-party lists into the event calendar. To enable this behavior you will need to:

- Allow the scheduler to receive external drops by setting `externalDrop`.
- Use the `sortableJsDraggable` or `dragulaDraggable` plugins to connect the third-party list with the scheduler.

The event data will be read from the dragged element's `data-drag-data` attribute, or the plugin's options expose an `eventData` function where the event
definition (title, start, end, resource, etc.) can be specified.

You can then handle the calendars lifecycle events such as `onEventCreate`, `onEventCreated` or `onEventCreateFailed` to run custom logic (e.g. showing a toast) when a drop succeeds or fails.

**Unscheduling events (or dragging them off a calendar)**

Additionally events can be unscheduled by dragging them out from the scheduler and dropping them
onto an external drop container. To activate this, you will need to:

- Enable the scheduler to allow dragging events out by setting `externalDrag` to `true`.

- Initialize the `dropcontainer`.

Use the `dropcontainer` component and its `onItemDrop` event to handle dropped events.

Events can also be dropped on another event calendar with `externalDrop` enabled.

When an event is dropped into an external drop container or another calendar, it will be deleted from the original calendar and the `onEventDelete` will be fired.

You can also use the `onEventDragLeave` and `onEventDragEnter`, and the drop container's `onItemDragEnter` and `onItemDragLeave` events to provide visual feedback or running custom logic during drag.

Learn more from the external drag & drop documentation.

**Unscheduling events to SortableJS and Dragula lists**
Dropping events from the Eventcalendar to [SortableJS](https://sortablejs.github.io/Sortable/) and
[Dragula](https://bevacqua.github.io/dragula/) lists is also possible with the `sortableJsDraggable`
and `dragulaDraggable` plugins. To enable this behavior you will need to set the following under the `options` configuration:

- Allow the list to receive external drops by setting `externalDrop` to `true`
- Use the `onExternalDrop` callback to update the content of the third-party list. The function arguments return the `afterElement` - the list element before which the clone is dropped, `container` - the list container, `dragData` - the dragged event data, `position` - the index where the clone is dropped on the list.

For details, and option lists see the `externalDrop` section in the documentation

- **Looking for external drag into a calendar?** [Check out this example &#8594;](https://demo.mobiscroll.com/react/eventcalendar/external-drag-drop-sortable-dragula#)

## Related demos

- [Check out this example &#8594;](https://demo.mobiscroll.com/react/eventcalendar/external-drag-drop-sortable-dragula#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }`. Enable `externalDrop: true`, `externalDrag: true`, `dragToMove: true`, `dragToCreate: true`.
- Load the events as JSON from `https://node.mobiscroll.com/trial/drag-drop-events/`. Their dates are around the current day.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Lay the page out with the grid classes: a `div` with `mbsc-grid mbsc-no-padding`, in it a `div` with `mbsc-row`, and in this one two columns: `mbsc-col-sm-9 mds-drag-drop-sort-calendar` for the calendar on the left, and `mbsc-col-sm-3 mds-drag-drop-sort-container-wrapper` for the lists. Above each list stands its title, a `div` with `mbsc-txt-muted mds-third-party-title`, the list is a `div` with `mds-drag-drop-sort-container`, and each item a `div` with `mds-drag-drop-sort-task` and its color as the background, with the title and the length ("4 hours") below each other.
- The tasks, each with `title`, `color`, `start` and `end`, all on the current day. Mobiscroll list (`#cf4343`): Task 1 8:00–9:30, Task 2 8:00–10:00, Task 3 10:00–14:00, Task 4 12:00–18:00. SortableJS list (`#e49516`): Task 5 8:00–9:30, Task 6 12:00–15:00, Task 7 8:30–11:00, Task 8 16:00–17:00. Dragula list (`#1ca11a`): Task 9 8:00–9:30, Task 10 12:00–15:00, Task 11 8:30–11:00, Task 12 16:00–17:00. The times give the length of the event; the drop decides when it starts.
- Keep each list in its own state array, and give each item an `id` that no other item has. Items disappear from the list when they are dropped onto the calendar, and come back when the event is dragged back.
- **Mobiscroll list**: make an item draggable with the `Draggable` component inside it: `dragData` is the event object, and `element` the DOM element of the item. Keep the element in the state of the item's own component (`ref={setDraggable}`), so that it is there after the first render.
- Render the `Dropcontainer` component inside the element of the list, with this element as `element` and the items as its children. In `onItemDrop`, add `args.data`, the event that is dragged back from the calendar, to the list.
- **SortableJS and Dragula lists**: connect them in a `useEffect` that runs when the elements of the lists are there (keep them in state), and call `destroy()` of each in its cleanup function.
- **Both plugins** read the event from the `data-drag-data` attribute of the dragged item, the event object as a JSON string, so each item of these lists needs it.
- **SortableJS**: create `new Sortable(element, { animation: 150, forceFallback: true })`, then call `sortableJsDraggable.init(sortable, { cloneSelector: '.sortable-drag', externalDrop: true, onExternalDrop })`. It works only with `forceFallback: true` and the `cloneSelector`.
- **Dragula**: create `dragula([element])`, then call `dragulaDraggable.init(drake, { externalDrop: true, onExternalDrop })`. Also import its styles, `dragula/dist/dragula.css`.
- `externalDrop: true` allows events to be dropped back into the list. In `onExternalDrop`, insert `args.dragData` into the array of the same list at the index `args.position`.
- In `onEventCreated`, when `args.action === 'externalDrop'`, remove the item with the `id` of `args.event` from all three arrays, and show a message with `args.event.title + ' added'`. In `onEventDeleted`, which fires when an event is dragged out or deleted with the keyboard, show `args.event.title + ' unscheduled'`.
- Show the messages with the `Toast` component: keep `message` and `isOpen` in state, set both in the handlers, and set `isOpen` back to `false` in its `onClose`.
- **CSS**: `.mds-drag-drop-sort-calendar` has `border-right: 1px solid #ccc`, `.mds-drag-drop-sort-container-wrapper` has `overflow: auto`, `.mds-drag-drop-sort-container` has `margin: 10px`. The titles have `margin-top: 12px`, `padding: 0 20px`, `font-size: 16px` and `font-weight: 600`. The items have `margin: 10px`, `padding: 10px`, `color: #fff`, `border-radius: 8px`, the `font-family` `-apple-system, Segoe UI, Roboto, sans-serif`, and `touch-action: none`, which dragging on a touch screen needs.
- Give the columns, the row and the grid `height: 100%` (`.mds-full-height`), and every element around them up to the page a height, so that the calendar and the panel scroll separately.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day. They are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week, with the current date highlighted, in the iOS and Material themes by a blue circle.
- **All-day events** All-day events appear in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected week.
- **External lists** A scrollable panel on the right contains three lists of events: `Mobiscroll draggable` with four red items, `SortableJS list (externally sortable)` with four orange items, and `Dragula list (externally sortable)` with four green items. Each event shows its title, `Task 1` to `Task 12`, and its length in hours.
- **Scheduling from lists** Any item from the external lists can be dragged onto the scheduler to create and schedule that event on the target time.
- **Unscheduling back to lists** Scheduled events can be dragged out of the scheduler and dropped back into any of the event lists, removing them from the week view.
- **Sorting** The items of the SortableJS and Dragula lists can also be dragged to another place in their list. An event that comes back goes to the place where it is dropped, in the first list to its end.
- **List behavior** When an item is scheduled from an external list, it disappears from that list and appears on the scheduler.
- **Feedback on drop** After an event is scheduled from an external list, a toast appears at the bottom center of the page showing the event title and the `added` message.
- **Feedback on external list drop** After an event is unscheduled from the scheduler and dropped on an external list, a toast appears at the bottom center of the page showing the event title and the `unscheduled` message.
- **Timed events** Events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS theme adds a colored stripe on the left side of the card and shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current day.
- **Hover feedback** Hovering over the time grid shows the time at the pointer, in 15-minute increments.
- **Event interaction** Hovering over events highlights them.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** Clicking and dragging on the time grid creates a new event.
- **Event movement** Events can be dragged to another time.
- **Event deletion** The focused event can be deleted with the Delete or Backspace key. The `unscheduled` message appears then too.

## Best for

- **Unscheduled work queues** Managing tasks, appointments, or work items that start in an external backlog and need to be placed onto specific times.
- **Desktop planning workflows** Weekly scheduler experiences where users need a time-grid view together with a side panel of draggable items.
- **Schedule and unschedule flows** Use cases where users assign items to the scheduler, then move them back out to return them to an unscheduled state.
- **Third-party drag-and-drop integration** Projects that combine Mobiscroll Eventcalendar with existing `SortableJS` or `Dragula` list implementations.
