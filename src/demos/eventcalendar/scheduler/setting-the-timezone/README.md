To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/setting-the-timezone#).

## Demo description

The event calendar works with local times by default, but ships with support for changing the timezone. The conversions rely on one of these three external libraries: [luxon](https://moment.github.io/luxon/), [moment-timezone](https://momentjs.com/timezone/) and [day.js](https://day.js.org/). For installing and using these libraries check out this guide.

There are two angles regarding timezones:

- `dataTimezone` - the timezone in which the calendar reads the date-times, and in which it gives back the events that users create or change. If it is not set, it is the same as the `displayTimezone`.

It can be set globally on the calendar using the `dataTimezone` option, or
specifically for the event using the `timezone` property of the [event data](https://demo.mobiscroll.com/react/scheduler/event-data-structure#).

- `displayTimezone` - the calendar displays the events in this timezone. The date-times will be converted from the `dataTimezone` and displayed accordingly. It is `'local'` by default

- **Enable switching the timezone in the UI?** [Learn how to dynamically change timezones &#8594;](https://demo.mobiscroll.com/react/scheduler/multiple-timezone-support#)

## Implementation instructions

- Any `dataTimezone` or `displayTimezone` value other than `'local'` needs a timezone plugin. This demo uses Day.js: import `dayjs`, `dayjs/plugin/utc` and `dayjs/plugin/timezone`, and call `dayjs.extend(utc)` and `dayjs.extend(timezone)` once, before the calendar is created.
- Import `dayjsTimezone` from the Mobiscroll package, and set `dayjsTimezone.dayjs = dayjs`. This is required: Mobiscroll does not bundle Day.js and needs the reference. Pass `dayjsTimezone` to the `timezonePlugin` option. With Luxon or moment-timezone, use the `luxonTimezone` adapter (`luxonTimezone.luxon = luxon`) or the `momentTimezone` adapter (`momentTimezone.moment = moment`) instead.
- Set `dataTimezone: 'utc'`, so that the calendar reads the event dates as UTC, and `displayTimezone: 'local'`, so that it converts them and shows them in the browser's local timezone. `displayTimezone` is `'local'` by default. When `dataTimezone` is not set, it is the same as `displayTimezone`.
- The `start` and `end` values of the demo are ISO 8601 strings without an offset (for example, `'2026-10-12T07:00'`). A string that includes an offset, such as `'2021-03-28T01:00:00Z'`, is read in that offset instead of `dataTimezone`.
- Use `view: { scheduler: { type: 'week' } }`.
- Pass 7 events to the `data` option, each with `start`, `end`, `title` and `color`. Calculate the dates from the current date, so that there are always events around today. The times in UTC: `Decision Making mtg.` yesterday 13:00 to 15:00, `Stakeholder mtg.` today 07:00 to 09:00, `Business of Software Conference` today 14:00 to 18:00, `Quick mtg. with Martin` tomorrow 13:00 to 14:00, `Product Team mtg.` tomorrow 20:00 to 21:50, and three days from now `Team-Building` 12:00 to 16:00 and `Wrapup mtg.` 18:00 to 19:30. Depending on the day of the week, some of the events fall into the week before or after.
- The colors of the events: `Decision Making mtg.` `#46c3d6`, `Stakeholder mtg.` `#d64646`, `Business of Software Conference` `#ff6d42`, `Quick mtg. with Martin` `#50b166`, `Product Team mtg.` `#913aa7`, `Team-Building` `#5bb7c5` and `Wrapup mtg.` `#ecbc72`.
- Set `dragToCreate`, `dragToMove` and `dragToResize` to `true`, so that users can create events by dragging, move them and change their length. `dragToCreate` also allows deleting the selected event with the Delete or Backspace key, unless `eventDelete: false` is set.
- To show the events in a specific timezone at runtime, keep the value of `displayTimezone` in state, and set it to an IANA timezone name (for example, `'America/New_York'`).
- To set the source timezone per event instead of globally, use the `timezone` property of the event: it takes precedence over `dataTimezone`.
- The demo sets no height, so the calendar takes the height of its container, and without one it is as high as its 24 hours. Limit it with the `height` option or with the height of its container: then the hours scroll inside it, and the header with the days stays in place.

## What this demo shows

- A desktop weekly scheduler layout with a week strip at the top, an all-day row below it, and a time grid for the selected week. Its events are stored in UTC and shown in the browser's local timezone.
- **Timezone conversion** The event times are shifted from UTC to the display timezone. With the browser in UTC+2, `Stakeholder mtg.`, stored as 07:00 to 09:00 UTC, is shown from 9:00 AM to 11:00 AM. An event that is late or early in the day can move to the next or the previous day.
- **Header navigation** The month and year label in the top left opens date navigation. The blue previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day.
- **Week view** The strip below the header displays the days of the selected week, Sunday to Saturday, with the current date highlighted by a blue circle.
- **All-day row** A row for all-day events stands above the time grid. The events of this demo are all timed, so it is empty.
- **Time grid** The scheduler grid shows all hours of the selected week. When the height of the scheduler is limited, the grid scrolls vertically, and the strip and the all-day row stay in place.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue current-time line appears across the time grid, with a small blue dot marking the current date and the time in a label on the time scale.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event interaction** Hovering over an event highlights it and shows resize handles for changing its duration. It can be dragged to another time or day.
- **Event creation** Clicking and dragging on the time grid creates a new event. The Delete or Backspace key deletes the selected event.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Global scheduling** Apps that need to show the same events to users in different countries or regions.
- **International events** Event, conference, and webinar platforms whose attendees are in different timezones.
- **Remote teams** Business schedulers that show distributed team members the same meetings and work schedules, each in their own local time.
- **Travel and cross-region planning** Itineraries and trip plans whose times are stored in one timezone and read by users in another one.
- **Data stored in UTC** Apps whose server keeps the date-times in UTC, while the users read them in their local time.
