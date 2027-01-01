To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/timeline-time-grid#).

## Demo description

Resources and their events can be laid out in two different ways - as a time grid (the `scheduler` view) or as a timeline (the `timeline` view).

**Time grid**

The times rendered vertically, with one or more resources rendered horizontally as a time grid. Day views are great on small screens which can be dynamically switched to work week or full week views and even timeline views on bigger screens. [Play around with the responsive API.](https://demo.mobiscroll.com/react/scheduler/responsive-day-week-schedule#)

**Timeline**

Alternatively you can render the times/days horizontally and the resources vertically as a timeline view. The timeline can easily accommodate a large number of resources thanks to the vertical scroll that is easy to understand for users. This plays well on larger screens and in landscape containers.

You can switch between the two modes by dynamically setting the event calendar options or you can set it up responsively using the `responsive` option. Eg. show a day grid on mobile and a timeline on desktop.

- **Interested in the timeline view?** [Learn how to configure and customize the timeline &#8594;](https://demo.mobiscroll.com/react/timeline/#)

## Implementation instructions

- Use `view: { timeline: { type: 'week' } }` to render a weekly horizontal timeline with one row per resource. Each day has one column per hour.
- Define a `resources` array where each entry has an `id`, a `name`, and a `color`. The color tints all event blocks for that resource row. The demo has six: Ryan `#fdf500`, Kate `#ff4600`, John `#ff0101`, Mark `#239a21`, Sharon `#8f1ed6` and Ashley `#01adff`, with the ids 1 to 6.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/timeline-events/`. Each event needs a `resource` id, a `start`, an `end`, and a `title`. The dates are around the current day.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The rows then stretch to fill it, or scroll inside the timeline when there are more than fit. Without a height, the calendar is as tall as its rows, and the page scrolls.
- With these steps, the events can be hovered and selected, but not changed. If users should move, resize or create events, set `dragToMove: true`, `dragToResize: true`, `dragToCreate: true` and `clickToCreate: true` (a double click on an empty place creates an event).
- To switch to a time-grid layout, replace `timeline: { type: 'week' }` with `scheduler: { type: 'week' }` in the `view` option: resources switch from vertical rows to horizontal columns, each with its seven days, and time flows vertically. This is not in the code of the demo.
- To toggle it at runtime, keep the `view` object in state, and set the other one.
- To show the time grid on small screens and the timeline on wide ones, give both to the `responsive` option in place of `view`, for example `responsive: { xsmall: { view: { scheduler: { type: 'day' } } }, medium: { view: { timeline: { type: 'week' } } } }`.

## What this demo shows

- A desktop weekly timeline, one of the two layouts for resources over time: here time runs horizontally, and the resources are listed vertically.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows move between weeks, and the Today button returns to the current day.
- **Timeline view** Six people are listed vertically on the left, Ryan, Kate, John, Mark, Sharon and Ashley, with time running horizontally. The view is horizontally scrollable, making it easy to scan across a wide time range for many resources at once.
- **Time grid of the week** Each day from Sunday to Saturday has 24 hourly columns, below labels such as `30 Wed Dec 2026`. The current date is highlighted, and the timeline opens scrolled to the current time.
- **Current time** A vertical line with a time label marks the current time.
- **Event cards** Events are shown as cards in the color of their resource, with the title and the start and end time below it, positioned by resource, day and time.
- **Event interaction** Events highlight on hover, and a click selects an event.
- The other layout, the time grid of the Scheduler, is not part of the code: the same resources and events are shown in it when the `view` option changes.

## Best for

- **Timeline** Providing a horizontal overview across a large number of resources, where the focus is on seeing resource utilization and event distribution across time.
- **Team schedules** Comparing the week of several people, one row for each.
- **Responsive or toggled layouts** Applications that also need a time grid, for example on small screens: the resources and the events stay the same, only the `view` option is another one (see the last steps).
