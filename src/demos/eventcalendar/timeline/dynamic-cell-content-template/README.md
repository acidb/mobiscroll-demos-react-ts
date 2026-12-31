To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/dynamic-cell-content-template#).

## Demo description

Dynamically customize the cell content of the timeline by showing event-related icons, visual indicators, and a quick add button directly in each cell.

This is achieved using the [renderCell](https://mobiscroll.com/docs/react/eventcalendar/timeline#renderer-renderCell)
function, where event data in each cell is used to display icons based on the event, a badge showing total event hours, and a button to quickly add new events. The add event icon is dynamically added during [onCellHoverIn](https://mobiscroll.com/docs/react/eventcalendar/timeline#event-onCellHoverIn). An event cap per cell is implemented by reading the event count from [onCellHoverIn](https://mobiscroll.com/docs/react/eventcalendar/timeline#event-onCellHoverIn) args and enforcing it in [onEventCreate](https://mobiscroll.com/docs/react/eventcalendar/timeline#event-onEventCreate), blocking event creation by returning `false`. This approach helps visualize workload per day and enables quick actions, making scheduling more efficient and user-friendly.

In this demo, cells represent a day. Depending on the resolution, they can also stand for a week, month, or more, while remaining fully customizable.
See this
[configuration demo](https://demo.mobiscroll.com/react/timeline/multiple-days-weeks-months-quarters-years-variable-resolution#)
to try out different timeline resolution settings.

## Implementation instructions

- Use `view: { timeline: { type: 'month', resolutionHorizontal: 'day', startDay: 1, endDay: 5, eventDisplay: 'fill', columnWidth: 'large' } }` — a monthly timeline with one column per day, Mon–Fri only, events listed as fills rather than positioned by time.
- Define 4 plain resources (Resource A–D) with only `id` and `name` — no `color` needed. Events have no `color` either; the cell badge provides the workload indicator instead. Each event has a `resource`, a `title`, and a `start` and `end` that are 2 hours apart. The demo has 69 of them, each from midnight to 2 AM, from yesterday to 12 days ahead, with up to 4 in one cell.
- Build an `iconMap` that maps event title strings to Mobiscroll icon names: `Review: 'calendar'`, `Demo: 'play'`, `Kickoff: 'flag'`, `Strategy: 'map'`, `Collab: 'bubbles'`, `Update: 'upload'`, `Discussion: 'bubble'`, `Planning: 'pencil'`, `Retrospect: 'history'`, `Onboard: 'user4'`. Use the keys of this map as the pool of valid event titles.
- Use `renderCell` to inject content into each timeline cell. The function receives a `cell` object with `cell.events` (the events on that cell), `cell.date`, and `cell.resource`. From `cell.events`, compute the total scheduled hours by summing each event's duration, `(new Date(ev.end) - new Date(ev.start)) / 36e5`, and render: a workload badge showing `{hours}h / 8h`, a "+" add button, and a row of deduplicated event-type icons, one `<i>` per distinct title with the classes `mbsc-font-icon` and `mbsc-icon-NAME`.
- Use `renderTimelineEventContent` to render a compact event label showing the event title and its duration in hours, calculated from `event.endDate` and `event.startDate`.
- In the `onClick` of the "+" button, read `cell.events.length`. If it is 4 or more, show a `Toast` with "Task limit reached" and return early. Otherwise, add a new event to a copy of the array in the state that is passed as `data`, with `start: cell.date`, `end` 2 hours later, `resource: cell.resource.id`, and a random title from the titles pool.
- When the toast closes, in its `onClose`, set its `isOpen` back to `false`: without it the toast appears only once.
- Use `extendDefaultEvent` returning a random title from the titles pool and an `end` 2 hours after `args.start`, so the same defaults apply to any events created via other means.
- Disable all built-in interaction: set `clickToCreate`, `dragToCreate`, `dragToMove`, and `dragToResize` all to `false`.
- Give the calendar a class of its own with `cssClass`. The next rules need it.
- **CSS for the place of the content**: `.my-timeline .mbsc-timeline-events { top: 25px }` leaves room for the badge above the tasks, and `.my-timeline .mbsc-timeline-row-gutter { height: 55px }` for the icons below them. Without these two rules the tasks cover both. The icons stand in an element with `position: absolute` and `bottom: 4px`.
- **CSS for the badge**: `position: relative`, `top: 6px`, `left: 4px`, `display: inline-block`, `padding: 1px 4px`, `font-size: 13px`, `font-weight: 600`, `border-radius: 12px`, `box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15)`, `overflow: hidden` and `z-index: 0`, in black on a `#f9f9f9` background. Its fill is a `::before` with `position: absolute`, `top: 0`, `left: 0`, `height: 100%`, `z-index: -1` and `transform: skewX(-15deg)`. Give it a class by the hours: 2 is `width: 25%` in `#ff9c9c`, 4 is `50%` in `#ffcf9f`, 6 is `75%` in `#fff4a3`, 8 is `100%` in `#a3e4a1`.
- **CSS for the "+" button**: a dark circle of `17px` with a white "+", `position: absolute`, `top: 6px`, `right: 4px` (`left` in RTL). It has `opacity: 0`, and `.mbsc-timeline-column:hover` in front of its class sets `opacity: 1`, so it shows only in the cell under the pointer.

## What this demo shows

- A desktop monthly timeline where days are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move the visible timeline range, and the Today button returns to the current date.
- **Month view** The timeline header shows the days of the selected month, Monday to Friday only, with the current date highlighted and a thicker line between Friday and Monday.
- **Resources** Four resources, Resource A to Resource D, are displayed as separate timeline rows.
- **Custom cell content** Each resource-day cell shows scheduled hours against available working hours, such as `6h / 8h`. A day without tasks shows `0h / 8h`.
- **Workload indicators** Color-coded badges show resource utilization at a glance: the badge is filled to a quarter in red with 2 hours, to the half in orange with 4, to three quarters in yellow with 6, and fully in green with 8.
- **Task overview** Individual tasks remain visible beneath the workload summary, so each cell shows both daily capacity and scheduled work.
- **Dynamic summaries** Workload totals reflect the current events in the cell when event data changes.
- **Status icons** At the bottom of the cell stands one icon for each type of task in it, such as a pencil for "Planning" and a flag for "Kickoff".
- **Event labels** Events are displayed as labels, light blue in the iOS theme, with the event title and duration, such as "Planning - 2h". Every task takes 2 hours.
- **Event creation** A `+` button appears in the upper-right corner of a cell on hover. A click on it adds a new 2-hour task with a random title to the cell.
- **Task limit** A cell holds at most 4 tasks. A click on `+` in a full cell adds nothing and shows a toast with "Task limit reached".
- **Date positioning** Events are placed by their assigned resource and date.
- **Event interaction** Events highlight on hover. They can't be moved or resized, and clicking or dragging on an empty place doesn't create one.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through dates and resources.

## Best for

- **Workforce scheduling** Planning daily work across multiple people, teams, or resource groups.
- **Project planning** Comparing assigned work against available capacity by resource and day.
- **Field service scheduling** Reviewing technician or crew workload across a monthly timeline.
- **Manufacturing planning** Balancing daily tasks across machines, stations, or production resources.
- **Resource management** Spotting fully booked, underused, or partially allocated resources in a timeline layout.
- **Capacity planning** Showing workload totals and task details together without leaving the calendar view.
