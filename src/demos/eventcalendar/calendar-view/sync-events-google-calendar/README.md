To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/sync-events-google-calendar#).

## Demo description

The event calendar comes with third party calendar integration support through the integration plugin. This needs to be added to the download package or installed separately from a dedicated NPM package.

It includes everything you need to authenticate your users, get their Google calendars and provides functions for CRUD operations. It takes care of loading the events and converts them to the required format so that they can be displayed on the Mobiscroll calendar separately or mixed with other calendars and events.

Customizing the interaction, event workflows, whether the events are read-only is up to you. In this live demo, newly created events will land in the `primary calendar` of the authenticated user.

> **Warning:** This example uses the **integration plugin** to connect to and load events from Google Calendar and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Install the `@mobiscroll/calendar-integration` package and import `googleCalendarSync` from it.
- Call `googleCalendarSync.init({ apiKey: '<YOUR_GOOGLE_API_KEY>', clientId: '<YOUR_GOOGLE_CLIENT_ID>', onSignedIn, onSignedOut })` in a `useEffect`.
- Use `view: { calendar: { labels: true } }` with `exclusiveEndDates: true`. Load events on each page navigation: when a page is loading, store `viewStart` and `viewEnd` of the event argument as `startDate` and `endDate`, and debounce by 200 ms. Then, if there is an ID in `calendarIds`, call `googleCalendarSync.getEvents(calendarIds, startDate, endDate)`. It returns a Promise with the events, which replace the ones shown. Load the events in one function, also for the sign-in and the switches. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. A skipped answer doesn't turn the loading off either.
- Do this in `onPageLoading`. Keep the dates, the timer, `calendarIds` and the two numbers (of the last request, and of the sign-in below) in refs: the timer and the answers come later, and would read old values from state. Turn the loading on in the timer, not in the handler itself: the handler runs while the calendar renders, and React logs an error when a state is set then. Keep the events in state and pass them as `data`.
- Layout: a page wrapper with the class `mbsc-page`, with a left side panel (auth/calendar controls) and the calendar area on the right. In CSS, the wrapper has `position: relative; display: flex; height: 600px`, the panel `flex: 0 0 350px; height: 100%; overflow: auto`, and the calendar area `flex: 1 1 auto; border-left: 1px solid #ccc`. With `@media (max-width: 800px)` the wrapper gets `display: block; height: auto`.
- **Signed-out** panel: explanatory text + "Sign in with Google" button (calls `googleCalendarSync.signIn()`). It is white with the Google icon on the left.
- **Signed-in** panel: usage note, "Enable editing" switch, one switch per calendar with its `summary` as the label, and "Log out of my account" button (calls `googleCalendarSync.signOut()`). Each part is in a group with the class `mbsc-form-group-inset`.
- The wrapper is a `Page`, the switches are `Switch` components with `checked` and `onChange`. The calendars have the title "My Calendars".
- Keep `calendarData` (below) in state, with a `checked` value for each calendar too: `true` for the primary calendar, `false` for the others. Pass `calendarData[cal.id].checked` as `checked` to its switch. In `onChange`, which needs the ID of the calendar too, take the new value from `event.target.checked`, and set a changed copy of `calendarData`.
- In `onSignedIn`: call `googleCalendarSync.getCalendars()`, sort to put the primary calendar first (`primary: true`), build a `calendarData` map keyed by calendar ID with the name (`summary`) and the color (`backgroundColor`) of each calendar, set `calendarIds` to `[primaryCalendarId]`, then fetch events for the current view range. In `onSignedOut`: clear the events, `calendarIds`, `calendarData`, and the list of calendars, and turn the editing off (the switch and the four options below), because without an account there is no calendar for a new event. Turn the loading off too. The answers of requests that still run don't count any more: raise the number of the requests here too. For `getCalendars()`, a create, an update and a delete, give each sign-in a number, raise it at the sign-out too, and compare it with the number at the time of the request: when it has changed, skip the list of calendars, good or refused, and show nothing of a finished save. `isSignedIn()` isn't enough for this: another account can be signed in by then. A save that was refused still shows its error.
- Toggling a calendar adds its ID to `calendarIds` or removes it, and fires `googleCalendarSync.getEvents()` with all enabled calendars for the current range. Do this also when no calendar is left on: with an empty array `getEvents()` asks nothing of Google and returns a Promise with no events, and the late answer of an earlier request is skipped.
- Set `clickToCreate`, `dragToCreate`, `dragToMove` and `dragToResize` to `false` at the start, and all four to the value of the "Enable editing" switch when it changes.
- Keep the value of the switch in state, and pass it to the four options.
- Set `extendDefaultEvent` to a function that returns `{ color: calendarData[primaryCalendarId].color }`, to assign the primary calendar's color to newly created events.
- **Create**: if `googleCalendarSync.isSignedIn()` is true, call `googleCalendarSync.addEvent(primaryCalendarId, event)` with the `event` of the event argument. The Promise returns the saved event with its Google ID: give it the `color` of the new event, and show it in place of the new event. If the request fails, remove the new event.
- Do this in `onEventCreate`. Append the saved event to the events in state. The new event isn't in the state, so it is gone when `data` changes. After a failure, set a copy of the array for the same reason.
- **Update**: ask first, with the title "Are you sure you want to update this event?", the message "This action will affect your Google Calendar event." and `okText: 'Update'`. On confirm, call `googleCalendarSync.updateEvent(event.googleCalendarId, event)`. On cancel, or if the request fails, put the `oldEvent` of the event argument back.
- Do this in `onEventUpdate`: keep `args.event` and `args.oldEvent` in state and open a `Confirm`. Its `onClose` gets the answer, `true` or `false`. To put the old event back, replace the event with the same `id` in state.
- **Delete**: return `false` from the handler, so that the event stays until the user has confirmed. Ask with the title "Are you sure you want to delete this event?", the message "This action will remove the event from your Google Calendar as well." and `okText: 'Delete'`. On confirm, call `googleCalendarSync.deleteEvent(event.googleCalendarId, event)`, and remove the event when the Promise resolves.
- Do this in `onEventDelete`, with a second `Confirm`, and remove the event from the state.
- Show a toast on each success, with the name of the calendar from `calendarData`: `Event created in "..." calendar`, `Event updated on "..." calendar`, `Event deleted from "..." calendar`. Show one on each error too, with the message from `resp.error`, or from `resp.result.error.message` when there is no `resp.error`. When the user refuses the sign-in, the Promise of `signIn()` rejects with a string: that string is the message. The error can also be `undefined`: without a message show "An error occurred".
- Use a `Toast` with `isOpen`, `message` and `onClose`.
- Build the header with `renderHeader`: `CalendarNav` on the left, a CSS-animated loading spinner next to it, and `CalendarPrev`, `CalendarToday`, `CalendarNext` in a block on the right.
- In CSS, the block on the right of the header has `flex: 1 0 auto; display: flex; justify-content: flex-end`.
- The spinner is a 20 x 20 px element with `position: relative`. It holds twelve gray blades (`#8c8c8c`), each with `position: absolute; left: 44.5%; top: 37%; width: 10%; height: 25%; border-radius: 50%/20%`. The first blade has `transform: rotate(30deg) translate(0, -150%)`, and each next one is rotated by 30 degrees more: this puts them in a ring. All have the same `animation` of 1s, linear and infinite: the `opacity` goes from 0.85 to 0.25 in the first half, and stays at 0.25 in the second. The `animation-delay` is -1.66667s on the first blade, and a twelfth of a second more on each next one, up to -0.75s. The spinner has `visibility: hidden`.
- While events are loading, the calendar area gets the class `md-loading-events`, which makes the spinner visible, and stretches an empty element in the calendar area (`position: absolute; z-index: 2`, all four sides 0) over the calendar, so that the calendar can't be clicked. The calendar area itself has no `position` in the demo, so the element covers the whole page wrapper with its `position: relative`, the side panel too. Remove the class after an error too.

## What this demo shows

- Shows how Mobiscroll event calendar can load and display events from a signed-in Google Calendar account in a desktop month view.
- **Layout** The demo uses a full month calendar layout with a separate panel on the left for Google authentication, editing settings, and calendar selection. When the page is 800 pixels wide or narrower, the panel stands above the calendar.
- **Signed-out state** No events are loaded by default, and the side panel prompts the user to sign in with the text "Log into your Google account to view and edit your Google Calendar events" followed by a `Sign in with Google` button.
- **Authentication flow** Clicking the Google sign-in button opens a popup window of the browser where the user can authenticate with their Google account.
- **Signed-in state** After sign-in, the side panel changes to an authenticated state with guidance about editing events and syncing changes back to Google Calendar. The events of the primary calendar are loaded.
- **Editing toggle** The authenticated panel includes an `Enable editing` switch, which is off by default and controls whether event edits are allowed or not.
- **Event update** With editing enabled, moving or resizing an event opens a popup with the title `Are you sure you want to update this event?`, the message `This action will affect your Google Calendar event.`, and a `Cancel` and an `Update` button. `Cancel` closes the popup and puts the event back. `Update` keeps the change on the Mobiscroll calendar and syncs it back to the Google Calendar as well.
- **Event creation** With editing enabled, double-clicking a day or dragging across days creates an event with the title `New event` in the primary calendar. There is no confirmation.
- **Event deletion** With editing enabled, pressing Delete or Backspace on a selected event opens a popup with the title `Are you sure you want to delete this event?`, the message `This action will remove the event from your Google Calendar as well.`, and a `Cancel` and a `Delete` button.
- **Feedback** After each change, a toast appears at the bottom center of the page: `Event created in "[calendar name]" calendar`, `Event updated on "[calendar name]" calendar` or `Event deleted from "[calendar name]" calendar`.
- **Calendar list** The `My Calendars` section shows multiple calendar switches, such as the user's personal calendar and country-specific holiday calendars. Only the primary calendar is on after the sign-in.
- **Sign-out** The bottom of the side panel includes a `Log out of my account` button for disconnecting the Google Calendar account.
- **Event rendering** Once events are loaded, days with events display event labels inside the month cells.
- **Event styling** Event labels have the color of their calendar, or the color that was given to the event in Google Calendar. All-day events are filled bars, timed events have a small colored strip on the left.
- **Event interaction** Hovering over or selecting an event label highlights it. If event editing is enabled this action shows resize handles on both sides, indicating that the event can be resized by clicking and dragging.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Header navigation** The calendar header shows the current month and year on the left, and blue month navigation arrows with a `Today` button between them on the right. A loading spinner turns next to the month and year while events are loading.
- **Swipe navigation** When event editing is disabled, the displayed month can also be changed by dragging the calendar left or right.

## Best for

- **Personal scheduling interfaces** Building calendar views where users need to browse and manage their own events from an existing Google Calendar.
- **Calendar overlay experiences** Letting users toggle multiple Google calendars, such as personal and holiday calendars, within the same event calendar.
