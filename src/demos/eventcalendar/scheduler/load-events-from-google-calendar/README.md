To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/load-events-from-google-calendar#).

## Demo description

Event data can be loaded from remote sources, like public google calendars.
Through the integration plugin
you can easily show events that are available in a public calendar.
The integration plugin needs to be added to the download package or installed separately from a dedicated NPM package.

You will just need the `CALENDAR_ID` and an `apiKey` from google and you should be ready to roll.

Public calendars are read-only. If you are interested in syncing private google calendars with read/write/delete access, [check out this example](https://demo.mobiscroll.com/react/scheduler/sync-events-google-calendar#).

> **Warning:** This example uses the **integration plugin**
to connect to and load events from Google Calendar and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Import `googleCalendarSync` from `@mobiscroll/calendar-integration` (a separately installed package). Define a single `CALENDAR_ID` constant — one public Google Calendar, here `theacidmedia.net_8l6v679q5j2f7q8lpmcjr4mm3k@group.calendar.google.com`. No user sign-in required; access is via API key only. Set `exclusiveEndDates: true`. The calendar is read-only (no `clickToCreate`/`dragToCreate`).
- Default view: `view: { scheduler: { type: 'week' } }`. A segmented view switcher in the header lets the user pick between four values of the `view` option:
  - `'month'` → `{ calendar: { labels: true } }`
  - `'week'` → `{ scheduler: { type: 'week' } }`
  - `'day'` → `{ scheduler: { type: 'day' } }`
  - `'agenda'` → `{ calendar: { type: 'week' }, agenda: { type: 'week' } }`
- Keep two things in state: the selected value of the switcher (`'week'` at the start) and the view object passed to `view`. Set both in the `onChange` handler of the switcher.
- Call `googleCalendarSync.init({ apiKey, onInit: loadEvents })` once the page or component is ready. `onInit` fires when the integration is ready.
- **`loadEvents`**: calls `googleCalendarSync.getEvents(CALENDAR_ID, firstDay, lastDay)` and replaces all events on success. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. Otherwise the late events of an earlier page would replace those of the page in view. A skipped answer doesn't turn the loading off either. On failure show the message of the error in a toast: when the error is a string, show it. Otherwise it is in `error.error`, or in `error.result.error.message` when there is no `error.error`. Without a message show "An error occurred".
- Keep `firstDay`, `lastDay` and the number of the last request in refs (`useRef`) and the events in state, passed to `data`. Show the error with the `Toast` component.
- In `loadEvents`, turn the loading on inside a `setTimeout`, and call `getEvents()` in it too: `onPageLoading` fires while the calendar renders, and React logs an error when a state is set then. With the request outside of the `setTimeout`, one that fails at once would turn the loading off before it is turned on, and the spinner would stay.
- **`onPageLoading`**: sets `firstDay` and `lastDay` and calls `loadEvents()`. It gets the visible range as `args.viewStart` and `args.viewEnd`.
- For the `'month'` view use `args.viewStart`/`args.viewEnd` directly. For all other views, pre-load 7 more days on both sides: `firstDay = start − 7 days`, `lastDay = end + 7 days`.
- **Custom header** (`renderHeader`), from left to right: `CalendarNav`, the spinner, a `SegmentedGroup` with four `Segmented` items (Month/Week/Day/Agenda), then `CalendarPrev`, `CalendarToday`, `CalendarNext`.
- CSS of the header: the wrapper of the view switcher has `flex: 1 0 auto`, so it takes the free space, and the segmented group in it (`.mbsc-segmented`) has `max-width: 300px; margin: 0 auto`, so it stands in the center. In the Material and Windows themes the parts are put into another order with `order`: Material shows previous, next, month and year, switcher, today; Windows shows month and year, previous, next, switcher, today.
- CSS of the spinner: a box of 20px × 20px with `position: relative; visibility: hidden` and 12 blade divs in it. Put a class on the calendar while `getEvents` runs, and make the box visible with it. Each blade has `position: absolute; left: 44.5%; top: 37%; width: 10%; height: 25%; background-color: #8c8c8c; border-radius: 50%/20%`, is turned 30 degrees further than the one before (`transform: rotate(30deg) translate(0, -150%)`, then 60, 90, up to 360), and fades from `opacity: 0.85` to `0.25` in an endless animation of 1 second, started 1/12 second later than the one before.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Custom header** The current month and year are shown on the left side of the header. Clicking them opens date navigation.
- **Loading spinner** A small gray spinner is visible in the header, next to the month and year, while the events are loading.
- **View switching** A segmented control in the center lets users switch between `Month`, `Week`, `Day`, and `Agenda` views, with `Week` selected by default.
- **Secondary navigation** Blue previous and next arrow buttons are shown on the right side of the header with a `Today` button between them.
- **Week view** The fixed strip below the header displays the days of the selected week, with the current date highlighted by a blue circle.
- **All-day events** All-day events appear in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected week.
- **Timed events** Timed events are displayed in the weekly scheduler grid as light blue cards with a blue stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue current-time line appears across the time grid, with a small blue dot marking the current date.
- **Event selection** Clicking an event selects and highlights it.
- **Read-only behavior** The events come from a public calendar. They can be browsed, but not created, moved, resized or deleted.
- **Monthly calendar view** Selecting the `Month` option from the segmented control switches the layout to a monthly calendar view. This shows a desktop month view event calendar with a full monthly grid and event labels inside the day cells.
- **Daily scheduler view** Selecting the `Day` option from the segmented control switches the layout to a daily scheduler view. This shows the days of the week at the top, an all-day section for all-day events, and a 24-hour time grid for one day for timed events.
- **Weekly agenda view** Selecting the `Agenda` option from the segmented control switches the layout to a weekly agenda view. This shows the days of the week at the top, and below the events listed in weekly agenda.

## Best for

- **Google Calendar overlays** Showing events from public Google Calendars inside a Mobiscroll scheduler.
- **Read-only event publishing** Sharing team, organization, or community calendars where visitors need to browse events but not edit them.
