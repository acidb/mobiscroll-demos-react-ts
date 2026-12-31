To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/timeline-resource-details-side-panel-footer#).

## Demo description

The resources can be rendered vertically either as plain text or based on a custom grid template. This example utilizes the properties of the resource objects, which are conference rooms with capacities and pricing. Along with the resource template defined using `renderResource`, an additional sidebar is rendered on the opposite side of the row using `renderSidebar`, displaying the calculated revenue.

Both the resource and sidebar columns have customizable headers and footers, which are set using the renderResourceHeader,
renderResourceFooter,
renderSidebarHeader,
`renderSidebarFooter`
functions.

The occupancy percentages that can be seen for each day are set through the `renderDayFooter` in a similar way to the [day header templates](https://demo.mobiscroll.com/react/scheduler/custom-resource-header-template#).

The headers are equipped with sorting functionality, allowing data to be sorted on click.
Event listeners are attached to the resource, day, and sidebar headers, making them clickable.
Each header has a custom icon indicating the current sorting state (ascending, descending, or unordered).
Clicking a header cycles through these sorting states, with the corresponding icon reflecting the current state.
The [initial order](https://mobiscroll.com/docs/react/eventcalendar/timeline#resource-order)
in which the resources appear follows the order of the array passed to the component.

The resources column has a default width that may not be sufficient to fit its content. This can be adjusted by overriding it with a CSS rule:

```css
.mds-resource-details .mbsc-timeline-resource-col {
width: 335px;
}
```

## Implementation instructions

- Use `view: { timeline: { type: 'month' } }` — a full-month view where each row is a conference room resource.
- Define 10 resources, each with `id`, `name`, `seats`, `color`, and `price` (per day). Resources also carry computed `revenue` and `busyHours` fields, updated at runtime.
- Load multiday booking events as JSON from `https://node.mobiscroll.com/trial/multiday-events/`. When they arrive, call a `refreshData()` function that reads the events of the month in view from the calendar, computes per-resource revenue, and updates the total.
- Call `getJson(url, callback)` in `useEffect`. In the callback, set the state that is passed as `data`, and call `refreshData()` in a `setTimeout`, when the calendar has the events. It reads them with `getEvents()` of the calendar, through a `ref` on the `Eventcalendar`.
- Enable all interactions: `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`.
- **Resource column — 3 sub-columns:** Each row shows name, seat count, and price. Implement this with `renderResource`. Each row renders three `<div>` cells: name, `{seats} seats`, and `${price}`.
- **Resource column header:** Render three sortable header cells — "Room", "Capacity", "Price/day" — using `renderResourceHeader`. Each cell is clickable, with `onClick`; clicking cycles the sort state for that column (ascending → descending → default).
- **Resource column footer:** Render a static label "Occupancy" using `renderResourceFooter`.
- **Sidebar column (right side):** Shows calculated revenue per resource using `renderSidebar`.
- **Sidebar header:** Render a sortable "Revenue" header using `renderSidebarHeader`. Clicking it sorts resources by revenue with the same cycle.
- **Sidebar footer:** Show the total revenue across all resources using `renderSidebarFooter`. Recompute on every event change.
- **Day column header:** Render each day's header as a clickable sort control using `renderTimelineDay`, with `formatDate('D DDD', args.date)`. Clicking a day header sorts resources by `busyHours` on that day — total booked hours per resource for that specific date. A custom header replaces the built-in mark of the current day, so add a CSS class when `isActive` of `args` is `true`.
- **Day footer:** Show occupancy percentage per day using `renderDayFooter`, from `args.events`.
- **Revenue** = sum of `days × price` across all events booked on that resource in the visible month, where days = date difference between event start and end plus one, so both the first and the last day count. An event that reaches into another month counts with all its days.
- **Occupancy** = count of distinct resources that have at least one event on that day, divided by total resource count, expressed as a percentage without decimals.
- **Sorting logic:** Maintain the sorted column (`name`, `seats`, `price`, `revenue`, or `busyHours`), the direction (asc/desc/def), and the clicked day's timestamp (empty for the other sorts). Clicking the same column again cycles direction; clicking a different column resets to ascending. In the default state, restore original resource order (by `id`). Before sorting by `busyHours`, pre-compute it for each resource for the clicked day from the loaded events.
- After sorting, set the state that is passed as `resources` to the sorted copy of the array.
- **Data refresh:** Call `refreshData()` in `onPageLoading` (fires on initial load and month navigation) and after `onEventCreated`, `onEventDeleted`, and `onEventUpdated`. After refresh, re-apply the current sort so the order stays consistent. In `onPageLoading` do both in a `setTimeout`: at the first load the `ref` has no calendar yet, so a direct `getEvents()` fails and nothing is drawn.
- **Sort arrows:** Give each sortable header a class for its state, and draw the arrow with its `::after`: `content: '↑'` for ascending, `'↓'` for descending, and for the default state `'‹›'`, turned with `transform: translateY(-50%) rotate(90deg)`, with `top: 12px` and `right: 5px`. The header has `position: relative`, `cursor: pointer`, `padding: 0 5px`, `font-size: 14px` and `line-height: 25px`, the arrow `position: absolute`, `right: 8px` and `opacity: 0.5`.
- **Column widths:** The demo requires a wider resource column to accommodate the three sub-cells. Override Mobiscroll's default width by targeting the internal `.mbsc-timeline-resource-col` class with `width: 335px`, scoped to a class of your own on the calendar. The cells in it are `120px`, `107px` and `107px` wide, with `display: inline-block`, `vertical-align: top`, `height: 100%`, and `box-sizing: border-box`, or the third one falls out of the row. The sidebar, `.mbsc-timeline-sidebar-col`, is `98px`, the days, `.mbsc-timeline-day`, `144px` wide.
- **Paddings:** Set `padding: 0` in the same way for `.mbsc-timeline-resource-header`, `.mbsc-timeline-resource-title`, `.mbsc-timeline-resource-footer`, `.mbsc-timeline-sidebar-header`, `.mbsc-timeline-sidebar-resource-title`, and `.mbsc-timeline-sidebar-footer`, and `height: 100%` for `.mbsc-timeline-resource-title`, so that the lines between the sub-columns go through: the middle cell has `border-left` and `border-right` of `1px solid #ccc` (`#333` in a dark theme). The cells of the rows, of the sidebar and of the footers have `line-height: 50px` of their own, the cells of the rows also `padding: 0 5px`. The headers keep their `line-height: 25px`, or "Room" and "Capacity" are cut off.
- Put your class on the calendar with `cssClass`.

## What this demo shows

- A desktop month timeline where days are arranged horizontally and conference room resources are listed as rows.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between months and the Today button returns to the current date.
- **Month view** The day strip below the header shows the selected month, with the current date in blue.
- **Resources** Each of the 10 rooms is shown as a separate timeline row with custom resource details for room name, capacity, and price per day, such as "Horizon", "1200 seats" and "$1000". They stand in three columns with the headers "Room", "Capacity" and "Price/day".
- **Sidebar revenue** A right-side sidebar column displays the calculated revenue for each resource over the visible month.
- **Resource summary** The resource footer shows an "Occupancy" label, and the sidebar footer shows total revenue across all resources in dark red.
- **Day footer** Each day displays an occupancy percentage based on how many resources have bookings on that date.
- **Sorting** Resource, day, and sidebar headers are clickable and cycle through ascending, descending, and default sorting states. A click on a day sorts the rooms by the hours they are booked on that day.
- **Sorting indicators** Header icons show the current sorting state for each sortable column or day.
- **Event cards** Events are shown as colored cards with a left color stripe, a bold title, and the start and end time of the booking.
- **Date positioning** Events are positioned by assigned resource and exact date range.
- **Event interaction** Events highlight on hover and show drag and resize handles for moving bookings or changing their duration. The Delete or Backspace key removes the event that has the focus.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created by double-clicking the timeline or by clicking and dragging across a date range.
- **Live summaries** Revenue and occupancy are recalculated when events are added, updated, deleted, or when the visible month changes. After a change of an event the rooms are sorted again too.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through dates and resources.

## Best for

- **Venue booking** Showing room availability, capacity, pricing, and revenue in the same timeline view.
- **Hospitality timeline** Managing conference rooms, meeting spaces, or rentable areas with occupancy and revenue summaries.
- **Facility management** Comparing resource usage across a month while keeping operational details visible beside the timeline.
- **Coworking spaces** Tracking bookings for rooms or shared spaces with capacity, price, and utilization data.
- **Equipment rental** Scheduling rentable resources where availability, daily pricing, and revenue need to be reviewed together.
- **Operational reporting** Combining booking data with business metrics such as occupancy and revenue without leaving the timeline.
