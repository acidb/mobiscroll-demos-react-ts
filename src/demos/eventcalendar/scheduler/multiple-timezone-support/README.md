To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/multiple-timezone-support#).

## Demo description

If the context requires users being able to change the timezone on the fly, you can add a custom dropdown with the desired timezones to the event calendar header. This can be of course placed externally to the calendar as well, eg. setting page.

Set the timezone of the incoming data through the `dataTimezone` - eg. `'utc'`,  and set the display timezone through the `displayTimezone` - eg. `'America/Los_Angeles'`

- **Wanna show multiple timezone tracks?** [Check out the next example &#8594;](https://demo.mobiscroll.com/react/scheduler/show-multiple-timezones#)

## Implementation instructions

- Any `dataTimezone` or `displayTimezone` value other than `'local'` needs a timezone plugin. This demo uses Day.js: import `dayjs`, `dayjs/plugin/utc` and `dayjs/plugin/timezone`, and call `dayjs.extend(utc)` and `dayjs.extend(timezone)` once, before the calendar is created.
- Import `dayjsTimezone` from the Mobiscroll package, and set `dayjsTimezone.dayjs = dayjs`. This is required: Mobiscroll does not bundle Day.js and needs the reference. Pass `dayjsTimezone` to the `timezonePlugin` option. With Luxon or moment-timezone, use the `luxonTimezone` adapter (`luxonTimezone.luxon = luxon`) or the `momentTimezone` adapter (`momentTimezone.moment = moment`) instead.
- Use `view: { scheduler: { type: 'week' } }`.
- Pass 7 events to the `data` option, each with `start`, `end` and `title`. Calculate the dates from the current date, one event for each day from two days ago to four days from now. The times in UTC: `Stakeholder mtg.` two days ago 07:00 to 09:00, `Wrapup mtg.` yesterday 18:00 to 19:30, `Business of Software Conference` today 14:00 to 18:00, `Product Team mtg.` tomorrow 20:00 to 21:50, `Decision Making mtg.` 13:00 to 15:00, `Quick mtg. with Martin` 13:00 to 14:00 and `Team-Building` 12:00 to 16:00 on the next days. Write `start` and `end` as ISO 8601 strings without an offset. Depending on the day of the week, some of the events fall into the week before or after.
- Give the events different colors with `color`: `Stakeholder mtg.` `#408cff`, `Wrapup mtg.` `#ecbc72`, `Business of Software Conference` `#ff6d42`, `Product Team mtg.` `#913aa7`, `Decision Making mtg.` `#5bb7c5` and `Quick mtg. with Martin` `#fd002f`.
- `Team-Building` has the color `#50b166`.
- Set `dragToCreate`, `dragToMove` and `dragToResize` to `true`, so that users can create events by dragging, move them and change their length. `dragToCreate` also allows deleting the selected event with the Delete or Backspace key, unless `eventDelete: false` is set.
- Set `dataTimezone: 'utc'`, so that the calendar reads all event dates as UTC. `displayTimezone` starts at `'utc'` and follows the dropdown in the header.
- Keep the selected timezone in state, with `'utc'` as its first value, and pass it to `displayTimezone`.
- The dropdown has 9 options, each with a text and a value. The value is the IANA name of the timezone: `'America/Los_Angeles'`, `'America/Chicago'`, `'America/New_York'`, `'utc'`, `'Europe/London'`, `'Europe/Berlin'`, `'Europe/Bucharest'`, `'Asia/Shanghai'`, `'Asia/Tokyo'`. The text is the same name with a space in place of the underscore, and `UTC` for `'utc'`.
- Render the header with `renderHeader`, a function that returns `CalendarNav` and, after it, a `div` with the class `md-timezone-header` that holds `CalendarPrev`, `CalendarToday`, `CalendarNext` and the `Select`. When the function is wrapped in `useCallback`, the selected timezone belongs to its dependencies.
- Configure the `Select` with `inputStyle="box"`, `touchUi={false}` and `display="anchored"`. Pass the options as an array of `{ text, value }` objects to `data` and the state to `value`, and set the state to `ev.value` in `onChange`.
- CSS: `.md-timezone-header { display: flex; align-items: center; margin-left: auto; }` puts the arrows and the dropdown in one line on the right side of the header, and `.md-timezone-header .mbsc-textfield-wrapper { margin: 0.5em; }` sets the space around the field.
- The demo sets no height, so the calendar takes the height of its container, and without one it is as high as its 24 hours. Limit it with the `height` option or with the height of its container: then the hours scroll inside it, and the header with the days stays in place.

## What this demo shows

- A desktop weekly scheduler where the same event data can be displayed in different timezones.
- **Header navigation** The month and year label in the top left opens date navigation. The blue previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day.
- **Timezone switcher** A custom dropdown on the right side of the header, after the navigation arrows, lets the user choose from 9 timezones: `America/Los Angeles`, `America/Chicago`, `America/New York`, `UTC`, `Europe/London`, `Europe/Berlin`, `Europe/Bucharest`, `Asia/Shanghai` and `Asia/Tokyo`. `UTC` is selected at the start.
- **Timezone behavior** Changing the selected timezone updates the event times and the current date and time in the weekly scheduler view. `Stakeholder mtg.`, stored as 07:00 to 09:00 UTC, is shown from 4 PM to 6 PM in `Asia/Tokyo`. An event can also move to another day.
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

- **Global scheduling** Apps that need to show the same events for users across multiple countries or regions.
- **Event planning** Event management, conference, webinar, or attendee-facing schedulers where local time presentation matters.
- **Distributed teams** Business calendars used by remote teams working across different timezones.
- **Timezone preview** Products that let users switch the scheduler display timezone on the fly from the UI or from external settings.
