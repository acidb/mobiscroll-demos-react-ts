To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/timezone-meeting-planner#).

## Demo description

Setting up meetings across multiple timezones is a messy and hard task. In this example, built with the Mobiscroll scheduler we've laid out a timeline with multiple resources that represent the teammates. Each team member can be in a separate timezone, which means we need to account for the various offsets, and these offsets also change with daylight saving time.

First we need to set a base timezone, which for the sake of simplicity is `UTC` and it is the timezone of the first resource, the meeting organizer. This also means that the scheduler operates in this timezone set through the `dataTimezone` and `displayTimezone` options. To learn more about timezone management [take a look at this example](https://demo.mobiscroll.com/react/timeline/setting-the-timezone#).

Because all resources are part of the same calendar they operate in the same timezone. That's why we need to somehow communicate the work hours with the correct offsets so that the person doing the scheduling can easily find the best times for the meeting. For that we are using custom cell rendering : every cell is labeled with the hour in the team member's local time, and its background shows whether that hour is part of the "working hours", "flex hours" or "time off" of the team member. The local hour is calculated for every cell, so the labels and backgrounds follow the daylight saving time changes. Coloring the cells in the template keeps the timeline fast, because no color ranges need to be processed when the week changes or a meeting is moved. Besides the colored backgrounds we've also set "time off" to `invalid` for validation purposes. The invalid ranges are calculated for the displayed week whenever a new week is loaded, from the same hour classification as the cell backgrounds, so the blocked hours always match the "time off" colors. On how to work with disabled times and how to override them [take a look at this example](https://demo.mobiscroll.com/react/scheduler/time-off-blocked-ranges#).

The last thing that needed to be done is to customize the event content with custom event content rendering . The events keep their default styling, and in the content template/render function we print the times in the team member's timezone instead of the base timezone (UTC in this example). [Learn how to create a custom event template.](https://demo.mobiscroll.com/react/timeline/timeline-custom-event-rendering#)

## Implementation instructions

- Use the Mobiscroll `dayjsTimezone` plugin together with `dayjs`, `dayjs/plugin/timezone`, and `dayjs/plugin/utc`, and pass `timezonePlugin` to the Eventcalendar.
- Set `dataTimezone` and `displayTimezone` to `utc` to anchor all event data and display in the organizer's base timezone.
- Use `type: 'week'` with `timeLabelStep: 1440` so the time axis shows one date label per day rather than per-hour labels.
- Give each resource a custom `timezone` property (IANA string) and a `city` display label, and mark the meeting organizer with a custom flag. The organizer is in `utc` and its label is `UTC`.
- The dates passed to the render functions and `onPageLoaded` hold the UTC wall-clock time in their local date fields. Write a `getUtcTime(date)` helper that turns them into a UTC timestamp with `Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes())`.
- Write a `getLocalTime(time, timezone)` helper that returns the time in a resource's time zone as a UTC-mode dayjs object: `dayjs.utc(time).add(dayjs(time).tz(timezone).utcOffset(), 'minute')`. Don't read the hours from `dayjs.utc(time).tz(timezone)` directly: it is off by an hour when that local time falls in the hour the browser's own daylight saving change skips. Cache the offset by time zone and timestamp (an `offsets` object declared before the Eventcalendar is created, because the first render already uses it): the `.tz()` conversion is slow, and the cells are rendered on every page change, drag and event change.
- Write a `getHourColor(hour)` helper that classifies a local hour: 22:00–6:00 is time off (red), 6:00–8:00 and 18:00–22:00 are flex hours (blue), 8:00–18:00 are working hours (yellow).
- Build the time-off ranges for the displayed week in `onPageLoaded` (`getTimeOff`): for each resource, step through the week hour by hour from `firstDay` to `lastDay`, and merge consecutive hours that `getHourColor` classifies as time off into `invalid` ranges (`start`, `end`, `resource`). They use the same classification as the cell backgrounds, so the time-off backgrounds always match the blocked hours, also around daylight saving time changes. Update `invalid` only when the displayed week changes (store the week start), because setting it triggers another page load (JavaScript/jQuery: `inst.setOptions`; React: state; Vue: refs; Angular: component field, then `markForCheck`). Setting it in `onPageLoading` instead doesn't apply it to the new week.
- Use `renderCell` (Angular: `cellTemplate`, Vue: `#cell` slot) to paint each timeline cell and label it with the local hour. Get the local time with `getLocalTime(getUtcTime(args.date), args.resource.timezone)`, set the cell element's `background` to `getHourColor` of its hour, and print `format('h A')` in an inner `mds-meeting-planner-hour` element. Don't pass the backgrounds in the `colors` option: with the timezone plugin every color range is converted again on every page change and event change, and the ~170 ranges of a week made these take about half a second.
- Give the sample meeting the green `color` `#76c96a`, and use `extendDefaultEvent` to give new events the same color and pre-assign all resource IDs, so meetings span all team members by default.
- Use `renderTimelineEventContent` (Angular: `timelineEventContentTemplate`, Vue: `#timelineEventContent` slot) to customize only the event content, so the event keeps the standard styling. Render the title and the start and end time in the row's time zone: `getLocalTime(getUtcTime(data.startDate), data.currentResource.timezone).format('hh:mm A')`, and the same for `endDate`.
- Set `cssClass` to `mds-meeting-planner` (Angular: `class="mds-meeting-planner"` on the component) to scope the event CSS: hide the default event times (`.mbsc-schedule-event-range`), and show the time in 10px, normal weight. The iOS and Windows themes draw the event background semi-transparent, so the cells' hour labels show through: give `.mbsc-ios.mbsc-schedule-event-background` and `.mbsc-windows.mbsc-schedule-event-background` a solid `var(--mbsc-eventcalendar-bg-color)` base, and set `z-index: 1` on `.mbsc-schedule-event-bar` to keep the colored bar visible. The cell element (`.mds-meeting-planner-time-slot`) fills the cell (`height: 100%`, `line-height: 50px`, 12px font, `pointer-events: none`); put the `opacity: 0.7` on the hour label (`.mds-meeting-planner-hour`), not on the cell, so the background color isn't faded.
- Use `renderResource` (Angular: `resourceTemplate`, Vue: `#resource` slot) to display the participant's name, an organizer label, and the city in normal font weight.
- Use `renderHeader` (Angular: `headerTemplate`, Vue: `#header` slot) to render the navigation controls alongside a color legend for working hours, flex hours, and time off.
- Enable `clickToCreate`, `dragToCreate`, `dragToMove`, and `dragToResize` with `dragTimeStep: 60` for one-hour snapping.
- Use `onEventCreateFailed` and `onEventUpdateFailed` to open a `Confirm` dialog when a meeting lands in a time-off slot, and proceed with the create or update if the user confirms.

## What this demo shows

- A desktop timeline for planning meetings across multiple time zones, with days arranged horizontally and resources listed vertically.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Legend** A color legend explains the time-period backgrounds: yellow for working hours, blue for flex hours, and red for time off.
- **Week view** The fixed date strip shows the selected week, with date labels formatted as `DD DDD MMM YYYY` and the current date highlighted.
- **Resources** Six team members are shown as timeline rows, each with an avatar, name, and the city of their time zone. The first row is the meeting organizer, marked with an Organizer label and working in UTC.
- **Hourly timeline** The timeline shows 24 hourly slots, with each cell labeled with the hour in the resource's local time, so local times can be compared across multiple time zones. The labels follow daylight saving time changes.
- **Availability backgrounds** Timeline cells use background colors to show each resource's working hours, flex hours, and time-off periods, based on the resource's local time. The time-off periods are also blocked for scheduling, and the backgrounds always match the blocked hours, including in weeks with a daylight saving time change.
- **Current time** A vertical blue line marks the current time and includes the current time label.
- **Event cards** Meeting events use the standard event styling in green, with rounded start and end edges. Each row shows the event title with the start and end time below it, in that resource's local time.
- **Resource placement** Events are positioned by date, time range, and assigned resource, with meetings spanning all resources by default.
- **Event interaction** Events highlight on hover and expose drag and resize handles for moving the meeting or changing its duration.
- **Event creation** New events can be created directly from the timeline with click-to-create and drag-to-create interactions. New meetings are green and include every team member.
- **Time-off validation** When a new or updated event overlaps with a time-off period for one of the resources, a confirmation dialog asks whether to proceed.
- **Horizontal scrolling** The timeline supports horizontal scrolling for navigating through the visible date and time range.

## Best for

- **Global workforce scheduling** Planning meetings and shared work sessions across teams in different time zones.
- **Distributed teams** Comparing participant availability when each person works from a different location.
- **International support organizations** Coordinating coverage and collaboration windows across regions.
- **Cross-time-zone resource planning** Finding meeting times that respect working hours, flex hours, and time-off periods.
- **Team meeting planning** Scheduling group events that include every selected participant by default.
