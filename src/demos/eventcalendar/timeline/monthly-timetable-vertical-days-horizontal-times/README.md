To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/monthly-timetable-vertical-days-horizontal-times#).

## Demo description

While the timeline is great for [working with many resources](https://demo.mobiscroll.com/react/timeline/loading-big-data-sets#)
where each resource is rendered vertically with their own track, in case of a single resource
you can use the vertical space to render multiple days.

By setting the `resolutionVertical`
to day and keeping the horizontal resolution hourly,
you can easily render month views where the days of the month are listed vertically
and the daily timeline is laid out horizontally.

- **Want to learn about how you can configure the horizontal and vertical resolution?** [Play around with this example &#8594;](https://demo.mobiscroll.com/react/timeline/multiple-days-weeks-months-quarters-years-variable-resolution#)

## Related demos

- [Play around with this example &#8594;](https://demo.mobiscroll.com/react/timeline/multiple-days-weeks-months-quarters-years-variable-resolution#)

## Implementation instructions

- The view is `view: { timeline: { type: 'month', resolutionHorizontal: 'hour', resolutionVertical: 'day' } }`:
- Set `type: 'month'` to show a full calendar month in a single view.
- Set `resolutionVertical: 'day'` so each row on the vertical axis represents one day of the month.
- Set `resolutionHorizontal: 'hour'` so the horizontal axis shows hourly time columns across the full day.
- No resources are needed: the single vertical day axis is sufficient for a personal or single-room timetable. Leave the `resources` option out.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/timeline-vertical-events/`. Each event has a `title`, a `start`, an `end` and a `color` of its own, because there is no resource to take the color from. The dates are around the current day.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- In CSS, `.md-vertical-timeline .mbsc-timeline-row-gutter { height: 8px; }` halves the empty space below the events of each day (it is `16px` without the rule), so that more days fit on the screen.
- Give the calendar the class `md-vertical-timeline` with `cssClass`, otherwise the rule does nothing.
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The days then scroll inside the timeline, the strip with the hours stays in sight, and the calendar opens at the current day. Without a height, the calendar is as tall as the whole month, and the page scrolls.
- With these steps, the events can be hovered and selected, but not changed. If users should move, resize or create events, set `dragToMove: true`, `dragToResize: true`, `dragToCreate: true` and `clickToCreate: true` (a double click on an empty place creates an event).

## What this demo shows

- A desktop monthly timetable layout where the days of the month are shown on the vertical axis and the hours of the day are shown on the horizontal axis. There are no resources.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button move the timeline between months or back to the current day.
- **Time grid** The strip below the header shows the 24-hour day in hourly columns, from 12 AM to 11 PM.
- **Vertical month view** The left-side strip lists all days of the selected month with labels such as `9 Wed`, with the current date highlighted.
- **Current time** The current time is marked with a vertical line and a time label.
- **Event cards** Events are rendered as cards, each in its own color, with the title and the exact start and end time below it.
- **Event positioning** Events are placed according to their date, start time, and end time. A day can hold several events in one row.
- **Event overlapping** The sample data has no overlapping events. Events that overlap would be stacked within the day row, with the row height increasing as needed.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally across the hours. The days scroll vertically inside the timeline when the calendar has a fixed height, otherwise the page scrolls.

## Best for

- **Meeting schedules** Organizing time-based meetings by calendar date in a single monthly timetable.
- **Training plans** Planning sessions across multiple days when each item needs a clear start and end time.
- **Project timelines** Mapping scheduled work across a month without using people, rooms, or other resources as rows.
- **Event planning** Coordinating date-based activities that need hourly placement.
- **Daily agenda management** Managing time-based activities by day when a resource-based timeline would add unnecessary complexity.
