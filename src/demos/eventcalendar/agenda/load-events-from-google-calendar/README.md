To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/load-events-from-google-calendar#).

## Demo description

Event data can be loaded from remote sources, like public google calendars.
Through the integration plugin
you can easily show events that are available in a public calendar.
The integration plugin needs to be added to the download package or installed separately from a dedicated NPM package.

You will just need the `CALENDAR_ID` and an `apiKey` from google and you should be ready to roll.

Public calendars are read-only. If you are interested in syncing private google calendars with read/write/delete access, [check out this example](https://demo.mobiscroll.com/react/eventcalendar/sync-events-google-calendar#).

> **Warning:** This example uses the **integration plugin** to connect to and load events from Google Calendar and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Install the `@mobiscroll/calendar-integration` package and import `googleCalendarSync` from it. A public calendar needs an API key, but no sign-in. Provide a `CALENDAR_ID` (the public Google Calendar ID).
- Call `googleCalendarSync.init({ apiKey: '<YOUR_GOOGLE_API_KEY>', onInit: loadEvents })` in a `useEffect`. `onInit` is called when the Google API is ready, and loads the first events.
- Set `exclusiveEndDates: true` on the Eventcalendar — Google Calendar uses exclusive end dates.
- Start with `view: { calendar: { type: 'week' }, agenda: { type: 'week' } }`. The view is switchable with a segmented control (Month / Week / Day / Agenda) in the custom header. When it changes, set another `view`: week → `{ scheduler: { type: 'week' } }`, day → `{ scheduler: { type: 'day' } }`, agenda → `{ calendar: { type: 'week' }, agenda: { type: 'week' } }`.
- For month, set `{ calendar: { type: 'month' } }`. The events are shown as labels in the days by default.
- Keep the name of the chosen view and the `view` object in state. Pass the name as `value` to the `SegmentedGroup`, and set both in its `onChange` from `event.target.value`.
- Load the events on every page change. The event argument of the page loading has the range in `viewStart` and `viewEnd`. For the month view use it as it is. For the other views, extend the range by 7 days on both sides, to pre-load the previous and next pages. Keep the two dates as `firstDay` and `lastDay`: `loadEvents()` uses them too.
- In `loadEvents()`, call `googleCalendarSync.getEvents(CALENDAR_ID, firstDay, lastDay)` — it returns a Promise. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. Otherwise the late events of an earlier page would replace those of the page in view. A skipped answer doesn't turn the loading off either. The message for the toast: when the error is a string, show it. Otherwise it is in `resp.error`, or in `resp.result.error.message` when there is no `resp.error`. Without a message show "An error occurred".
- Set the dates in `onPageLoading` and call `loadEvents()` there. Keep the dates and the number of the last request in refs. In `loadEvents()`, turn the loading on inside a `setTimeout`, and call `getEvents()` in it too: `onPageLoading` fires while the calendar renders, and React logs an error when a state is set then. With the request outside of the `setTimeout`, one that fails at once would turn the loading off before it is turned on, and the spinner would stay. On resolve, set the state that is passed as `data`. On reject, open a `Toast` with the message.
- Build the custom header with `renderHeader`. From left to right: `CalendarNav`, the loading spinner, the `SegmentedGroup`, `CalendarPrev`, `CalendarToday`, `CalendarNext`.
- The loading spinner is an empty `div`, styled in CSS: 32 x 32 px with `box-sizing: border-box`, `border: 4px solid #8c8c8c`, `border-bottom-color: transparent`, `border-radius: 50%`, and an `animation` that rotates it by 360 degrees in 1s, linear and infinite. It has `visibility: hidden`, and is `visible` only while the Promise is pending.
- In CSS, give the month and year a fixed `width: 200px`. Put the segmented control into an element with the class `mbsc-flex-1-0`, which takes the space between the spinner and the arrows, and center it there with `max-width: 300px; margin: 0 auto` on its `.mbsc-segmented` element.
- Two themes place the controls in another order in the demo, with the CSS property `order`. Material: previous, next, month and year, segmented control, today. Windows: month and year, previous, next, segmented control, today. In each theme these five get `order: 1` to `order: 5`, as listed. The loading spinner has no `order`, so in both themes it stands first, at the left edge.

## What this demo shows

- Shows a weekly agenda view with events listed and grouped by date.
- **Custom header** The current month and year are shown on the left side of the header. A round loading spinner turns next to them while the events are loading.
- **View switching** A segmented control in the center lets users switch between `Month`, `Week`, `Day`, and `Agenda` views, with `Agenda` selected by default.
- **Secondary navigation** Blue previous and next arrow buttons are shown on the right side of the header with a `Today` button between them.
- **Week view** A week calendar is displayed at the top of the view.
- **Week navigation** The week strip can be changed by clicking and dragging left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is highlighted by default.
- **Event markers** Days with events show a small dot marker inside the day cell.
- **Agenda list** The area below the calendar lists the events of the whole week, grouped by date. Days without events are left out of the list.
- **Date selection** Selecting a day in the week calendar keeps the events of the whole week in the agenda. When the list is long enough to scroll, it scrolls to that date.
- **Events** Events appear as agenda cards with a colored strip on the left and the event title next to it. Start and end times are stacked on the right side of timed events. All-day events show the all-day label on the right.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Weekly scheduler view** Selecting the `Week` option from the segmented control switches the layout to a weekly scheduler view. This shows the days of the week at the top, an all-day section for all-day events, and a 24-hour time grid for each day of the week for timed events.
- **Daily scheduler view** Selecting the `Day` option from the segmented control switches the layout to a daily scheduler view. This shows the days of the week at the top, an all-day section for all-day events, and a 24-hour time grid for one day for timed events.
- **Scheduler view** The current time is marked with a blue line in the time grid.
- **Scheduler view** The time grid can be scrolled vertically with the mouse wheel while the header stays sticky.
- **Monthly calendar view** Selecting the `Month` option from the segmented control switches the layout to a monthly calendar view. Days with events display event labels inside the month grid cells.
- **Errors** When the events can't be loaded, a toast shows the error message.

## Best for

- **Google Calendar overlays** Showing events from public Google Calendars inside an agenda view.
- **Read-only event publishing** Sharing team, organization, or community calendars where visitors need to browse events but not edit them.
