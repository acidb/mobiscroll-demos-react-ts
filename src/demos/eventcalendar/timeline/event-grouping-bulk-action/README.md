To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/event-grouping-bulk-action#).

## Demo description

When managing a large volume of events across multiple clients and time periods, handling items one by one quickly becomes inefficient.
Users often need to move entire sets of related tasks together, not individual events. To support this, grouping and bulk interaction are essential.

The starting point is being able to look at the same dataset through different lenses. The demo supports switching between an assignee view, where each row represents a person responsible for the work, and a work type view, where each row represents a task category. A segmented control in the header allows adjusting the time granularity of the timeline while keeping a full year in view, enabling users to switch between quarterly, monthly, or weekly breakdowns. The view selector, grouping toggle, and segmented control are all rendered via the [renderHeader](https://mobiscroll.com/docs/react/eventcalendar/timeline#renderer-renderHeader) function, keeping the controls integrated into the timeline header. The [renderResource function](https://mobiscroll.com/docs/react/eventcalendar/timeline#renderer-renderResource) adapts the resource column accordingly, displaying employee avatars and job titles in assignee view, and work type color indicators in type view.

With the grouping toggle turned on, individual events are not rendered one by one: related tasks are grouped into consolidated blocks per client and per quarter. The blocks are drawn with the [renderTimelineEvent](https://mobiscroll.com/docs/react/eventcalendar/timeline#renderer-renderTimelineEvent)
function. These blocks can be expanded to reveal the individual tasks inside, or collapsed to keep the timeline readable at scale.

With grouping in place, bulk interaction becomes natural. An entire grouped block can be dragged along the timeline, moving all underlying events simultaneously.
When a block is moved, the same time delta is applied to every event in the group.
At the same time, individual tasks within a group remain accessible and can be edited through the edit button, which opens a range picker to update the event dates.
Because both views are projections of the same event store, a change made in one view is immediately reflected in the other.

## Implementation instructions

- Use `view: { timeline: { type: 'year', resolutionHorizontal: zoomLevel, eventHeight: 'variable' } }`. `zoomLevel` is `'quarter'`, `'month'` (at the start) or `'week'`. The variable event height makes room for the expanded blocks.
- Define two resource arrays: `assigneeResources` (the employees, with `id`, `name`, `title`, `color`, `img`) and `typeResources` (`installation`, `maintenance`, `repair`, `inspection` and `upgrade`, as `id` and `name`, with a `color`). Keep a `groupBy` value (`'assignee'` or `'type'`), and pass the matching array to `resources`.
- The demo has 6 employees.
- Each event has `id`, `title`, `start`, `end`, `resource` (the employee), `type` and `clientGroup`. Keep these raw events in one array. What the calendar gets as `data` is always computed from it, so a change made in one view shows in the other.
- Keep a boolean for the grouping, off at the start. When it is off, map each raw event to an event for the calendar: its `resource` is the raw `resource` or the raw `type`, depending on `groupBy`, the employee goes into an extra `assignee` property, and `color` is `'#f8f9fa'`. When it is on, compute the grouped events instead.
- To compute the grouped events, group the raw events by row (`resource` or `type`), `clientGroup`, year and quarter of their start. For each group, create one event with a `title` (the client), the `resource`, a `start` (the earliest start), an `end` (the latest end), the `color` of the row, a `count`, an `originalEvents` array sorted by start, and a `collapsed` flag, `true` at first. When the groups are computed again, take over the `collapsed` flag of the same row, client, year and quarter.
- For the sorting, the earliest start and the latest end, compare the dates as numbers, `new Date(event.start).getTime()`: a changed event has `Date` objects, and the others can still have texts.
- Keep the raw events, `groupBy`, the grouping, the zoom level and a map of the `collapsed` flags in state, and compute the grouped events and the `data` with `useMemo`. Memoize the `view` too.
- Enable `dragToMove: true` and `dragToResize: true`, and disable `clickToCreate` and `dragToCreate`. `dragBetweenResources` is `true` without grouping and `false` with it, so a block stays in its row.
- Render the events with `renderTimelineEvent`, one function for a group and one for a single event. The function gets the event of the calendar, and your own properties are in `event.original`.
- A single event shows its title, the date range (`DD MMM`), and a dot in the color of the type with its name, or, when the rows are types, the avatar and the name of the employee.
- A group shows the client, the date range, the number of tasks and of different types or employees, and an arrow button (the icon `mbsc-icon-material-keyboard-arrow-down`). When it is expanded, render each original event as a bar at its place in the group: `margin-left` is its distance from the start of the group and `width` its own length, both in percent of the length of the group. A bar shows the same details as a single event. The original events are raw events, so their employee is in `resource`, not in `assignee`.
- **Arrow button**: stop the propagation of the click, switch the `collapsed` flag of the group, and call `refresh()` of the calendar instance after 200ms, when the animation has ended, so that the calendar computes the row heights again.
- Call `e.stopPropagation()` in the `onClick` handler. Get the instance with a ref: `calendarRef.current.refresh()`.
- **Pencil button** of each original event in an expanded group (the icon `mbsc-icon-pencil`): stop the propagation of the click, and open a range picker with the title of the event as its header and its current dates as the value. The picker has `controls: ['calendar']`, `select: 'range'`, `display: 'center'`, `touchUi: false` and `showRangeLabels: false`.
- The picker is a `Datepicker`. Keep its `isOpen`, `headerText` and `value` in state, and set `isOpen` to `false` in `onClose`.
- In `onChange` of the picker, `args.value` is an array with the start and the end. Do nothing while one of them is missing. When grouping is on and the new start is in another quarter or year, ask first with a confirm dialog: the title "Move to different group", the message `"<title>" will move from Q1 2026 to Q2 2026. Do you want to continue?` with the real quarters, and the buttons "Move" and "Cancel". After "Move", apply the dates, and show the toast `"<title>" moved to Q2 2026.` with the new quarter. Otherwise apply the dates to the raw event at once, and show the toast `"<title>" dates updated.`
- The dialog is the `Confirm` component with `isOpen`, `title`, `message`, `okText` and `cancelText`. Keep the function that applies the dates in a ref, call it in `onClose` when the result is `true`, and set `isOpen` back to `false`. The toasts are the `Toast` component, with `isOpen` set back in its `onClose`.
- **Dragging**: handle `onEventUpdate`.
- With grouping on, compare the changes of the start and of the end (`args.event` with `args.oldEvent`). Equal: the group was moved, so shift all its `originalEvents` by the same time. Different: it was resized, so map the start and the end of each original event in proportion into the new time span, with a length of at least one day. Write the changed events into the raw events, compute the groups again, and show a toast such as `8 event(s) for Healthcare Network have been moved.` (or `resized`).
- With grouping off, write the new dates of the event into the raw events. When its row changed, write the new row into `resource` or `type`, depending on `groupBy`, and show a toast such as `"<title>" moved from Sarah Johnson to Mike Chen.`
- A group that was moved to another quarter keeps its state: set the `collapsed` flag for its new quarter to the value it had before.
- Render the rows with `renderResource`.
- An employee has a photo, the name, and the job title. A type has a dot in its color and its name.
- Build a custom header: the year label, the checkbox "Group by Client/Quarter" (with the Material theme), the dropdown with "View by Assignee" and "View by Type", the segmented control with "Quarterly", "Monthly" and "Weekly", and the previous, today and next buttons. The checkbox and the dropdown are in an `mbsc-flex mbsc-flex-1-0 mbsc-justify-content-end` element, which moves all controls to the right.
- Pass the header as `renderHeader`: `CalendarNav`, a `Checkbox`, a `Select` with `inputStyle="box"`, `display="anchored"` and `touchUi={false}`, a `SegmentedGroup` with three `Segmented`, `CalendarPrev`, `CalendarToday` and `CalendarNext`. The controls get their `checked` or `value` from the state and set it in `onChange`.
- CSS that the layout needs: the calendar's container has `height: 100%`, `.mbsc-timeline-row` has `height: 140px`, and `.mbsc-timeline-resource-col` has `width: 240px`. A single event and the head of a group are 42px high with `box-sizing: border-box`, and the events have a `min-width` of 72px, the groups of 120px. The titles have `position: sticky` and `left: 250px`, so they stay visible next to the row headers while a long event scrolls. The avatars are 40px in the rows, 20px in a single event and 16px in a group.
- CSS of the colors: a single event and a group have the background `#ddd`, which covers the color of the event, and the bars in a group have `#f1f1f1`. A group has `border-left: 4px solid`, in the `color` of its row.
- CSS of the names: the names of the types are written in lower case. `text-transform: capitalize` on the row titles (`.mbsc-timeline-resource-title`) and on the type or employee in the single events and the bars gives them their capital letter.
- CSS of a group: the list of its events is in a `display: grid` element that goes from `grid-template-rows: 0fr` to `1fr` in 0.2s when it is expanded, and the arrow turns by 180 degrees. Each bar has a `min-width` of 100px, a `min-height` of 38px and `margin-bottom: 6px`. The groups, the bars and the single events have `container-type: inline-size`, and container queries hide their dates and details when they are narrow (180px in the head of a group, 130px in a bar and a single event).

## What this demo shows

- Displays a desktop Timeline view configured as an annual project roadmap, with the year split horizontally across the timeline and resources listed vertically on the left.
- **Header navigation** The year label opens date navigation, the previous and next arrows move between years, and the Today button returns to the current date.
- **Header controls** The custom header has three controls to the right of the year label: a `Group by Client/Quarter` checkbox, a dropdown with `View by Assignee` and `View by Type`, and a segmented control with `Quarterly`, `Monthly` and `Weekly`. At the start, the checkbox is off, and `View by Assignee` and `Monthly` are chosen.
- **Timeline header** At the monthly zoom level, the strip below the header shows January through December of the selected year, with the current month highlighted.
- **Zoom levels** The same roadmap can be viewed at quarterly, monthly, or weekly resolution while keeping the annual planning context.
- **Resource views** The roadmap can be grouped by assignee, where rows represent employees, or by type, where rows represent work categories.
- **Assignee resources** Each employee row shows custom resource information: an avatar, the name, and the job title, such as `Sarah Johnson`, `Senior HVAC Technician`.
- There are six employee rows.
- **Type resources** Five rows represent the project categories Installation, Maintenance, Repair, Inspection, and Upgrade, each with a colored dot.
- **Client and quarter grouping** With `Group by Client/Quarter` on, the projects of a row are consolidated into expandable blocks, one for each client and quarter. All blocks are collapsed at first.
- **Grouped summaries** Each block shows the client name, the date range, the number of tasks, and the number of different types or employees, such as `Healthcare Network`, `04 Jan - 31 Mar`, `8 tasks, 5 types`. A block is gray, and its left edge has the color of the row.
- **Expanded groups** The arrow button of a block opens it and reveals the individual project cards, each one at its place within the time span of the block.
- **Project cards** A gray card shows the project name, the date range, and a colored dot with the project type, or an avatar with the name of the employee when the rows are types. In an expanded block, it also has a pencil button.
- **Bulk movement** Dragging a block moves all its projects together along the timeline, and dragging one of its ends stretches or shortens them in proportion. A toast says how many were changed, such as `8 event(s) for Healthcare Network have been moved.`
- **Individual editing** The pencil button of a project card in an expanded block opens a range picker for changing the project dates. With grouping off, a project can be moved and resized by dragging, also to another row: that changes its employee or its type.
- **Date picker popup** The range picker opens in the center of the screen, with the project name as its title. When the new dates belong to another quarter, a dialog `Move to different group` asks before the change. After `Move`, a toast names the new quarter, such as `"Hospital HVAC System Overhaul" moved to Q2 2026.`
- **Cross-view consistency** Changes made while viewing projects by assignee or by type are reflected in the same underlying event data.

## Best for

- **Portfolio management** Reviewing client or portfolio-level work across a full year while keeping individual projects available on demand.
- **Program planning** Coordinating multiple related projects by customer, quarter, assignee, or project type.
- **Enterprise project roadmaps** Showing long-running initiatives with expandable summary blocks and detailed project cards in the same timeline.
- **Capital project tracking** Planning installation, maintenance, inspection, upgrade, and repair work across months or quarters.
- **Long-term resource planning** Comparing workload by employee or work category without changing the underlying project data.
- **Bulk schedule adjustments** Moving grouped project work together when related tasks need to shift as a set.
