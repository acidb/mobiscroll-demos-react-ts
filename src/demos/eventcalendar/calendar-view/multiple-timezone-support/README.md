To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/multiple-timezone-support#).

## Demo description

If the context requires users being able to change the timezone on the fly, you can add a custom dropdown with the desired timezones to the event calendar header. This can be of course placed externally to the calendar as well, eg. setting page.

Set the timezone of the incoming data through the `dataTimezone` - eg. `'utc'`,  and set the display timezone through the `displayTimezone` - eg. `'America/Los_Angeles'`

## Implementation instructions

- Any `dataTimezone` or `displayTimezone` value other than `'local'` needs a timezone plugin. This demo uses Day.js: import `dayjs`, `dayjs/plugin/utc` and `dayjs/plugin/timezone`, and call `dayjs.extend(utc)` and `dayjs.extend(timezone)` once, before the calendar is created.
- Import `dayjsTimezone` from the Mobiscroll package, and set `dayjsTimezone.dayjs = dayjs`. This is required: Mobiscroll does not bundle Day.js and needs the reference. Pass `dayjsTimezone` to the `timezonePlugin` option. With Luxon or moment-timezone, use the `luxonTimezone` adapter (`luxonTimezone.luxon = luxon`) or the `momentTimezone` adapter (`momentTimezone.moment = moment`) instead.
- Set `view: { calendar: { labels: true } }` to display a month grid with inline event labels. When the events of a day do not all fit, a label such as `2 more` opens a popover with all events of the day.
- Pass 7 events to the `data` option, each with `start`, `end` and `title`. Calculate the dates from the current date, one event for each day from two days ago to four days from now. The times in UTC: `Stakeholder mtg.` two days ago 07:00 to 09:00, `Wrapup mtg.` yesterday 18:00 to 19:30, `Business of Software Conference` today 14:00 to 18:00, `Product Team mtg.` tomorrow 20:00 to 21:50, `Decision Making mtg.` 13:00 to 15:00, `Quick mtg. with Martin` 13:00 to 14:00 and `Team-Building` 12:00 to 16:00 on the next days. Write `start` and `end` as ISO 8601 strings without an offset.
- Give the events different colors with `color`: `Stakeholder mtg.` `#408cff`, `Wrapup mtg.` `#ecbc72`, `Business of Software Conference` `#ff6d42`, `Product Team mtg.` `#913aa7`, `Decision Making mtg.` `#5bb7c5` and `Quick mtg. with Martin` `#fd002f`.
- `Team-Building` has the color `#50b166`.
- Set `dragToCreate`, `dragToMove` and `dragToResize` to `true`, so that users can create events by dragging, move them and change their length. `dragToCreate` also allows deleting the selected event with the Delete or Backspace key, unless `eventDelete: false` is set.
- Set `dataTimezone: 'utc'`, so that the calendar reads all event dates as UTC. `displayTimezone` starts at `'utc'` and follows the dropdown in the header.
- Keep the selected timezone in state, with `'utc'` as its first value, and pass it to `displayTimezone`.
- The dropdown has 9 options, each with a text and a value. The value is the IANA name of the timezone: `'America/Los_Angeles'`, `'America/Chicago'`, `'America/New_York'`, `'utc'`, `'Europe/London'`, `'Europe/Berlin'`, `'Europe/Bucharest'`, `'Asia/Shanghai'`, `'Asia/Tokyo'`. The text is the same name with a space in place of the underscore, and `UTC` for `'utc'`.
- Render the header with `renderHeader`, a function that returns `CalendarNav` and, after it, a `div` with the class `md-timezone-header` that holds `CalendarPrev`, `CalendarToday`, `CalendarNext` and the `Select`. When the function is wrapped in `useCallback`, the selected timezone belongs to its dependencies.
- Configure the `Select` with `inputStyle="box"`, `touchUi={false}` and `display="anchored"`. Pass the options as an array of `{ text, value }` objects to `data` and the state to `value`, and set the state to `ev.value` in `onChange`.
- CSS: `.md-timezone-header { display: flex; align-items: center; margin-left: auto; }` puts the arrows and the dropdown in one line on the right side of the header, and `.md-timezone-header .mbsc-textfield-wrapper { margin: 0.5em; }` sets the space around the field.

## What this demo shows

- A monthly event calendar view where the same event data can be displayed in different timezones.
- **Month grid** Day cells display events as labels with a colored marker on the left, the event title, and the event start time at the end of the label. The label of an event that reaches over two days spans both cells, and shows the end time there instead, after the word `end`.
- **Event interaction** Hovering or selecting an event highlights it and shows resize handles on both sides. The label can be dragged to another day.
- **Event creation** Clicking and dragging on the day cells creates a new event. The Delete or Backspace key deletes the selected event.
- **Day hover state** Hovering over a day cell highlights the day number in the top-right corner with a gray background.
- **Day selection** Clicking the empty area of a day cell selects the day and highlights the day number with a blue background.
- **Header navigation** The header shows the current month and year on the left: the label opens date navigation. On the right side, there are the previous and next arrow buttons for changing months, and a Today button for returning to the current date.
- **Timezone switcher** A custom dropdown on the right side of the header, after the navigation arrows, lets the user choose from 9 timezones: `America/Los Angeles`, `America/Chicago`, `America/New York`, `UTC`, `Europe/London`, `Europe/Berlin`, `Europe/Bucharest`, `Asia/Shanghai` and `Asia/Tokyo`. `UTC` is selected at the start.
- **Timezone behavior** Changing the selected timezone updates the visible event times in the month view. `Stakeholder mtg.`, stored as 07:00 to 09:00 UTC, starts at 4 PM in `Asia/Tokyo`. An event can also move to another day, or reach over two days: `Business of Software Conference`, stored as 14:00 to 18:00 UTC, has a label over two days there.

## Best for

- **Global scheduling** Apps that need to show the same events for users across multiple countries or regions.
- **Event planning** Event management, conference, webinar, or attendee-facing calendars where local time presentation matters.
- **Distributed teams** Business calendars used by remote teams working across different timezones.
- **Timezone preview** Products that let users switch the calendar display timezone on the fly from the UI or from external settings.
