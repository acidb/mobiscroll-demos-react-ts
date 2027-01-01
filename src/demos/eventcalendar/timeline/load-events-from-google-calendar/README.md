To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/load-events-from-google-calendar#).

## Demo description

Event data can be loaded from remote sources, like public google calendars.
Through the integration plugin
you can easily show events that are available in a public calendar.
The integration plugin needs to be added to the download package or installed separately from a dedicated NPM package.

You will just need the IDs of the calendars and an `apiKey` from google and you should be ready to roll.

In this example you can see how multiple public holiday calendars are loaded as separate resources into the timeline.

Public calendars are read-only. If you are interested in syncing private google calendars with read/write/delete access, [check out this example](https://demo.mobiscroll.com/react/timeline/sync-events-google-calendar#).

> **Warning:** This example uses the **integration plugin**
to connect to and load events from Google Calendar and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Use `view: { timeline: { type: 'month', eventDisplay: 'fill' } }` — a monthly view where events fill the width of their date cell.
- Set `clickToCreate: false`, `dragToCreate: false`, `exclusiveEndDates: true` — the calendar is read-only.
- No user sign-in required. Public Google Calendars are accessed with an API key only.
- Import `googleCalendarSync` from `@mobiscroll/calendar-integration` (a separately installed package).

- Define 7 public Google Calendar holiday feeds as the resources array. Each entry has `id` (the Google Calendar ID), `name`, and `color`:

  | name | id | color |
  |---|---|---|
  | Holidays in France | `en.french#holiday@group.v.calendar.google.com` | `#D81B60` |
  | Holidays in Germany | `en.german#holiday@group.v.calendar.google.com` | `#F4511E` |
  | Holidays in Hungary | `en.hungarian#holiday@group.v.calendar.google.com` | `#AD1457` |
  | Holidays in India | `en.indian#holiday@group.v.calendar.google.com` | `#E4C441` |
  | Holidays in Romania | `en.romanian#holiday@group.v.calendar.google.com` | `#0B8043` |
  | Holidays in United Kingdom | `en.uk#holiday@group.v.calendar.google.com` | `#3F51B5` |
  | Holidays in United States | `en.usa#holiday@group.v.calendar.google.com` | `#8E24AA` |

  Pass this array as both `resources` on the calendar and the source for `calendarIds` (extracted with `.map(cal => cal.id)`).

- Call `googleCalendarSync.init()` once the page or component is ready, with:
  - `apiKey` — your Google API key (no `clientId` or `redirectUri` needed for public calendars)
  - `onInit` — callback fired when the integration is ready; call `loadEvents()` from here
- **`loadEvents`**: call `googleCalendarSync.getEvents(calendarIds, firstDay, lastDay)`. On success, set the row of each returned event: `event.resource = event.googleCalendarId`, then replace all events. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. Otherwise the late events of an earlier page would replace those of the page in view. On failure show the message of the error in a toast: when the error is a string, show it. Otherwise it is in `error.error`, or in `error.result.error.message` when there is no `error.error`. Without a message show "An error occurred".
- Keep the events in state, passed to `data`, and `firstDay`, `lastDay` and the number of the last request in refs (`useRef`). Show the error with the `Toast` component.
- **`onPageLoading`**: uses `args.firstDay` / `args.lastDay` (the range of the displayed month) as `start` and `end`, sets the date variables below, then calls `loadEvents()`.
- Pre-load one extra month in each direction to avoid visible loading gaps on navigation:
  ```js
  firstDay = new Date(start.getFullYear(), start.getMonth() - 1, start.getDate())
  lastDay  = new Date(end.getFullYear(),   end.getMonth() + 1,   end.getDate())
  ```
- CSS: give the calendar a class of its own, such as `md-google-calendar`, and set `.md-google-calendar .mbsc-timeline-day { min-width: 150px; }`, so the days are wide enough for the names of the holidays and the month scrolls sideways.

## What this demo shows

- A desktop monthly timeline that loads events from multiple public Google Calendars.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between months and the Today button returns to the current date.
- **Month timeline** Days are arranged horizontally across the selected month, each at least 150px wide, with the current date highlighted.
- **Resources** Public Google holiday calendars are shown as separate resource rows on the left.
- **Holiday calendars** The demo includes the public holiday calendars of seven countries: France, Germany, Hungary, India, Romania, the United Kingdom and the United States.
- **Event labels** Holidays appear as colored labels with the event title, in the color of their calendar.
- **Date positioning** Events are placed in the row of their assigned Google Calendar resource and cover the full cells of their days.
- **Read-only behavior** Public Google Calendar events can be browsed in the timeline but are not edited in this demo.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through dates and resources.

## Best for

- **Public Google Calendar overlays** Showing events from public Google Calendars inside a Mobiscroll timeline.
- **Holiday calendar timelines** Comparing public holidays across countries in separate resource rows.
- **Read-only event publishing** Sharing organization, team, or community calendars where users need to browse events without editing them.
- **External calendar data** Loading remote calendar events into Mobiscroll by using Google Calendar IDs and an API key.
