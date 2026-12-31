To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/show-summaries-aggregates-for-resource-groups#).

## Demo description

When scheduling across multiple groups of resources it sometimes is helpful to provide summaries and aggregate calculations on a group level. These dynamically calculated values can be presented as custom templated events in resource parent rows. Whenever new bookings are made, updated or deleted, use the `onEventCreated`, `onEventUpdated` and `onEventDeleted` lifecycle events to update the aggregates for their parent resource.

As we are working with variable event heights, make sure to set `eventHeight: 'variable'`
which can be configured under the `view`. This is necessary if the actual booked events have a different height than the summary events (for parent resources).

- **Variable event height is an experimental feature.** [Learn more about it in the documentation &#8594;](https://mobiscroll.com/docs/react/eventcalendar/timeline#variable-event-height)

## Implementation instructions

- Use `view: { timeline: { type: 'week', eventDisplay: 'fill', eventHeight: 'variable' } }`. `eventHeight: 'variable'` is required because summary events on parent rows and regular events on child rows have different heights.
- Restrict the calendar to a 2-week window around today: `min` is the day 7 days before today, `max` the day 6 days after it.
- Define 3 parent resource groups (by city), each with 3 child vehicle resources in `children`. Use city-prefixed IDs to establish parent–child relationships (e.g. `orlando`, `orlando_1`, `orlando_2`, `orlando_3`). Parent resources carry `name`, `address`, `color: 'transparent'`, and `eventCreation: false`, `eventDragBetweenResources: false`, `eventDragInTime: false`, `eventResize: false` — they display summary data only and cannot be booked directly. Child resources carry `car`, `plate`, and `type` as custom properties.
- Add 66 regular events (all `allDay: true`), each assigned to a child resource, with a `title`, the `name` of the driver, and the pick-up and drop-off times as `start` and `end`. Every event carries two custom numeric properties: `distance` (miles) and `consumption` (gallons). Place them on the days of these two weeks.
- Enable `clickToCreate: true`, `dragToMove: true`. Set `dragToCreate: false`, `dragToResize: false`, `eventOverlap: false`. Provide `extendDefaultEvent` to supply defaults for newly created events (`title: 'New event'`, `name: 'John Doe'`, `distance: 42`, `consumption: 6`, `allDay: true`, and `start` and `end` at 9:00 and 18:00 of the day of `args.start`).
- **Summary (aggregate) events** — generated programmatically, not from user input, as the next steps say.
- For each visible day and each parent resource, create one summary event object with a unique `id` (the parent's `id` plus the timestamp of the day), `isSummary: true`, `editable: false`, `allDay: true`, the day as `start` and `end`, the parent's `id` as `resource`, `distance: 0`, and `consumption: 0`. `editable: false` keeps users from moving or deleting a total.
- Iterate over all non-summary events of the week, from `getEvents()` of the calendar instance; for each, derive the parent resource ID by splitting the child resource ID on `_` (e.g. `'orlando_1'.split('_')[0]` → `'orlando'`). Add the event's `distance` and `consumption` to the matching (parent, day) summary object.
- Estimated cost is computed in the render layer: `Math.round(consumption * 3.706)`.
- Merge the original events and the generated summaries into a single array and pass it as `data` to the calendar.
- **Refresh cycle**: Keep the original events in state, and the merged array in a second state, which is bound to `data`. Start the second one with the original events too: the first recalculation reads the events from the calendar, and without them all totals of the first week are 0. On `onPageLoading`, capture `args.firstDay` / `args.lastDay`, then call the aggregate recalculation in a `setTimeout`. On `onEventCreated` and `onEventDeleted`, make the new list of the original events, set it as the state, and pass the same list to the recalculation: the state itself still has the old list until the next render. `onEventUpdated` calls the recalculation too. The calendar instance is the second argument of each handler.
- **Custom resource column** (`renderResource`): check `res.isParent` — if true, render `name` + `address`; otherwise render `car`, licence plate ("Plate 51-5375"), and vehicle type.
- **Custom event content** (`renderTimelineEventContent`): check `event.currentResource.isParent` — if true (summary row), render "Total dist.", "Total cons.", "Est. cost" aggregates; otherwise render the booking title, driver name, estimated distance/consumption, and formatted pick-up / drop-off times using `formatDate('hh:mm A', ...)`. The custom properties are in `event.original`.
- **CSS for the calendar**, with a class of your own on it in front: `.mbsc-timeline-column-xl { width: 14.5em }` for the days, so that the cards have room, `.mbsc-timeline-row-gutter { height: 6px }`, `.mbsc-timeline-resource-title { font-size: 14px; font-weight: 600 }`, and `.mbsc-schedule-event-inner { height: auto; width: 100% }`.
- Put this class on the calendar with `cssClass`.
- **CSS for the cards**: `padding: 4px`, the title `14px` with `line-height: 20px` and `white-space: normal`, the driver `12px`, the other lines `11px` with the values in `font-weight: 600`. In the summaries the three parts stand side by side with `justify-content: space-between` and `padding: 8px`, the labels in `11px` and the values in `15px` with `line-height: 24px`.
- The summaries have a transparent background, so set the color of their text: `#000`, and `#fff` in a dark theme.

## What this demo shows

- A desktop timeline that combines a weekly date range with hierarchical resources and group-level summary events.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between weeks, and the Today button returns to the current date. Only the days from a week ago to six days from now are open, so the arrows stop at those weeks.
- **Week view** The date strip shows the selected week from Sunday to Saturday, with the current date highlighted.
- **Resource hierarchy** The resource column shows three expandable parent groups, each a location with its name and address, such as "CNL Tower II" in Orlando, with three nested vehicle resources each.
- **Resource details** Child resource rows display vehicle metadata such as model, license plate, and vehicle type.
- **Group summaries** Parent resource rows show daily aggregate metrics for all scheduled trips in that group.
- **Summary metrics** Each group summary displays total estimated distance, total fuel consumption, and estimated operating cost, such as "Total dist. 200 mi", "Total cons. 59 gal", "Est. cost $219". A day without trips shows zeros.
- **Event cards** Trip events show booking details such as destination or appointment, assigned driver, estimated distance, estimated fuel consumption, and pick-up and drop-off times.
- **Dynamic aggregates** Summary values are recalculated from the scheduled trips in each resource group when events are created, updated, or deleted.
- **Date positioning** Events are positioned by their assigned resource and date. Each fills the width of its day, whatever its hours are.
- **Event interaction** Events highlight on hover. Trips can be dragged to another day or vehicle, but not onto another trip, and deleted with the Delete or Backspace key. The summaries can't be moved or deleted.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created with double click on the cells of the vehicles. They start as "New event" for "John Doe", from 9 AM to 6 PM, with 42 mi and 6 gal.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Fleet management** Scheduling vehicles while tracking daily distance, fuel consumption, and estimated operating cost by fleet or location.
- **Transportation planning** Comparing trip assignments across vehicles and resource groups in a timeline layout.
- **Vehicle reservations** Managing bookings for individual vehicles while keeping parent rows available for group-level utilization summaries.
- **Logistics operations** Reviewing scheduled trips alongside aggregate travel metrics for each resource group.
- **Field service scheduling** Assigning vehicles or crews to appointments where travel estimates and operating costs need to stay visible with the schedule.
