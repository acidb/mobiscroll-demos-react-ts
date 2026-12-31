To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/event-listing#).

## Demo description

In situations when users are interested in seeing a daily summary rather than an hour-by-hour layout of events use the `eventDisplay: 'fill'` property under the `timeline` configuration of the `view` option.

This is especially useful for spotting overloaded resources/days and helps in managing and creating efficient schedules.

- **Are you building UI for planning employee shifts?** [Check out this example &#8594;](https://demo.mobiscroll.com/react/timeline/employee-shifts#)

## Implementation instructions

- Set `view: { timeline: { type: 'month', eventDisplay: 'fill' } }` as the default view. `eventDisplay: 'fill'` makes each event span the full width of its day column regardless of its time range, turning the timeline into a daily event listing instead of an hour-by-hour grid.
- Add a three-option view switcher in the custom header. The three views and their configs are:
- **Work week**: `view: { timeline: { type: 'week', eventDisplay: 'fill', startDay: 1, endDay: 5 } }`
- **Week**: `view: { timeline: { type: 'week', eventDisplay: 'fill' } }`
- **Month** (default): `view: { timeline: { type: 'month', eventDisplay: 'fill' } }`
- Return the header from `renderHeader`: `CalendarNav`, a `div` with a `SegmentedGroup` of three `Segmented` (Work week, `value="workweek"`; Week, `value="week"`; Month, `value="month"`), then `CalendarPrev`, `CalendarToday` and `CalendarNext`.
- Keep the selected value and the view in state. Pass the value as the `value` of the group, and in the change event of the group set both from `event.target.value`.
- Give the parts of the header the classes `md-event-listing-nav`, `md-event-listing-picker` (the `div`), `md-event-listing-prev`, `md-event-listing-today` and `md-event-listing-next`.
- The parts of the header take the class as `className`, the calendar gets the class `md-event-listing` with `cssClass`.
- Center the view switcher with `.md-event-listing-picker { flex: 1 0 auto; }` and `.md-event-listing .mbsc-segmented { max-width: 350px; margin: 0 auto; padding: 1px; }`. `.md-event-listing-nav { width: 200px; }` keeps it in place when the month changes.
- The Material theme has another order in the header (arrows, label, switcher, Today): `.mbsc-material.md-event-listing-prev { order: 1; }`, `.mbsc-material.md-event-listing-next { order: 2; }`, `.mbsc-material.md-event-listing-nav { order: 3; }`, `.mbsc-material .md-event-listing-picker { order: 4; }` and `.mbsc-material .md-event-listing-today { order: 5; }`.
- The Windows theme has the label first: the same rules with `.mbsc-windows`, with the label at 1, the arrows at 2 and 3, the switcher at 4 and Today at 5.
- Define 6 generic resources (Resource A–F) with `id` (1 to 6), `name`, and `color`: `#e20000`, `#60e81a`, `#3ba7ff`, `#e25dd2`, `#f1e920` and `#1ac38d`.
- Pass 13 events as `data`, each with a `title` (Event 1 to Event 13), a `start`, an `end` and a `resource`. Compute the dates from today, from four days before to two days after:
- Event 1 (Resource A): yesterday, 8 AM – 3 PM. Event 2 (Resource A): yesterday, 10 AM – 1 PM. Event 3 (Resource A): today, 7 AM – 2 PM. Event 4 (Resource B): two days ago, 9 AM – 3 PM. Event 5 (Resource B): tomorrow, 7 AM – 12 PM.
- Event 6 (Resource C): in two days, 11 AM – 4 PM. Event 7 (Resource D): three days ago, 8 AM – 8 PM. Event 8 (Resource D): today, 9 AM – 3 PM. Event 9 (Resource E): today, 1 PM – 7 PM. Event 10 (Resource E): tomorrow, 12 PM – 8 PM.
- Event 11 (Resource E): in two days, 6 PM – 10 PM. Event 12 (Resource F): four days ago, 10 AM – 4 PM. Event 13 (Resource F): three days ago, 3 PM – 8 PM.
- With these steps, the events can be hovered and selected, but not changed. If users should move, resize or create events, set `dragToMove: true`, `dragToResize: true`, `dragToCreate: true` and `clickToCreate: true` (a double click on an empty place creates an event).
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The rows then stretch to fill it, or scroll inside the timeline when there are more than fit. Without a height, the calendar is as tall as its rows, and the page scrolls.

## What this demo shows

- A desktop timeline layout where days are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between months, or between weeks in the two week views, and the Today button returns to the current date.
- **View switcher** The header includes Work week, Week, and Month options, with Month selected by default.
- **Work week view** Selecting Work week updates the timeline to show Monday through Friday.
- **Week view** Selecting Week updates the timeline to show a full Sunday-to-Saturday week.
- **Month view** Selecting Month updates the timeline to show the full month. The date strip below the header shows the visible days, with the current date highlighted.
- **Resources** Six resources, Resource A to Resource F, are shown as separate timeline rows.
- **Event labels** Events appear as labels in the color of their resource, with their title. The start and end time is not shown.
- **Daily event listing** The timeline uses `eventDisplay: 'fill'`, so events fill the width of the day column instead of being shown in an hour-by-hour layout. Two events of the same day and resource stand below each other, as on the day before today in the row of Resource A.
- **Date positioning** Events are placed by their assigned resource and their day.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally through the days of the month, and vertically when the calendar has a fixed height that is too small for its rows.

## Best for

- **Daily resource summaries** Showing which resources have events on each day without using an hourly schedule layout.
- **Capacity checks** Spotting overloaded resources or busy days across a team, location, room, asset, or equipment list.
- **Shift and assignment planning** Reviewing daily work assignments where the exact time of day is less important than the resource and date.
- **Multi-resource scheduling** Comparing availability and workload across several resources in the same timeline.
- **Planning over longer ranges** Switching between work week, full week, and month views depending on the level of overview needed.
- **Operational dashboards** Giving planners a compact view of scheduled work while still allowing event selection and scrolling.
