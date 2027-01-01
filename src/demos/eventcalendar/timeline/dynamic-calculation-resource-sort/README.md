To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/dynamic-calculation-resource-sort#).

## Demo description

For advanced resource sorting and ordering calculations, sorting just by resource properties might not be enough.
In those situations you can provide a modal or popup that is invoked either from outside of the calendar
or from within the calendar header itself and you can get as sophisticated as you have to.

In this example trucks are listed as resources along with the scheduled tours as events. The sort popup that can be invoked from the header through templating allows you to perform calculations based on truck parameters and tour events. Once the calculation options are selected, the resulting metrics are displayed in the resources column, dynamically updating to reflect the results using the `renderResource` templating option.

Since the tours affect the resource order, when an event is created, deleted, resized or reassigned, a
[snackbar](https://demo.mobiscroll.com/react/forms/notifications#)
is shown with a 3 second timer and a "Sort now" button for an instant order update.

## Implementation instructions

- Use `view: { timeline: { type: 'week', resolutionHorizontal: 'day' } }` — a week view with a column per day.
- Define 14 truck resources, each with `id`, `name`, `capacity` (tons), `location`, and `model`. Resources also carry computed fields (`standby`, `deadhead`, `payload`) that are recalculated after every event change.
- Add 19 tour events around today, each with `start`, `end`, `title`, and `resource`, the `id` of its truck. Each event carries a `payload` property (tons carried; `0` = empty/deadhead run) and a `color`.
- Enable all interactions: `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`, `eventOverlap: false`. Creating also turns on deleting with the Delete and Backspace keys.
- When a new event is created, assign it a random payload (5–17 tons) in `onEventCreated`, and add `args.event` to a copy of the array in the state that is passed as `data`. In `onEventDeleted`, take the deleted event out of that array.
- **Three metrics**, all calculated per resource against the currently visible week (the week's start and end captured from `onPageLoading`'s `args.firstDay` / `args.lastDay`). Get the events of the week with `getEvents()` of the calendar, through a `ref` on the `Eventcalendar`:
- **Standby time** (hours): `168` minus the total hours the truck is on tour within the week. Clamp event start/end to week boundaries before computing overlap.
- **Deadhead time** (hours): hours within the week where the truck is on a tour with `payload` 0 (empty runs).
- **Payload efficiency** (%): `Math.round((sum of tour payloads / number of tours / truck capacity) * 100)`. Returns 0 if no tours.
- **Sorting**: Sort the resource array by the active metric (`'standby'`, `'payload'`, or `'deadhead'`) in the active direction (`'asc'` or `'desc'`). Ties are broken by `name`. Default: standby time ascending.
- Set the state that is passed as `resources` to a sorted copy of the array.
- Do the first calculation and sorting in `onPageLoading` too: capture `args.firstDay` and `args.lastDay`, then recalculate the metrics and sort in a `setTimeout`, when the calendar has the events of the new week.
- **Sort popup** (`Popup`, `display: 'anchored'`, with the element of the "Sort Trucks" button as `anchor`): Contains a `RadioGroup` with three metric options and a `SegmentedGroup` for ascending/descending. Set the `anchor` in state in the click on the button, from `nativeElement` of a `ref` on the `Button`, together with `isOpen`. Changes are staged in temporary state until "Apply" is clicked — Apply commits the selection, closes the popup, sorts, and shows a `Toast` "Resources sorted". Cancel discards changes: copy the active values into the temporary state each time the popup opens.
- When the popup and the toast close, in their `onClose`, set their `isOpen` back to `false`: without it Cancel doesn't close the popup, and the toast appears only once.
- The other options of the popup: `width: 400`, `contentPadding: false`, `showOverlay: false`, `focusOnOpen: false`, `focusOnClose: false`, and `buttons: ['cancel', { text: 'Apply', keyCode: 'enter', handler, cssClass: 'mbsc-popup-button-primary' }]`. Its two parts are `mbsc-form-group` elements with the titles "Metric to calculate and sort by" and "Sort direction" (`mbsc-form-group-title`).
- **Which changes are sorted**: after any event created/deleted/updated that affects the metric, calculate the metrics again and show a snackbar. An updated event doesn't affect it when it was only moved: its start and its end both changed, both the old and the new dates are inside the week, and the resource is the same.
- **Snackbar on event changes** (in `onEventCreated`, `onEventDeleted` and `onEventUpdated`): open a `Snackbar` with `duration: 3000` for the 3-second auto-dismiss, `button: { text: 'Sort now' }`, `display: 'center'`, and `animation: 'pop'`. When the snackbar closes (`onClose`, either by timer or the button), sort the resources, navigate the calendar to the affected event with `navigateToEvent({ start, resource })` of the calendar, through its `ref`, and briefly apply `cssClass: 'mbsc-timeline-parent-hover'` to the resource for a highlight of its row (clear it after 1 second, and set the state of the resources to a new copy). When the event began before the week, pass the start of the week as its `start`.
- To restart the timer of the snackbar from zero at each new change, close it, give it a new `key`, and open it again, each in its own render: the snackbar opens only when `isOpen` changes to `true`. The demo does it with `flushSync` inside `queueMicrotask`.
- The snackbar has no `message`. Its countdown "Sorting in 3 ...", "Sorting in 2 ..", "Sorting in 1 ." is CSS: give the snackbar a `cssClass`, and animate the `content` of `.mbsc-snackbar-message::after` in it over 3 seconds. A `::before` of `.mbsc-snackbar-cont` with a half transparent background fills the snackbar from left to right in the same 3 seconds. `.mbsc-snackbar-cont` needs `position: relative` and `overflow: hidden` for it, and the `::after` with the text `position: relative` and `z-index: 1`, or the fill lies over the text.
- **Custom resource column header** (`renderResourceHeader`): Static "Trucks" label.
- **Custom resource row** (`renderResource`): Shows truck name (bold), "Model: ", "Capacity: " in tons, then the currently active metric label + value + unit (`h` for time-based metrics, `%` for payload), and below that a colored progress bar.
- **Custom event content** (`renderTimelineEventContent`): Shows the tour title and a payload line — "Payload: X T" if the payload is above 0, "Payload: empty" otherwise. The payload is in `event.original`.
- **Custom header** (`renderHeader`): `CalendarPrev`, `CalendarNext`, `CalendarNav`, then a "Sort Trucks" `Button` (`startIcon="bars"`, `variant="flat"`) aligned to the right.
- **Progress bar**: green (`#4caf50`) if ≤ 33%, yellow (`#ffeb3b`) if ≤ 66%, red (`#f44336`) if > 66%. For payload efficiency the bar value equals the metric percentage directly; for standby/deadhead, compute `(metricValue / 168) * 100`. The track is `150px` by `10px`, in `#f0f0f0`, with `overflow: hidden`.
- Apply a brief CSS animation class on the bar immediately after a sort, so that it fills from left to right in one second, and take the class off 100 ms later for the rows that are drawn after that.
- **CSS**, all with a class of your own on the calendar in front: `.mbsc-timeline-resource-col { width: 170px }`, `.mbsc-timeline-row { height: 110px }`, `padding: 0` for `.mbsc-timeline-resource-header` and `.mbsc-timeline-resource-title` (the row and the header have a padding of their own, `5px`), and `.mbsc-timeline-events { top: 20px }`, so that the tours stand in the middle of the high rows. The lines of the resource row have `line-height: 20px`, those below the name `font-size: 12px` and `font-weight: 400`. The payload line has `font-size: 11px`.

## What this demo shows

- A desktop timeline that displays one week at a time, with days arranged horizontally and trucks listed as resources on the left.
- **Header navigation** The previous and next arrows on the left move between weeks, and the month and year label next to them opens date navigation. There is no Today button.
- **Week view** The timeline shows the selected week from Sunday to Saturday, with the current date highlighted.
- **Resources** 14 trucks are displayed as separate resource rows under a "Trucks" header, each with model, capacity, and the currently active calculated metric.
- **Sorting panel** On the right of the header the Sort Trucks button opens a custom sort popup that lets users choose which metric controls the resource order.
- **Sort metrics** Resources can be sorted by Standby Time, Payload Efficiency, or Deadhead Time. At the start they are sorted by Standby Time, ascending, so the busiest trucks stand at the top.
- **Sort direction** Users can choose ascending or descending order before applying the new sort.
- **Staged sorting** Sort options are staged until Apply is clicked, while Cancel leaves the current resource order unchanged. After Apply a toast says "Resources sorted".
- **Automatic reordering** Resources are reordered from calculated business metrics rather than a fixed resource order. They are calculated again for each week.
- **Metric display** The calculated metric is shown directly in each resource row, such as "Standby Time: 48h", with a progress bar that reflects the active value: green up to a third, yellow up to two thirds, red above.
- **Event cards** Tour events show the tour title and payload value, such as "Payload: 11 T", or "Payload: empty" when the payload is zero, and below it the start and end time.
- **Date positioning** Events are positioned by their assigned truck and exact date range.
- **Event interaction** Events highlight on hover and show a resize handle at their ends. They can be dragged to another day or truck, resized, and deleted with the Delete or Backspace key. They can't overlap on the same truck.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created by double-clicking the timeline or by clicking and dragging across a time range. They get a random payload.
- **Event changes** When a tour is created, deleted, resized, or reassigned to another truck, a snackbar appears in the center of the screen with a 3-second countdown, "Sorting in 3 ...", and a "Sort now" action. A tour that is only moved to other days of the same week on the same truck doesn't change the metrics, so no snackbar appears.
- **Delayed sorting** The snackbar lets users apply the new order immediately or wait for the timed update. After it the timeline goes to the changed tour, and its row is highlighted for a second.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through days and truck rows.

## Best for

- **Fleet dispatching** Scheduling tours across trucks while keeping the resource order aligned with current operating metrics.
- **Logistics planning** Comparing vehicles by standby time, deadhead time, or payload efficiency in a weekly timeline.
- **Transportation operations** Identifying underused, overused, or inefficient trucks without manually scanning every assignment.
- **Asset management** Organizing resources automatically based on calculated performance data.
- **Operational dashboards** Combining scheduled work with resource-level metrics in the same timeline view.
- **Custom resource ordering** Building scheduler interfaces where resource order depends on event data, calculated values, or user-selected KPIs.
