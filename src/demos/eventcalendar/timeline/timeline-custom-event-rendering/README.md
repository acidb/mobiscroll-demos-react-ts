To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/timeline-custom-event-rendering#).

## Demo description

Events can be customized through the `renderTimelineEvent` option. How the events look are fully up to you. Base event fields along with custom fields can be accessed when writing the rendering function.

The before/after buffers can help you visualise delays or added minutes for tasks. For example travel time for meetings/appointments, check in/check out for flights.

The buffers can be customized through the `renderBufferBefore` and `renderBufferAfter` options.

- **Want to see how custom event rendering looks on the time grid?** [Check out this example &#8594;](https://demo.mobiscroll.com/react/scheduler/customizing-events#)

## Implementation instructions

- Use `view: { timeline: { type: 'day', columnWidth: 'medium' } }` for a single-day view with all resources as rows and columns wide enough for the custom events.
- Define 3 person resources in `resources`, each with `id`, `name`, and `color`: 1 Ryan (`#239a21`), 2 Kate (`#01adff`), 3 John (`#ff0101`). Event colors are set per-event independently of resource colors.
- Add a custom `taskType` property to each event containing a Mobiscroll icon name string (`'cogs'`, `'material-repeat'`, `'material-search'`, `'material-format-paint'`). Each event also carries `bufferBefore` and `bufferAfter` values in minutes, next to `start`, `end`, `title`, `color` and `resource`. Count `start` and `end` from the current date, so events always fall on today.
- The six events, with `resource`, `color`, `taskType` and `bufferAfter` (`bufferBefore` is 30 in all of them):
- 10:30–13:00 Tire change, 1, `#7a5886`, `material-repeat`, 35
- 7:00–10:00 Brake maintenance, 2, `#9da721`, `cogs`, 40
- 13:30–16:30 Fluid maintenance, 1, `#cd6957`, `cogs`, 45
- 11:00–14:00 Oil change, 3, `#637e57`, `material-repeat`, 35
- 8:00–12:00 Engine repair, 3, `#6c5d45`, `material-search`, 60
- 14:00–19:00 Car painting, 2, `#50789d`, `material-format-paint`, 45
- Use `renderTimelineEvent` to fully replace the default event rendering. The function receives `data` with `data.original` (the raw event object), `data.color` (the resolved event color), and `data.start` (a pre-formatted start time string), and returns JSX.
- In it, render an outer element with `data.color` as border color and background, and in that one a container with a light background that holds three elements: a Mobiscroll icon via the class `mbsc-icon mbsc-font-icon mbsc-icon-{taskType}` with `data.color` as its background, the formatted start time in `data.color`, and the event title.
- Use `renderBufferBefore` and `renderBufferAfter` to render custom buffer zones. Both receive `args.original` (the event) and return JSX.
- Render "Prep" with the event's `bufferBefore` minutes in the before-buffer, and "Inspection" with its `bufferAfter` minutes in the after-buffer, both with the event's `color` as background. Each holds one more element, a 14px wide "tail" in the same color that reaches under the rounded end of the event, so there is no gap between the two.
- Use `extendDefaultEvent` returning `{ taskType: 'cogs', bufferBefore: 30, bufferAfter: 60, color: '#239a21' }` so new events get a default icon, buffer times, and color. It takes effect when users can create events: set `clickToCreate: true` or `dragToCreate: true` for that, both are off by default.
- Give the calendar a class of your own with `cssClass`, such as `md-timeline-template`, and start the CSS rules for the calendar's own elements with it.
- **CSS for the calendar**: `.mbsc-timeline-resource` and `.mbsc-timeline-row` get `min-height: 100px`. `.mbsc-schedule-event.mbsc-ltr` gets `height: auto !important`, so that an event is as high as its content.
- **CSS for the event**: the outer element has a `1px solid` border and `margin: 2px 0`. The container has `height: 32px`, `font-size: 15px`, the background `rgba(255, 255, 255, .8)` and `white-space: nowrap` with `overflow: hidden` and `text-overflow: ellipsis`. The icon has `padding: 5px` and `box-sizing: content-box`, and its `:before` is white and `18px`. The time has `margin: 0 10px`, the title is `#666`.
- **CSS for the buffers**: they have `position: absolute`, `top: 2px`, `bottom: 2px`, `left: 0`, `width: 100%`, `padding: 0 6px`, `box-sizing: border-box`, `opacity: .5` and `z-index: -1`, with white text of `10px` (`line-height: 12px`), centered in a flex column. The tail is `position: absolute` with `top: 0`, `width: 14px` and `height: 100%`, at `left: 100%` in the before-buffer and at `right: 100%` in the after-buffer.
- **Rounded ends**: a radius of `20px` on the left corners of the before-buffer, and of the event's outer element, container and icon inside `.mbsc-timeline-event-start`. The same on the right corners of the after-buffer, and of these three inside `.mbsc-timeline-event-end`. An event that goes on to the next day is then rounded only where it really starts or ends.

## What this demo shows

- A desktop timeline day view where hours are arranged horizontally and resources are listed as rows on the left. It opens at the current time.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between days, and the Today button returns to the current date.
- **Day view** The strip below the header shows the selected day, with the current date highlighted.
- **Timeline grid** The timeline displays hourly columns for the selected day.
- **Resources** Three people, Ryan, Kate and John, are shown as separate timeline rows.
- **Current time** A vertical blue line with a time label marks the current time.
- **Events** Six car service tasks of the current day, two for each person: Tire change, Brake maintenance, Fluid maintenance, Oil change, Engine repair and Car painting. Each has its own color.
- **Event labels** Events use custom timeline rendering: a rounded bar with a colored border and a light background. Inside, there is a white icon in a colored circle, the start time in the color of the event, and the event title.
- **Buffers** Events include before and after buffer areas labeled Prep and Inspection, with the required time shown for each buffer, such as "30 min". They have the color of the event, half transparent, and continue the rounded bar on both sides.
- **Date positioning** Events are positioned by assigned resource and exact date and time range.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Custom timeline event rendering** Timeline views that need event labels to match product-specific visual requirements instead of using the default event layout.
- **Resource-based scheduling** Timelines where events are assigned to people, teams, equipment, rooms, or other resources.
- **Project or category-based scheduling** Timelines where color, icons, labels, or visual accents help users distinguish projects, categories, teams, or statuses.
- **Detailed event summaries** Scheduling interfaces that need to show additional event context, such as start time, custom fields, task type, or status.
- **Preparation and follow-up buffers** Workflows where time before or after an event needs to be shown separately from the main scheduled task.
- **Field service workflows** Maintenance, inspection, repair, and asset management applications where each appointment may include preparation, the main task, and post-task inspection.
