To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/event-hooks#).

## Demo description

The timeline ships with different hooks for deep customization. Events are triggered through the lifecycle of the component where you can tie in custom functionality and code.

While users interact with the UI events like `onEventClick`, `onInit`, `onSelectedDateChange` ... will be triggered.

- **For a complete list of events go to the documentation** See available lifecycle events &#8594;

## Related demos

- See available lifecycle events &#8594;

## Implementation instructions

- Use `view: { timeline: { type: 'day', resourceReorder: true } }` — a single-day view with drag-to-reorder resources enabled.
- Define 6 resources in `resources`, with `id`, `name`, and `color`: Ryan (`#fdf500`), Kate (`#ff4600`), John (`#ff0101`), Mark (`#239a21`), Sharon (`#8f1ed6`) and Ashley (`#01adff`).
- Load the events as JSON from `https://node.mobiscroll.com/trial/timeline-events/` with `getJson(url, callback)` in a `useEffect`, and put them into the state that `data` gets.
- Add an `invalid` entry that blocks the lunch break: `{ start: '12:00', end: '13:00', title: 'Lunch break', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`.
- Enable all interactions: `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`, `externalDrop: true`, `externalResourceDrop: true`.
- **External draggables** — Above the calendar stand two cards, "External drag 1" (`#ffdab8`) and "External drag 2" (`#ddfcf7`), each with the text "Drag me to calendar" below its title. The drag data of a card is an object with the `title` and the `color` of the event that a drop creates.
- A third card (`#d19494`), also with the text "Drag me to calendar" below its title, has the drag data `{ name: 'External resource', color: '#d19494' }`: dropped onto the resources, it creates a new resource row.
- The title of the third card is "External resource".
- Make a card draggable with the `Draggable` component: `dragData`, and `element`, the DOM element of the card. Keep the element in the state (`ref={setDraggable1}`), so that the component gets it after the first render. For the resource card add `type="resource"`.
- Style each card: `display: inline-block`, `width: 210px`, `padding: 10px 20px`, `margin: 15px`, `border-radius: 8px` and its color as the background. The title has `font-size: 16px` and `font-weight: 600`, the text `line-height: 25px` and `opacity: 0.7`.
- **Lifecycle hooks** — Register a handler for each of the hooks below. In the demo they are empty, with a comment that says what belongs there. Grouped by purpose:
- **Cell**: `onCellClick`, `onCellDoubleClick`, `onCellRightClick`, `onCellHoverIn`, `onCellHoverOut`
- **Event interaction**: `onEventClick`, `onEventDoubleClick`, `onEventRightClick`, `onEventHoverIn`, `onEventHoverOut`
- **Event create/update/delete**: `onEventCreate`, `onEventCreated`, `onEventCreateFailed`, `onEventDelete`, `onEventDeleted`, `onEventUpdate`, `onEventUpdated`, `onEventUpdateFailed`
- **Event drag**: `onEventDragStart`, `onEventDragEnd`, `onEventDragEnter`, `onEventDragLeave`
- **Resource**: `onResourceClick`, `onResourceDoubleClick`, `onResourceRightClick`, `onResourceHoverIn`, `onResourceHoverOut`, `onResourceCreate`, `onResourceCreated`, `onResourceDelete`, `onResourceDeleted`, `onResourceDragStart`, `onResourceDragEnd`, `onResourceDragEnter`, `onResourceDragLeave`, `onResourceOrderUpdate`
- **Page and lifecycle**: `onInit`, `onDestroy`, `onPageChange`, `onPageLoaded`, `onPageLoading`, `onSelectedDateChange`
- **Not in this demo**: `onSelectedEventsChange` (multiple event selection), `onVirtualLoading` (loading on demand while scrolling), `onResourceExpand` (a parent resource is opened), `onResourceCollapse` (a parent resource is closed)

## What this demo shows

- A desktop daily timeline where hours are arranged horizontally and a list of resources is arranged vertically on the left.
- **External drag & drop** Three cards are shown above the timeline. Two create an event when they are dropped onto the day view, the third creates a new resource when it is dropped onto the resources.
- **Hooks in the code** The code registers handlers for the hooks of cells, events, dragging, resources and pages. The handlers are empty, so nothing is logged or shown when they run.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between days and the Today button returns to the current date.
- **Day view** The strip below the header shows the selected day, with the current date highlighted. The timeline displays 24 hourly columns, from 12 AM to 11 PM.
- **Resources** Six resources, from `Ryan` to `Ashley`, are listed on the left. Each has a drag handle in front of its name and can be moved to another place in the list.
- **Lunch break** The hour from 12 PM to 1 PM is blocked on weekdays and has the text "Lunch break".
- **Resource names** The name of each resource is shown in bold, which is the default look.
- **Current time** A vertical blue line with a time label marks the current time.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event cards** Events are shown as colored cards with a left color stripe, a bold title and the time range below it.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Events highlight on hover and show drag and resize handles for repositioning or changing duration.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created by clicking and dragging across a time range.
- **Event deletion** The focused event can be deleted with the Delete or Backspace key.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Lifecycle event discovery** Finding the lifecycle hooks of the timeline for cells, events, dragging, resources and pages, and seeing how a handler is registered for each of them.
