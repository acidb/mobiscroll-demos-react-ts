To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/show-multiple-timezones#).

## Demo description

When operating across multiple timezones, coordinating resources and getting people on the same page is a challenge. It helps if events can be seen across these timezones.

Use the `timezones` property of the `view.scheduler` option and set the timezone tracks with custom labels. The order of the tracks is determined by the order they are added to the array.

## Implementation instructions

- Any `dataTimezone` or `displayTimezone` value other than `'local'` needs a timezone plugin. This demo uses Day.js: import `dayjs`, `dayjs/plugin/utc` and `dayjs/plugin/timezone`, and call `dayjs.extend(utc)` and `dayjs.extend(timezone)` once, before the calendar is created.
- Import `dayjsTimezone` from the Mobiscroll package, and set `dayjsTimezone.dayjs = dayjs`. This is required: Mobiscroll does not bundle Day.js and needs the reference. Pass `dayjsTimezone` to the `timezonePlugin` option. With Luxon or moment-timezone, use the `luxonTimezone` adapter (`luxonTimezone.luxon = luxon`) or the `momentTimezone` adapter (`momentTimezone.moment = moment`) instead.
- Use `view: { scheduler: { type: 'week', timezones: [...] } }`. Set `dataTimezone: 'utc'`, so that the event dates are read as UTC, and `displayTimezone: 'America/New_York'`, so that the grid and the events are shown in that timezone.
- **`timezones` array** Three entries, whose order is the order of the columns from left to right: `{ timezone: 'America/Los_Angeles', label: 'LA (-3)' }`, `{ timezone: 'America/Chicago', label: 'CHI (-1)' }`, `{ timezone: 'America/New_York', label: 'PHI' }`. The display timezone is in the array too, because only the listed timezones get a column. The labels are fixed texts: the calendar does not calculate the difference in them.
- Pass 7 events to the `data` option, each with `start`, `end` and `title`, and give them different colors with `color`. Calculate the dates from the current date, one event for each day from two days ago to four days from now. The times in UTC: `Stakeholder mtg.` two days ago 07:00 to 09:00, `Wrapup mtg.` yesterday 18:00 to 19:30, `Business of Software Conference` today 14:00 to 18:00, `Product Team mtg.` tomorrow 20:00 to 21:50, `Decision Making mtg.` 13:00 to 15:00, `Quick mtg. with Martin` 13:00 to 14:00 and `Team-Building` 12:00 to 16:00 on the next days. Write `start` and `end` as ISO 8601 strings without an offset. Depending on the day of the week, some of the events fall into the week before or after.
- The colors of the events: `Stakeholder mtg.` `#408cff`, `Wrapup mtg.` `#ecbc72`, `Business of Software Conference` `#ff6d42`, `Product Team mtg.` `#913aa7`, `Decision Making mtg.` `#5bb7c5`, `Quick mtg. with Martin` `#fd002f` and `Team-Building` `#50b166`.
- The demo sets no drag options, so its events cannot be created, moved or resized.
- The demo sets no height, so the calendar takes the height of its container, and without one it is as high as its 24 hours. Limit it with the `height` option or with the height of its container: then the hours scroll inside it, and the header with the days stays in place.

## What this demo shows

- A desktop weekly scheduler layout with a week strip at the top, an all-day row below it, and a time grid for the selected week. The time scale shows the hours of three timezones next to each other.
- **Time zone tracks** On the left side of the time grid, the scheduler displays the hours in three columns, one for each timezone: `LA (-3)` for Los Angeles, `CHI (-1)` for Chicago and `PHI` for Philadelphia, from left to right. The labels stand above the columns, in the line of the all-day row. Users can compare the local times of the regions at once.
- **Displayed times** The grid and the events are in the timezone of the last track, `PHI` (`America/New_York`). The events are stored in UTC: `Business of Software Conference`, stored as 14:00 to 18:00 UTC, is shown from 9:00 AM to 1:00 PM in winter, and from 10:00 AM to 2:00 PM during daylight saving time.
- **Header navigation** The month and year label in the top left opens date navigation. The blue previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day.
- **Week view** The strip below the header displays the days of the selected week, Sunday to Saturday, with the current date highlighted by a blue circle.
- **All-day row** A row for all-day events stands above the time grid. The events of this demo are all timed, so it is empty.
- **Time grid** The scheduler grid shows all hours of the selected week. When the height of the scheduler is limited, the grid scrolls vertically, and the strip and the all-day row stay in place.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue current-time line appears across the time grid, with a small blue dot marking the current date. Its label shows the current time in each of the three timezones.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Global organizations** Coordinating schedules across multiple office locations, regions, or operating timezones.
- **Remote teams** Comparing local times when planning meetings, handoffs, or collaborative work across distributed teams.
- **Cross-region scheduling** Showing timed events against several timezone tracks without requiring users to calculate time differences manually.
- **Business operations** Managing schedules for teams or resources that regularly work across geographic regions.
