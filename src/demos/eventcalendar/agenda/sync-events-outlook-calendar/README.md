To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/sync-events-outlook-calendar#).

## Demo description

The event calendar comes with third party calendar integration support through the integration plugin. This needs to be added to the download package or installed separately from a dedicated NPM package.

It includes everything you need to authenticate your users, get their Outlook calendars and provides functions for CRUD operations. It takes care of loading the events and converts them to the required format so that they can be displayed on the Mobiscroll calendar separately or mixed with other calendars and events.

Customizing the interaction, event workflows, whether the events are read-only is up to you. This live demo only reads the events. To write changes back, use the `addEvent`, `updateEvent` and `deleteEvent` methods of the plugin.

> **Warning:** This example uses the **integration plugin** to connect to and load events from Outlook Calendars and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- This demo is built like `sync-events-google-calendar`, with these Outlook-specific differences: `init()` takes a `redirectUri` in place of an `apiKey`, a calendar has a `name` (not `summary`) and `isDefaultCalendar` (not `primary`), and turning a calendar off takes its events out without a new request. All steps are below.
- Install the `@mobiscroll/calendar-integration` package and import `outlookCalendarSync` from it. Use `view: { agenda: { type: 'month' } }` with `exclusiveEndDates: true`.
- Call `outlookCalendarSync.init({ clientId: '<YOUR_OUTLOOK_CLIENT_ID>', redirectUri: '<YOUR_OUTLOOK_REDIRECT_URI>', onSignedIn, onSignedOut })` in a `useEffect`.
- In `onSignedIn`: call `outlookCalendarSync.getCalendars()`. Sort the calendars so that the one with `isDefaultCalendar: true` is the first. Initialize `calendarIds` with all IDs (all enabled by default), then call `outlookCalendarSync.getEvents(calendarIds, startDate, endDate)`, which returns a Promise with the events. In `onSignedOut`: clear calendars, IDs, and events, turn the loading off, and close the popup. The answers of requests that still run don't count any more: raise the number of the requests (below) here too. For `getCalendars()`, give each sign-in a number, raise it at the sign-out too, and skip an answer, good or refused, when the number has changed since the request.
- When a page is loading, store `viewStart` and `viewEnd` of the event argument as `startDate` and `endDate`, and debounce by 200ms. Then, if there is an ID in `calendarIds`, load the events of all enabled calendars and replace the events array. Load the events in one function, also for the sign-in and the switches. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. A skipped answer doesn't turn the loading off either. Call `getEvents()` inside a Promise, `Promise.resolve().then(() => outlookCalendarSync.getEvents(calendarIds, startDate, endDate))`: with more than nine calendars on, it throws an error at once instead of returning a rejected Promise, and the error must reach the same `catch()`, which shows the message and turns the loading off.
- Do this in `onPageLoading`, and set the state that is passed as `data` when the events arrive. Keep the dates, the timer, `calendarIds` and the two numbers (of the last request, and of the sign-in above) in refs: the timer and the answers come later, and would read old values from state.
- Toggling a calendar **on**: add its ID to `calendarIds`, fetch the events of all enabled calendars — `outlookCalendarSync.getEvents(calendarIds, startDate, endDate)` — and replace the events array. Toggling **off**: remove its ID, and filter the events array by `event.outlookCalendarId !== calendarId` (no re-fetch needed). When an answer comes, keep only the events of the calendars that are still on: one may have been switched off while it was loading.
- Build a custom header with `renderHeader`. From left to right: `CalendarNav`, the loading spinner, a right-aligned block with two `Button` components, `CalendarPrev`, `CalendarNext`. The first button is "Sync my Outlook calendars" before the login (it calls `outlookCalendarSync.signIn()`), and "My Calendars" after it (it opens the popup with the calendar list). The second is "Today".
- The "Today" button sets the state that is passed as `selectedDate` to `new Date()`. Set the same state in `onSelectedDateChange` from `args.date`.
- The right-aligned block of the header has the classes `mbsc-flex mbsc-flex-1-0 mbsc-justify-content-end`.
- Show the calendar list in a popup anchored to the "My Calendars" button: `display: 'anchored'`, `contentPadding: false`, `scrollLock: false`, `showOverlay: false`, `touchUi: false`, `width: 400`. It holds two groups (`mbsc-form-group-inset`): a title and one switch for each calendar, with its `name` as the label, and a full-width sign-out button (`mbsc-button-block`), which calls `outlookCalendarSync.signOut()`.
- Use a `Popup` with `isOpen` and `onClose`, and pass a state as `anchor`. The "My Calendars" button is on the page only after the login, so read its element when it is clicked: set the state to `buttonRef.current.nativeElement`, then open the popup. The title is "My Calendars", the calendars are `Switch` components with `checked` and `onChange`, and the last button is "Sign out of my account".
- Keep the on/off values of the switches in state, in an object keyed by the calendar ID: `calendarData[cal.id].checked`, `true` for each calendar after the sign-in. In `onChange`, which needs the ID of the calendar too, take the new value from `event.target.checked`, and set a changed copy of the object.
- Show API errors in a `Toast`. The message is in `resp.message`.
- The loading spinner is an empty `div`, styled in CSS: 32 x 32 px with `box-sizing: border-box`, `border: 4px solid #8c8c8c`, `border-bottom-color: transparent`, `border-radius: 50%`, and an `animation` that rotates it by 360 degrees in 1s, linear and infinite. It has `visibility: hidden`, and is `visible` only while events are loading. Hide it after an error too.

## What this demo shows

- Shows a monthly agenda view with events listed and grouped by date.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between months and jump back to the current date.
- **Signed-out state** No events are loaded by default. The `Sync my Outlook calendars` button in the header prompts the user to sign in to Outlook Calendar.
- **Authentication flow** Clicking the Outlook sign-in button opens a popup window of the browser where the user can authenticate with their Outlook account.
- **Signed-in state** After sign-in, the header button changes to `My Calendars`. A round loading spinner turns next to the month and year while the events are loading.
- **Calendar list** The `My Calendars` popup opens at the button and shows a switch for each calendar, such as the user's personal calendar and country-specific holiday calendars. All of them are on after the sign-in. Turning a switch off removes the events of that calendar from the list, and turning it on brings them back.
- **Sign-out** The bottom of the popup includes a `Sign out of my account` button for disconnecting the Outlook Calendar account.
- **Agenda list** The area below the header lists events for the selected month. Events in the agenda are grouped by date.
- **Sticky day headers** As the agenda scrolls vertically, each day stays visible with a sticky date header while its events appear underneath.
- **Events** Events appear as agenda cards with a colored strip on the left and the event title next to it. Start and end times are stacked on the right side of timed events. All-day events show the all-day label on the right.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Errors** When something fails at Outlook, a toast shows the error message.

## Best for

- **Personal calendars in an agenda** Building agenda views where users can browse events from their own Outlook Calendar.
- **Calendar visibility controls** Letting users toggle individual Outlook calendars on or off inside the same agenda view.
- **Read-only display** Listing the events of the connected calendars without a way to edit them: this demo only reads from Outlook Calendar.
