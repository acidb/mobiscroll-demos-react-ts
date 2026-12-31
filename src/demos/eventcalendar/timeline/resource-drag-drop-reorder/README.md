To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/resource-drag-drop-reorder#).

## Demo description

Resources can be reordered directly through the UI by enabling `resourceReorder: true` under the `timeline` settings of the `view` option.
When enabled, a drag handle icon will appear next to each resource, allowing users to drag and reorder resources.

When a resource is dropped into a new position, the `onResourceOrderUpdate` lifecycle event is triggered. To prevent the resource order from being updated, return `false` in the handler function of this event.

Use the `immutableData` option to ensure the original data remains unchanged when validating resource positions after a drop.

## Implementation instructions

- Use `view: { timeline: { type: 'month', resourceReorder: false } }` as the default view. `resourceReorder` is toggled dynamically — `false` in normal mode, `true` in reorder mode.
- Set `immutableData: true` on the calendar. This ensures that the original resources are not mutated in place when a resource is dropped, which is required if you need to validate or cancel the reorder before committing it.
- Define 22 resources, "Resource 1" to "Resource 22", and 4 groups with `children`, each entry with an `id` (1 to 26) and a `name`, in this order: Resource 1, 2, 3, 4, Group 1 (5, 6, 7), Resource 8, 9, Group 2 (10, 11, 12), Resource 13, 14, Group 3 (15, 16, 17), Resource 18, Group 4 (19, 20, 21), Resource 22.
- Two resources have `reorder: false` on the resource object, with the names "Resource 2 (Reorder disabled)" and "Resource 4 (Reorder disabled)" — they get no drag handle and cannot be moved by the user. Groups and children without this property are all reorderable.
- Add 43 events, "Event 1" to "Event 43", spread over the current month, each with `id`, `title`, `start`, `end`, the `id` of its `resource`, and a `color` name such as `'orange'`, `'cyan'` or `'pink'`. They last one to nine days.
- **Reorder mode**: keep a boolean flag (`isReorder`), the view, the resources, and a pending copy of the resources (`tempResources`) in state.
- In `onResourceOrderUpdate`, which fires each time a resource is dropped into a new position, put `args.resources`, the full resource array in the new order, into `tempResources`. To reject a drop, return `false` from the handler.
- **Reorder resources**: set the flag to `true`, and set a view with `resourceReorder: true`. **Save**: set the flag to `false`, set a view with `resourceReorder: false`, and set the resources to a copy of `tempResources`. The code of the demo shows no message after Save; for one, such as "Resource order saved", use the same way as for Cancel.
- **Cancel**: set the flag to `false`, set a view with `resourceReorder: false`, and set the resources to a new copy of the current ones (`[...myResources]`), so that the calendar draws the old order again. Reset `tempResources` to them too, otherwise a later Save brings the canceled order back. Show the message "Resource order canceled" with the `Toast` component (`isOpen` and `message` from state, set back in `onClose`).
- **Custom header**: `renderHeader` returns `CalendarNav`, then a `div` with the buttons, then `CalendarPrev`, `CalendarToday` and `CalendarNext`. Outside of reorder mode the `div` holds a `Button` with `variant="flat"` and the text "Reorder resources", in reorder mode two `Button` components, "Save" and "Cancel".
- Behind the buttons, still in the `div`, stands an empty `div` as a line (`mds-reorder-header-filter-separator`). The `div` itself has the classes `mds-reorder-header-filter mbsc-flex mbsc-flex-1-1`.
- Give the calendar the class for the CSS: `cssClass: 'mds-resource-drag-drop-reorder'`. In the same way give the "Reorder resources" button the class `mds-reorder-switch` and the "Cancel" button `mds-reorder-cancel`.
- **CSS**: `.mds-resource-drag-drop-reorder .mbsc-timeline-resource-col` has `width: 240px`, `.mds-reorder-header-filter` has `justify-content: end` and `align-items: center`, and `.mds-reorder-header-filter-separator` has `height: 25px`, `margin: 0 8px 0 12px` and `border: 1px solid var(--mbsc-eventcalendar-border-color)`. For the space behind the buttons `.mds-reorder-cancel.mbsc-button` has `margin-right: 12px` and `.mbsc-material .mds-reorder-switch` has `margin-right: 10px`.
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The rows then stretch to fill it, or scroll inside the timeline when there are more than fit. Without a height, the calendar is as tall as its rows.

## What this demo shows

- A desktop timeline in month view, with days arranged horizontally and a hierarchical resource tree arranged vertically on the left.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between months, and the Today button returns to the current date.
- **Reorder action** The custom header includes a `Reorder resources` button before the navigation arrows. Clicking it enables resource reordering and replaces the button with `Save` and `Cancel` actions.
- **Month view** The timeline header shows the days in the selected month, with the current date highlighted.
- **Resources** The left side shows 22 resources, some of them in four expandable and collapsible groups, `Group 1` to `Group 4`, with three resources each. All groups are open at the start.
- **Non-reorderable resources** `Resource 2 (Reorder disabled)` and `Resource 4 (Reorder disabled)` have no drag handle in reorder mode and cannot be dragged. Others can be dropped above or below them.
- **Resource reordering** In reorder mode a drag handle appears in front of the name of each other resource and group. They can be moved with drag and drop, and the events stay with their resources.
- **Drag feedback** A drop indicator shows where the dragged resource will be placed.
- **Save and cancel flow** Save keeps the pending resource order. Cancel exits reorder mode, restores the previously saved order, and shows the message `Resource order canceled`. The message stands at the bottom center of the page.
- **Event cards** Events are shown as colored cards with the title, and the start and end time below it. The iOS theme adds a colored stripe on the left side of the card and shows the title in bold.
- **Date positioning** Events are positioned by their assigned resource and date range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through dates and resources.

## Best for

- **Operational resource planning** Applications where users need to customize resource order based on priorities, preferences, or frequently accessed resources.
- **Grouped resource schedules** Timelines that organize people, rooms, equipment, or other resources under expandable parent groups.
- **Controlled manual organization** Workflows where users can review a new resource order before saving or canceling the change.
- **Mixed reorder rules** Schedules that need some resources to remain fixed while others can be manually rearranged.
- **Dense timeline views** Desktop timeline interfaces that need horizontal date navigation and vertical resource navigation in the same view.
