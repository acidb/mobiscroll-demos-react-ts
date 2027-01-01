To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/setting-the-timezone#).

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
- Set `view: { agenda: { type: 'week' } }` for a weekly agenda that lists the displayed week's events grouped by day. Days without events are left out unless `showEmptyDays: true` is added to the agenda view options.
- Pass 7 events to the `data` option, each with `start`, `end`, `title` and `color`. Calculate the dates from the current date, so that there are always events around today. The times in UTC: `Decision Making mtg.` yesterday 13:00 to 15:00, `Stakeholder mtg.` today 07:00 to 09:00, `Business of Software Conference` today 14:00 to 18:00, `Quick mtg. with Martin` tomorrow 13:00 to 14:00, `Product Team mtg.` tomorrow 20:00 to 21:50, and three days from now `Team-Building` 12:00 to 16:00 and `Wrapup mtg.` 18:00 to 19:30. Depending on the day of the week, some of the events fall into the week before or after.
- The colors of the events: `Decision Making mtg.` `#46c3d6`, `Stakeholder mtg.` `#d64646`, `Business of Software Conference` `#ff6d42`, `Quick mtg. with Martin` `#50b166`, `Product Team mtg.` `#913aa7`, `Team-Building` `#5bb7c5` and `Wrapup mtg.` `#ecbc72`.
- To show the events in a specific timezone at runtime, keep the value of `displayTimezone` in state, and set it to an IANA timezone name (for example, `'America/New_York'`).
- To set the source timezone per event instead of globally, use the `timezone` property of the event: it takes precedence over `dataTimezone`.

## What this demo shows

- A weekly agenda whose events are stored in UTC and listed in the browser's local timezone.
- **Header** The header shows the displayed week, Sunday to Saturday, as a date range on the left (for example, `Oct 11, 2026 - Oct 17, 2026`). On the right, previous and next arrows move between weeks, and a `Today` button returns to the current week.
- **Day headers** Events are grouped under a header for each day, such as `12 Mon Oct 2026`.
- **Empty days** Days without events get no header and are left out of the list.
- **Events** Each event is a row with a colored bar on the left and the event title next to it. The start time is on the right, with the end time below it in lighter text.
- **Event order** Events within a day are listed by start time.
- **Timezone conversion** The event times are shifted from UTC to the display timezone. With the browser in UTC+2, `Stakeholder mtg.`, stored as 07:00 to 09:00 UTC, is listed from 9:00 AM to 11:00 AM. An event that is late or early in the day can move to the next or the previous day.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Global scheduling** Apps that need to show the same events to users in different countries or regions.
- **International events** Event, conference, and webinar platforms whose attendees are in different timezones.
- **Remote teams** Business agendas that show distributed team members the same meetings and work schedules, each in their own local time.
- **Travel and cross-region planning** Itineraries and trip plans whose times are stored in one timezone and read by users in another one.
- **Data stored in UTC** Apps whose server keeps the date-times in UTC, while the users read them in their local time.
