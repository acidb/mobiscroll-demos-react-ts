To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/dynamic-add-remove-resources-filter#).

## Demo description

Resources can be dynamically turned on and off. This will show or hide the resource and can be done at runtime the same way as for any other calendar option.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startDay: 1, endDay: 5, startTime: '08:00', endTime: '17:00' } }` — Mon–Fri, 8am–5pm, no all-day row. Enable `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`.
- Define 3 `resources`: 1 Ryan (`#f7c4b4`), 2 Kate (`#c6f1c9`), 3 John (`#e8d0ef`), each with `id`, `name`, and `color`. All three are visible by default. Keep this full list, the filter always starts from it.
- Load the events once, from `https://node.mobiscroll.com/trial/resource-events-shared/` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The events have `title`, `start`, `end`, `color`, and `resource`, which is a single id or an array of ids for a shared event.
- Build the page with the grid classes: an element with `mbsc-grid mbsc-no-padding`, in it a `mbsc-row` with two columns, the calendar in `mbsc-col-sm-9` and the panel in `mbsc-col-sm-3`. They stand side by side from 576px. The panel begins with a title, `Show available tasks`, with the class `mbsc-form-group-title`.
- Render it in a `Page`, which gives the title and the checkboxes their styles.
- Keep a `participants` map (`{ 1: true, 2: true, 3: true }`) in state, tracking each resource's visibility, and the visible resources in another state, which goes to the `resources` option. Render one `Checkbox` per resource with `label`, the id as `value`, and `checked` from the map.
- In `onChange` of a checkbox, make a new map with `ev.target.checked` for the id in `ev.target.value`. Set it as state, and set the visible resources to the ones of the full list that are `true` in it.
- **CSS**: the column of the calendar gets `border-right: 1px solid #ccc`, a line between the calendar and the panel.
- **Height**: the calendar fills the height that it gets and scrolls inside it. The `mbsc-grid`, the `mbsc-row` and the column of the calendar get `height: 100%`, and so does every element around them up to the page (`html` and `body`). Without it, the calendar is as high as its whole time grid.

## What this demo shows

- A desktop weekly scheduler from Monday to Friday, with a fixed resource and week strip, and a vertically scrollable time grid running from 8 AM to 5 PM. It opens at the current day.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Resource list** A right-side panel titled `Show available tasks` lists `Ryan`, `Kate`, and `John`, each with a selected checkbox by default.
- **Resource filtering** Clearing one or more resource checkboxes hides those resources and their events from the scheduler. An event that is shared with a visible resource stays there. With all three cleared, an empty week without resource columns remains.
- **Resource grouping** The selected week is repeated under each resource, so every resource has its own week view in the scheduler grid.
- **Time grid** The scheduler shows a 9-hour range from 8 AM to 5 PM and can be scrolled vertically. It also scrolls horizontally when the resources are wider than the page.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Multi-resource events** Events assigned to more than one resource appear in each involved resource column for the same day.
- **Synchronized multi-resource updates** Dragging or resizing a multi-resource event updates the corresponding event instance for the other assigned resources.
- **Repeated event examples** The demo includes multi-resource events such as General orientation for Ryan, Kate, and John, Product team mtg. for Kate and John, and Innovation mtg. for Ryan and Kate.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event interaction** Hovering over an event highlights it and shows resize handles for changing its duration. It can be dragged to another time, day, or resource.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** Double-clicking the time grid or clicking and dragging on it creates a new event.

## Best for

- **Resource filtering** Showing only selected people, teams, rooms, equipment, or other resources in a scheduler.
- **Task and workload planning** Reviewing each visible resource's assigned events without changing the underlying event data.
- **Multi-resource scheduling** Managing events that belong to more than one resource and need to stay synchronized when moved or resized.
- **Runtime configuration** Updating the visible resources at runtime the same way other calendar options can be updated.
