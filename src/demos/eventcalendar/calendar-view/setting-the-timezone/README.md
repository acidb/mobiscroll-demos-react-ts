To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/setting-the-timezone#).

## Demo description

The event calendar works with local times by default, but ships with support for changing the timezone. The conversions rely on one of these three external libraries: [luxon](https://moment.github.io/luxon/), [moment-timezone](https://momentjs.com/timezone/) and [day.js](https://day.js.org/). For installing and using these libraries check out this guide.

There are two angles regarding timezones:

- `dataTimezone` - the timezone in which the calendar reads the date-times, and in which it gives back the events that users create or change. If it is not set, it is the same as the `displayTimezone`. It can be set globally on the calendar using the `dataTimezone` option, or specifically for the event using the `timezone` property of the [event data](https://demo.mobiscroll.com/react/eventcalendar/event-data-structure#).
- `displayTimezone` - the calendar displays the events in this timezone. The date-times will be converted from the `dataTimezone` and displayed accordingly. It is `'local'` by default

- **Enable switching the timezone in the UI?** [Learn how to dynamically change timezones &#8594;](https://demo.mobiscroll.com/react/eventcalendar/multiple-timezone-support#)

## Implementation instructions

- Any `dataTimezone` or `displayTimezone` value other than `'local'` needs a timezone plugin. This demo uses Day.js: import `dayjs`, `dayjs/plugin/utc` and `dayjs/plugin/timezone`, and call `dayjs.extend(utc)` and `dayjs.extend(timezone)` once, before the calendar is created.
- Import `dayjsTimezone` from the Mobiscroll package, and set `dayjsTimezone.dayjs = dayjs`. This is required: Mobiscroll does not bundle Day.js and needs the reference. Pass `dayjsTimezone` to the `timezonePlugin` option. With Luxon or moment-timezone, use the `luxonTimezone` adapter (`luxonTimezone.luxon = luxon`) or the `momentTimezone` adapter (`momentTimezone.moment = moment`) instead.
- Set `dataTimezone: 'utc'`, so that the calendar reads the event dates as UTC, and `displayTimezone: 'local'`, so that it converts them and shows them in the browser's local timezone. `displayTimezone` is `'local'` by default. When `dataTimezone` is not set, it is the same as `displayTimezone`.
- The `start` and `end` values of the demo are ISO 8601 strings without an offset (for example, `'2026-10-12T07:00'`). A string that includes an offset, such as `'2021-03-28T01:00:00Z'`, is read in that offset instead of `dataTimezone`.
- Set `view: { calendar: { popover: true, type: 'month' } }` for a month view where clicking a day cell with events opens a popover listing that day's events.
- Pass 7 events to the `data` option, each with `start`, `end`, `title` and `color`. Calculate the dates from the current date, so that there are always events around today. The times in UTC: `Decision Making mtg.` yesterday 13:00 to 15:00, `Stakeholder mtg.` today 07:00 to 09:00, `Business of Software Conference` today 14:00 to 18:00, `Quick mtg. with Martin` tomorrow 13:00 to 14:00, `Product Team mtg.` tomorrow 20:00 to 21:50, and three days from now `Team-Building` 12:00 to 16:00 and `Wrapup mtg.` 18:00 to 19:30.
- The colors of the events: `Decision Making mtg.` `#46c3d6`, `Stakeholder mtg.` `#d64646`, `Business of Software Conference` `#ff6d42`, `Quick mtg. with Martin` `#50b166`, `Product Team mtg.` `#913aa7`, `Team-Building` `#5bb7c5` and `Wrapup mtg.` `#ecbc72`.
- To show the events in a specific timezone at runtime, keep the value of `displayTimezone` in state, and set it to an IANA timezone name (for example, `'America/New_York'`).
- To set the source timezone per event instead of globally, use the `timezone` property of the event: it takes precedence over `dataTimezone`.

## What this demo shows

- A monthly event calendar whose events are stored in UTC and shown in the browser's local timezone.
- **Month grid** Day cells display events as labels with a colored marker on the left, the event title, and the event start time at the end of the label. The label of an event that reaches over two days in the local time spans both cells, and shows the end time there instead, after the word `end`. The events are on the days around today: the `Today` button goes to them.
- **Timezone conversion** The event times are shifted from UTC to the display timezone. With the browser in UTC+2, `Stakeholder mtg.`, stored as 07:00 to 09:00 UTC, starts at 9 AM. An event that is late or early in the day can move to the next or the previous day.
- **Day interaction** Clicking a day cell selects the day and changes the day-number highlight to blue. If the day has events, a popover opens that lists them with their start and end times.
- **Event interaction** Hovering over an event label highlights it.
- **Day states** Hovering over a day cell highlights the day number in the top-right corner with a gray background.
- **Calendar header** The header shows the displayed month and year on the left. On the right side, there are the previous and next arrow buttons for changing months, and a Today button for returning to the current date.

## Best for

- **Global scheduling** Apps that need to show the same events to users in different countries or regions.
- **International events** Event, conference, and webinar platforms whose attendees are in different timezones.
- **Remote teams** Business calendars that show distributed team members the same meetings and work schedules, each in their own local time.
- **Travel and cross-region planning** Itineraries and trip plans whose times are stored in one timezone and read by users in another one.
- **Data stored in UTC** Apps whose server keeps the date-times in UTC, while the users read them in their local time.
