To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/multiple-timezone-support#).

## Demo description

If the context requires users being able to change the timezone on the fly, you can add a custom dropdown with the desired timezones to the event calendar header. This can be of course placed externally to the calendar as well, eg. setting page.

Set the timezone of the incoming data through the `dataTimezone` - eg. `'utc'`,  and set the display timezone through the `displayTimezone` - eg. `'America/Los_Angeles'`

## Implementation instructions

- Any `dataTimezone` or `displayTimezone` value other than `'local'` needs a timezone plugin. This demo uses Day.js: import `dayjs`, `dayjs/plugin/utc` and `dayjs/plugin/timezone`, and call `dayjs.extend(utc)` and `dayjs.extend(timezone)` once, before the calendar is created.
- Import `dayjsTimezone` from the Mobiscroll package, and set `dayjsTimezone.dayjs = dayjs`. This is required: Mobiscroll does not bundle Day.js and needs the reference. Pass `dayjsTimezone` to the `timezonePlugin` option. With Luxon or moment-timezone, use the `luxonTimezone` adapter (`luxonTimezone.luxon = luxon`) or the `momentTimezone` adapter (`momentTimezone.moment = moment`) instead.
- Use `view: { timeline: { type: 'week' } }`.
- Define 5 resources with the ids 1 to 5: Resource A (yellow `#fdf500`), Resource B (red `#ff0101`), Resource C (blue `#01adff`), Resource D (green `#239a21`), Resource E (orange `#ff4600`). Pass them to the `resources` option.
- Pass 7 events to the `data` option, each with `start`, `end`, `title` and `resource`, the id of a resource or an array of ids. They get the color of their resource. Calculate the dates from the current date, so that there are always events around today. The times in UTC: `Decision Making mtg.` yesterday 13:00 to 15:00, `Stakeholder mtg.` today 07:00 to 09:00, `Business of Software Conference` today 14:00 to 18:00, `Quick mtg. with Martin` tomorrow 13:00 to 14:00, `Product Team mtg.` tomorrow 20:00 to 21:50, and three days from now `Team-Building` 12:00 to 16:00 and `Wrapup mtg.` 18:00 to 19:30. `Decision Making mtg.` is on `resource: [1, 4, 5]`, `Stakeholder mtg.` on `[1, 2, 4]`, `Business of Software Conference` on `[1, 3]`, `Quick mtg. with Martin` on `3`, `Product Team mtg.` on `[2, 3, 4]`, `Team-Building` on all five and `Wrapup mtg.` on `[2, 3, 5]`. The timezone is handled in the same way for events with one and with several resources. Write `start` and `end` as ISO 8601 strings without an offset. Depending on the day of the week, some of the events fall into the week before or after.
- Set `dragToCreate`, `dragToMove` and `dragToResize` to `true`, so that users can create events by dragging, move them and change their length. `dragToCreate` also allows deleting the selected event with the Delete or Backspace key, unless `eventDelete: false` is set.
- Set `dataTimezone: 'utc'`, so that the calendar reads all event dates as UTC. `displayTimezone` starts at `'utc'` and follows the dropdown in the header.
- Keep the selected timezone in state, with `'utc'` as its first value, and pass it to `displayTimezone`.
- The dropdown has 9 options, each with a text and a value. The value is the IANA name of the timezone: `'America/Los_Angeles'`, `'America/Chicago'`, `'America/New_York'`, `'utc'`, `'Europe/London'`, `'Europe/Berlin'`, `'Europe/Bucharest'`, `'Asia/Shanghai'`, `'Asia/Tokyo'`. The text is the same name with a space in place of the underscore, and `UTC` for `'utc'`.
- Render the header with `renderHeader`, a function that returns `CalendarNav` and, after it, a `div` with the class `md-timezone-header` that holds `CalendarPrev`, `CalendarToday`, `CalendarNext` and the `Select`. When the function is wrapped in `useCallback`, the selected timezone belongs to its dependencies.
- Configure the `Select` with `inputStyle="box"`, `touchUi={false}` and `display="anchored"`. Pass the options as an array of `{ text, value }` objects to `data` and the state to `value`, and set the state to `ev.value` in `onChange`.
- CSS: `.md-timezone-header { display: flex; align-items: center; margin-left: auto; }` puts the arrows and the dropdown in one line on the right side of the header, and `.md-timezone-header .mbsc-textfield-wrapper { margin: 0.5em; }` sets the space around the field.
- The demo sets no height, so the calendar takes the height of its container, and without one it is as high as its rows. Limit it with the `height` option or with the height of its container: then the rows scroll inside it, and the header with the days and hours stays in place.

## What this demo shows

- A desktop weekly timeline where days are arranged horizontally and resources are listed as rows on the left. The same event data can be displayed in different timezones.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between weeks and the Today button returns to the current date.
- **Timezone switcher** A custom dropdown on the right side of the header, after the navigation arrows, lets the user choose from 9 timezones: `America/Los Angeles`, `America/Chicago`, `America/New York`, `UTC`, `Europe/London`, `Europe/Berlin`, `Europe/Bucharest`, `Asia/Shanghai` and `Asia/Tokyo`. `UTC` is selected at the start.
- **Timezone behavior** Changing the selected timezone updates the event times and the current date and time in the weekly timeline view. `Stakeholder mtg.`, stored as 07:00 to 09:00 UTC, is shown from 4 PM to 6 PM in `Asia/Tokyo`. An event can also move to another day.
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

- **Global scheduling** Apps that need to show the same events for users across multiple countries or regions.
- **Event planning** Event management, conference, webinar, or attendee-facing schedulers where local time presentation matters.
- **Distributed teams** Business calendars used by remote teams working across different timezones.
- **Timezone preview** Products that let users switch the timeline display timezone on the fly from the UI or from external settings.
