To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/load-events-from-google-calendar#).

## Demo description

Event data can be loaded from remote sources, like public google calendars.
Through the integration plugin
you can easily show events that are available in a public calendar.
The integration plugin needs to be added to the download package or installed separately from a dedicated NPM package.

You will just need the `CALENDAR_ID` and an `apiKey` from google and you should be ready to roll.

Public calendars are read-only. If you are interested in syncing private google calendars with read/write/delete access, [check out this example](https://demo.mobiscroll.com/react/eventcalendar/sync-events-google-calendar#).

> **Warning:** This example uses the **integration plugin**
to connect to and load events from Google Calendar and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Import `googleCalendarSync` from `@mobiscroll/calendar-integration` (a separately installed package). Define a single `CALENDAR_ID` constant — one public Google Calendar. No user sign-in required; access is via API key only. Set `exclusiveEndDates: true`, because Google Calendar uses exclusive end dates. The calendar is read-only (no `clickToCreate`/`dragToCreate`).
- Default view: `view: { calendar: { labels: true } }`. A segmented control in the header lets the user pick between four views (Month / Week / Day / Agenda). When it changes, set another `view`: month → `{ calendar: { labels: true } }`, week → `{ scheduler: { type: 'week' } }`, day → `{ scheduler: { type: 'day' } }`, agenda → `{ calendar: { type: 'week' }, agenda: { type: 'week' } }`.
- Keep the name of the chosen view and the `view` object in state. Pass the name as `value` to the `SegmentedGroup`, and set both in its `onChange` from `event.target.value`.
- Call `googleCalendarSync.init({ apiKey: '<YOUR_GOOGLE_API_KEY>', onInit: loadEvents })` in a `useEffect`. `onInit` fires when the integration is ready, and loads the first events.
- **`loadEvents`**: calls `googleCalendarSync.getEvents(CALENDAR_ID, firstDay, lastDay)`, which returns a Promise, and replaces the events on success. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. Otherwise the late events of an earlier page would replace those of the page in view. A skipped answer doesn't turn the loading off either. On an error, it shows a toast with the message: when the error is a string, show it. Otherwise it is in `resp.error`, or in `resp.result.error.message` when there is no `resp.error`. Without a message show "An error occurred".
- Keep the events in state and pass them as `data`. Show the error in a `Toast`.
- **Page loading**: each time a page is loading, set `firstDay` and `lastDay` and call `loadEvents()`. For the month view use `viewStart` and `viewEnd` of the event argument directly. For all other views, pre-load ±7 days: `firstDay` is `viewStart` − 7 days, `lastDay` is `viewEnd` + 7 days.
- Do this in `onPageLoading`, and keep the two dates and the number of the last request in refs. In `loadEvents()`, turn the loading on inside a `setTimeout`, and call `getEvents()` in it too: `onPageLoading` fires while the calendar renders, and React logs an error when a state is set then. With the request outside of the `setTimeout`, one that fails at once would turn the loading off before it is turned on, and the spinner would stay.
- **Custom header**: a function passed as `renderHeader` returns, from left to right, `CalendarNav`, the spinner (visible while loading), the `SegmentedGroup`, `CalendarPrev`, `CalendarToday`, `CalendarNext`.
- In CSS, let the element around the segmented control take the space between the two sides with `flex: 1 0 auto`, and center the control with `max-width: 300px; margin: 0 auto` on its `.mbsc-segmented` element.
- Two themes place the controls in another order in the demo, with the CSS property `order`. Material: previous, next, month and year, segmented control, today. Windows: month and year, previous, next, segmented control, today. In each theme these five get `order: 1` to `order: 5`, as listed.
- The spinner has no `order`, so in these two themes it stands first, at the left edge.
- The spinner is a 20 x 20 px element with `position: relative`. It holds twelve gray blades (`#8c8c8c`), each with `position: absolute; left: 44.5%; top: 37%; width: 10%; height: 25%; border-radius: 50%/20%`. The first blade has `transform: rotate(30deg) translate(0, -150%)`, and each next one is rotated by 30 degrees more: this puts them in a ring. All have the same `animation` of 1s, linear and infinite: the `opacity` goes from 0.85 to 0.25 in the first half, and stays at 0.25 in the second. The `animation-delay` is -1.66667s on the first blade, and a twelfth of a second more on each next one, up to -0.75s. The spinner has `visibility: hidden`. While the events are loading, the calendar gets the class `md-loading-events`, and `.md-loading-events .md-spinner { visibility: visible }` shows it.
- Set the class of the calendar with `className`.

## What this demo shows

- A desktop month-view event calendar with event labels loaded from a public Google Calendar.
- **Custom header** The current month and year are shown on the left side of the header. A loading spinner turns next to them while the events are loading.
- **View switching** A segmented control in the center lets users switch between `Month`, `Week`, `Day`, and `Agenda` views, with `Month` selected by default.
- **Secondary navigation** Blue previous and next arrow buttons are shown on the right side of the header with a `Today` button between them.
- **Month view** Days with events display event labels inside the month grid cells.
- **Event selection** Hovering over or clicking an event label highlights the selected event.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Swipe navigation** The calendar supports changing months by clicking and dragging the view left or right.
- **Weekly scheduler view** Selecting the `Week` option from the segmented control switches the layout to a weekly scheduler view. This shows the days of the week at the top, an all-day section for all-day events, and a 24-hour time grid for each day of the week for timed events.
- **Daily scheduler view** Selecting the `Day` option from the segmented control switches the layout to a daily scheduler view. This shows the days of the week at the top, an all-day section for all-day events, and a 24-hour time grid for one day for timed events.
- **Scheduler view** The current time is marked with a blue line in the time grid.
- **Scheduler view** The time grid can be scrolled vertically with the mouse wheel while the header stays sticky.
- **Weekly agenda view** Selecting the `Agenda` option from the segmented control switches the layout to a weekly agenda view. This shows the days of the week at the top, and below the events of the week in a list, grouped by date.
- **Errors** When the events can't be loaded, a toast shows the error message.

## Best for

- **Google Calendar overlays** Showing events from public Google Calendars inside a Mobiscroll month-view calendar.
- **Read-only event publishing** Sharing team, organization, or community calendars where visitors need to browse events but not edit them.
