To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/timeline-resource-height#).

## Demo description

By default the height of the timeline tracks will adjust to accommodate the events inside. However, in some cases it is desired that the track heights remain equal, and distribute the overlapping events evenly inside the track. This can be achieved by using the `rowHeight: 'equal'` property under the `timeline` configuration of the `view` option.

The height of the timeline tracks have a minimum height of 52px. This means that regardless of the available vertical space the height of the timeline rows never shrinks below that number.

If there is more vertical space available the rows automatically grow to fill it. *Eg. if the parent container is 250px and there are only two resources, their height will grow to fill the full height minus the calendar header.*

This can however be overridden with a custom CSS rule:

```css
.md-timeline-height .mbsc-timeline-resource,
.md-timeline-height .mbsc-timeline-row {
min-height: 120px;
}
```

## Implementation instructions

- Set `view: { timeline: { rowHeight: 'equal', type: 'week', timeCellStep: 240, timeLabelStep: 240 } }`. The `rowHeight: 'equal'` option locks all resource rows to the same height; overlapping events are stacked within that fixed space instead of expanding the row. `timeCellStep: 240` / `timeLabelStep: 240` produces 4-hour-wide columns.
- Use `cssClass` to apply a custom class to the calendar.
- Override the default minimum row height by targeting `.mbsc-timeline-resource` (resource label column) and `.mbsc-timeline-row` (event track area) with a custom `min-height` value, with your class in front: `.my-timeline .mbsc-timeline-resource, .my-timeline .mbsc-timeline-row { min-height: 120px }`. At the default of 52px three overlapping events have hardly any room.
- Define 5 venue/room resources, each with `id`, `name`, and `color`: Flatiron Room, The Capital City, Heroes Square, Thunderdome, King’s Landing. Leave some resources without any events so the demo shows that equal-height rows also apply to empty rows, not only to rows with overlapping events.
- Place varying numbers of overlapping timed events on different resources (3 overlaps on resource 1 today, 2 on resource 2 tomorrow, 4 on resource 4 two days from now) to make the equal-height constraint visually obvious across rows with different event densities. Each has `start`, `end`, `title`, and `resource`.

## What this demo shows

- A desktop weekly timeline layout with days arranged horizontally and resources arranged vertically on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows and the Today button move the timeline between weeks or back to the current day.
- **Week view** The fixed strip below the header shows the selected week from Sunday to Saturday, with the current date highlighted.
- **Time grid** Each day has six columns of 4 hours, from 12:00 AM to 8:00 PM.
- **Resources** Five resources are shown as individual rows on the left side of the timeline, from Flatiron Room to King’s Landing.
- **Equal row height** Resource rows keep the same height instead of expanding independently based on the number of events inside each row. The rows without events are as high as the others.
- **Overlapping events** Overlapping events are distributed within the equal-height resource row. The more of them overlap, the lower they are: with two both the title and the time have room, with four only the title.
- **Custom row height** The default minimum row height of 52px is overridden with a custom CSS rule targeting the timeline resource and row elements: here the rows are at least 120px high, and do not shrink below that even when vertical space is limited.
- **Available space** When more vertical space is available, resource rows grow to fill the available height below the calendar header.
- **Current time** A vertical line with a time label marks the current time.
- **Event cards** Events appear as colored cards with a left color stripe, a bold title, and the time range below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date range. There are events for today, tomorrow and the day after.
- **Event interaction** Events highlight on hover. Creating, moving, resizing and deleting events is not turned on.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Consistent resource comparison** Keeping resource rows visually aligned when users need to compare availability, workload, or bookings across resources.
- **Room and equipment planning** Managing room, venue, vehicle, equipment, or asset schedules where each resource should have the same visual weight.
- **Operations dashboards** Building timeline views that need stable row heights for scanning, monitoring, or reviewing resource usage.
- **Custom layout control** Applying a larger minimum row height with CSS when the default timeline row sizing does not match the surrounding page layout.
