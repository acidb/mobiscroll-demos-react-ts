To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/setting-the-timezone#).

## Demo description

The event calendar works with local times by default, but ships with support for changing the timezone. The conversions rely on one of these three external libraries: [luxon](https://moment.github.io/luxon/), [moment-timezone](https://momentjs.com/timezone/) and [day.js](https://day.js.org/). For installing and using these libraries check out this guide.

There are two angles regarding timezones:

- `dataTimezone` - the timezone in which the calendar reads the date-times, and in which it gives back the events that users create or change. If it is not set, it is the same as the `displayTimezone`. It can be set globally on the calendar using the `dataTimezone` option, or specifically for the event using the `timezone` property of the [event data](https://demo.mobiscroll.com/react/timeline/event-data-structure#).
- `displayTimezone` - the calendar displays the events in this timezone. The date-times will be converted from the `dataTimezone` and displayed accordingly. It is `'local'` by default

- **Enable switching the timezone in the UI?** [Learn how to dynamically change timezones &#8594;](https://demo.mobiscroll.com/react/timeline/multiple-timezone-support#)

## Implementation instructions

- Any `dataTimezone` or `displayTimezone` value other than `'local'` needs a timezone plugin. This demo uses Day.js: import `dayjs`, `dayjs/plugin/utc` and `dayjs/plugin/timezone`, and call `dayjs.extend(utc)` and `dayjs.extend(timezone)` once, before the calendar is created.
- Import `dayjsTimezone` from the Mobiscroll package, and set `dayjsTimezone.dayjs = dayjs`. This is required: Mobiscroll does not bundle Day.js and needs the reference. Pass `dayjsTimezone` to the `timezonePlugin` option. With Luxon or moment-timezone, use the `luxonTimezone` adapter (`luxonTimezone.luxon = luxon`) or the `momentTimezone` adapter (`momentTimezone.moment = moment`) instead.
- Set `dataTimezone: 'utc'`, so that the calendar reads the event dates as UTC, and `displayTimezone: 'local'`, so that it converts them and shows them in the browser's local timezone. `displayTimezone` is `'local'` by default. When `dataTimezone` is not set, it is the same as `displayTimezone`.
- The `start` and `end` values of the demo are ISO 8601 strings without an offset (for example, `'2026-10-12T07:00'`). A string that includes an offset, such as `'2021-03-28T01:00:00Z'`, is read in that offset instead of `dataTimezone`.
- Use `view: { timeline: { type: 'week' } }`. No special view configuration beyond the week type is needed for this demo.
- Define 5 resources with the ids 1 to 5: Resource A (yellow `#fdf500`), Resource B (red `#ff0101`), Resource C (blue `#01adff`), Resource D (green `#239a21`), Resource E (orange `#ff4600`). Pass them to the `resources` option.
- Pass 7 events to the `data` option, each with `start`, `end`, `title` and `resource`, the id of a resource or an array of ids. They get the color of their resource. Calculate the dates from the current date, so that there are always events around today. The times in UTC: `Decision Making mtg.` yesterday 13:00 to 15:00, `Stakeholder mtg.` today 07:00 to 09:00, `Business of Software Conference` today 14:00 to 18:00, `Quick mtg. with Martin` tomorrow 13:00 to 14:00, `Product Team mtg.` tomorrow 20:00 to 21:50, and three days from now `Team-Building` 12:00 to 16:00 and `Wrapup mtg.` 18:00 to 19:30. `Decision Making mtg.` is on `resource: [1, 4, 5]`, `Stakeholder mtg.` on `[1, 2, 4]`, `Business of Software Conference` on `[1, 3]`, `Quick mtg. with Martin` on `3`, `Product Team mtg.` on `[2, 3, 4]`, `Team-Building` on all five and `Wrapup mtg.` on `[2, 3, 5]`. The timezone is handled in the same way for events with one and with several resources. Depending on the day of the week, some of the events fall into the week before or after.
- Set `dragToCreate`, `dragToMove` and `dragToResize` to `true`, so that users can create events by dragging, move them and change their length. `dragToCreate` also allows deleting the selected event with the Delete or Backspace key, unless `eventDelete: false` is set. A new event is drawn in the display timezone, like the loaded ones.
- To show the events in a specific timezone at runtime, keep the value of `displayTimezone` in state, and set it to an IANA timezone name (for example, `'America/New_York'`).
- To set the source timezone per event instead of globally, use the `timezone` property of the event: it takes precedence over `dataTimezone`.
- The demo sets no height, so the calendar takes the height of its container, and without one it is as high as its rows. Limit it with the `height` option or with the height of its container: then the rows scroll inside it, and the header with the days and hours stays in place.

## What this demo shows

- A desktop weekly timeline where days are arranged horizontally and resources are listed as rows on the left. Its events are stored in UTC and shown in the browser's local timezone.
- **Timezone conversion** The event times are shifted from UTC to the display timezone. With the browser in UTC+2, `Stakeholder mtg.`, stored as 07:00 to 09:00 UTC, is shown from 9:00 AM to 11:00 AM. An event that is late or early in the day can move to the next or the previous day.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between weeks and the Today button returns to the current date.
- **Week view** The strip below the header shows the days of the selected week, Sunday to Saturday, each with a label such as `30 Wed Dec 2026` above its hours. The current date is highlighted. The timeline opens scrolled to the current time.
- **Time grid** The timeline displays 24 hourly columns for each day, from 12 AM to 11 PM.
- **Resources** Five resources, Resource A to Resource E, are shown as separate timeline rows. An event with several resources stands in the row of each of them, in the color of that resource.
- **Current time** A vertical blue line with a time label marks the current time.
- **Event cards** Events are shown as colored cards with a left color stripe, a bold title, and the exact time range below it.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event interaction** Events highlight on hover and show resize handles for changing their duration. They can be dragged to another time or resource.
- **Event creation** New events can be created by clicking and dragging across a time range. The Delete or Backspace key deletes the selected event.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally through the hours of the week. When its height is limited, it also scrolls vertically through the resources.

## Best for

- **Global scheduling** Apps that need to show the same events to users in different countries or regions.
- **International events** Event, conference, and webinar platforms whose attendees are in different timezones.
- **Remote teams** Business schedulers that show distributed team members the same meetings and work schedules, each in their own local time.
- **Travel and cross-region planning** Itineraries and trip plans whose times are stored in one timezone and read by users in another one.
- **Data stored in UTC** Apps whose server keeps the date-times in UTC, while the users read them in their local time.
