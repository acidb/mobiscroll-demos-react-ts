To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/event-hooks#).

## Demo description

The scheduler ships with different hooks for deep customization. Events are triggered through the lifecycle of the component where you can tie in custom functionality and code.

While users interact with the UI events like `onEventClick`, `onInit`, `onSelectedDateChange` ... will be triggered.

- **For a complete list of events go to the documentation** See available lifecycle events &#8594;

## Related demos

- See available lifecycle events &#8594;

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }`.
- Define 3 resources in `resources`, with `id`, `name`, and `color`: Ryan (`#f7c4b4`), Kate (`#c6f1c9`) and John (`#e8d0ef`).
- Load the events as JSON from `https://node.mobiscroll.com/trial/resource-events/` with `getJson(url, callback)` in a `useEffect`, and put them into the state that `data` gets.
- Add an `invalid` entry that blocks the lunch break: `{ start: '12:00', end: '13:00', title: 'Lunch break', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`.
- Enable `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`, and `externalDrop: true`.
- **External draggables** — Above the calendar stand two cards, "External drag 1" (`#ffdab8`) and "External drag 2" (`#ddfcf7`), each with the text "Drag me to calendar" below its title. The drag data of a card is an object with the `title`, the `start`, the `end` and the `color` of the event that a drop creates. `start: '08:00'` and `end: '09:00'` make it one hour long; the place of the drop gives the day and the time. Without them, a card that stands above the calendar, as here, makes an event of 24 hours: from Monday to Thursday it always meets a lunch break, and the drop is refused.
- Make a card draggable with the `Draggable` component: `dragData`, and `element`, the DOM element of the card. Keep the element in the state (`ref={setDraggable1}`), so that the component gets it after the first render.
- Style each card: `display: inline-block`, `width: 210px`, `padding: 10px 20px`, `margin: 15px`, `border-radius: 8px` and its color as the background. The title has `font-size: 16px` and `font-weight: 600`, the text `line-height: 25px` and `opacity: 0.7`.
- **Lifecycle hooks** — Register a handler for each of the hooks below. In the demo they are empty, with a comment that says what belongs there. Grouped by purpose:
- **Cell**: `onCellClick`, `onCellDoubleClick`, `onCellRightClick`, `onCellHoverIn`, `onCellHoverOut`
- **Event interaction**: `onEventClick`, `onEventDoubleClick`, `onEventRightClick`, `onEventHoverIn`, `onEventHoverOut`
- **Event create/update/delete**: `onEventCreate`, `onEventCreated`, `onEventCreateFailed`, `onEventDelete`, `onEventDeleted`, `onEventUpdate`, `onEventUpdated`, `onEventUpdateFailed`
- **Event drag**: `onEventDragStart`, `onEventDragEnd`, `onEventDragEnter`, `onEventDragLeave`
- **Resource**: `onResourceClick`, `onResourceDoubleClick`, `onResourceRightClick`, `onResourceHoverIn`, `onResourceHoverOut`
- **Page and lifecycle**: `onInit`, `onDestroy`, `onPageChange`, `onPageLoaded`, `onPageLoading`, `onSelectedDateChange`
- **Not in this demo**: `onSelectedEventsChange` (multiple event selection), `onVirtualLoading` (loading on demand while scrolling)

## What this demo shows

- A desktop daily scheduler with date navigation, multiple resources, and a vertically scrollable time grid for the selected day.
- **External drag & drop** Two cards are shown above the scheduler. A card that is dropped onto the time grid creates an event of one hour for the resource of that column, but not over the lunch break. On the all-day row it creates an all-day event.
- **Hooks in the code** The code registers handlers for the hooks of cells, events, dragging, resources and pages. The handlers are empty, so nothing is logged or shown when they run.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between days and jump back to the current day.
- **Day header** The short weekday name and the selected date are shown below the main navigation.
- **All-day row** The row for all-day events stays fixed above the time grid.
- **Lunch break** The hour from 12 PM to 1 PM is blocked on weekdays and has the text "Lunch break".
- **Resource strip** Three resources are displayed across the scheduler: `Ryan`, `Kate`, and `John`.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected day.
- **Timed events** Timed events are displayed in the scheduler grid as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Current time** A horizontal blue line marks the current time across the scheduler.
- **Hover feedback** Hovering over the time grid shows a time indicator that follows the pointer in 15-minute increments.
- **Event interaction** Hovering over events highlights them and shows drag and resize handles when the event allows those interactions.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** Clicking and dragging on the time grid creates a new event.
- **Event deletion** The focused event can be deleted with the Delete or Backspace key.

## Best for

- **Lifecycle event discovery** Finding the lifecycle hooks of the scheduler for cells, events, dragging, resources and pages, and seeing how a handler is registered for each of them.
