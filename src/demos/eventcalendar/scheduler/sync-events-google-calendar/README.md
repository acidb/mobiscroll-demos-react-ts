To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/sync-events-google-calendar#).

## Demo description

The event calendar comes with third party calendar integration support through the integration plugin. This needs to be added to the download package or installed separately from a dedicated NPM package.

It includes everything you need to authenticate your users, get their Google calendars and provides functions for CRUD operations. It takes care of loading the events and converts them to the required format so that they can be displayed on the Mobiscroll calendar separately or mixed with other calendars and events.

Customizing the interaction, event workflows, whether the events are read-only is up to you. In this live demo, newly created events will land in the `primary calendar` of the authenticated user.

> **Warning:** This example uses the **integration plugin** to connect to and load events from Google Calendar and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }` with `exclusiveEndDates: true`. Start with empty `data` — no resources are used; all calendar events appear in a single view.
- Import `googleCalendarSync` from `@mobiscroll/calendar-integration` (a separately installed package). Call `googleCalendarSync.init()` once the page or component is ready, with `apiKey`, `clientId`, `onSignedIn`, and `onSignedOut`.
- **`onSignedIn`**: call `googleCalendarSync.getCalendars()`, sort so the primary calendar appears first (`c.primary ? -1 : 1`), and store its ID as `primaryCalendarId`. Then build a `calendarData` map keyed by `c.id` storing `{ name: c.summary, color: c.backgroundColor }`. Initialize `calendarIds` with only the primary calendar's ID and call `getEvents(calendarIds, startDate, endDate)` to load the first batch of events.
- Store the calendars, `calendarData`, `primaryCalendarId` and the events in state, the events passed to `data`. Add `checked` to each entry of `calendarData` (`true` only for the primary calendar): the switches of the sidebar read it. Keep `calendarIds`, the dates, the timer and the two numbers (of the last request, and of the sign-in below) in refs: the timer and the answers come later, and would read old values from state.
- **`onSignedOut`**: turn the editing off (the switch and the four options below), clear events, `calendarIds`, `calendarData`, and the calendars list, and show the logged-out state of the sidebar. Turn the loading off too. The answers of requests that still run don't count any more: raise the number of the requests (below) here too. For `getCalendars()`, a create, an update and a delete, give each sign-in a number, raise it at the sign-out too, and compare it with the number at the time of the request: when it has changed, skip the list of calendars, good or refused, and show nothing of a finished save. `isSignedIn()` isn't enough for this: another account can be signed in by then. A save that was refused still shows its error.
- **`onPageLoading`**: store `args.viewStart`/`args.viewEnd` in `startDate`/`endDate` — they are also needed by the toggle-calendar handler. Then debounce by 200ms. If there is an ID in `calendarIds`, call `getEvents(calendarIds, startDate, endDate)` and replace all events. Load the events in one function, also for the sign-in and the switches. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. A skipped answer doesn't turn the loading off either.
- **Toggle calendar** (one switch per calendar in the sidebar): update `calendarIds` by adding or removing the toggled calendar ID. Then call `googleCalendarSync.getEvents(calendarIds, startDate, endDate)` with the **full updated list** and replace all events — every toggle reloads all currently-checked calendars together. Do this also when no calendar is left on: with an empty array `getEvents()` asks nothing of Google and returns a Promise with no events, and the late answer of an earlier request is skipped.
- Set `extendDefaultEvent` to a function that returns `{ color: calendarData[primaryCalendarId].color }` so newly created events inherit the primary calendar's color. Return `{}` while `calendarData` has no entry for that ID: after the sign-in the map is empty until `getCalendars()` has answered, but the user can already turn the editing on.
- **"Enable editing" switch**: toggles `clickToCreate`, `dragToCreate`, `dragToMove`, and `dragToResize` simultaneously (all `false` by default).
- Keep one `editable` value in state and pass it to all four options.
- **`onEventCreate`**: call `googleCalendarSync.addEvent(primaryCalendarId, event)`. On success, set the `color` of the returned event to `event.color`, set the state to a new array of the old events and the returned one (the event drawn by the user is not in your state, so it disappears), and show a toast naming the target calendar. On failure, set the state to a copy of the old events, which removes the drawn event, and show an error toast.
- **`onEventUpdate`**: show a confirm dialog ("Are you sure you want to update this event?" / "This action will affect your Google Calendar event." / OK: "Update"). On confirm, call `googleCalendarSync.updateEvent(event.googleCalendarId, event)` and show a success toast. On cancel or failure, restore the original: replace the event with `args.oldEvent` in a new array.
- **`onEventDelete`**: return `false` to suppress the default removal. Show a confirm dialog ("Are you sure you want to delete this event?" / "This action will remove the event from your Google Calendar as well." / OK: "Delete"). On confirm, call `googleCalendarSync.deleteEvent(event.googleCalendarId, event)`, filter the event out of the state, and show a toast.
- Messages: a `Toast` and two `Confirm` components, opened from state. The result (`true` or `false`) comes in `onClose` of `Confirm`, so keep the event and the old event in state until then.
- **Error toasts** (signing in, loading the events, creating, deleting): when the error is a string, show it. Otherwise the message is in `error.error`, or in `error.result.error.message` when there is no `error.error`. The error can also be `undefined`: without a message show "An error occurred". After a failed delete the event stays on the calendar.
- After a failed update show the same error toast, besides restoring the original event.
- **Custom header** (`renderHeader`): `CalendarNav` on the left, a loading spinner next to it (visible only while events are loading), then `CalendarPrev`, `CalendarToday`, `CalendarNext` on the right.
- **Layout**: fixed-width sidebar alongside the calendar, both in a Mobiscroll page. Logged-out state: the text "Log into your Google account to view and edit your Google Calendar events" and the sign-in button, which calls `googleCalendarSync.signIn()`. Logged-in state: the text "Editing events sync back to your calendar when enabled. You'll be asked for confirmation on every action.", the "Enable editing" switch, one switch per calendar with the calendar's name, and a "Log out of my account" button, which calls `googleCalendarSync.signOut()`.
- The title "My Calendars" (`mbsc-form-group-title`) stands above the calendar switches.
- The sign-in button says "Sync my google calendars".
- CSS of the layout: the page has `position: relative; display: flex; height: 600px`, the sidebar `flex: 0 0 350px; height: 100%; overflow: auto`, the box of the calendar `flex: 1 1 auto; border-left: 1px solid #ccc`. With `@media (max-width: 800px)` the page gets `display: block; height: auto`. In the header the box of the right-hand buttons has `flex: 1 0 auto; display: flex; justify-content: flex-end`.
- CSS of the sign-in button: white, with the text in `#757575` and the Google logo (18px × 18px) on the left, `padding: 8px 24px 8px 50px`.
- CSS of the spinner: a box of 20px × 20px with `position: relative; visibility: hidden` and 12 gray blade divs (`#8c8c8c`) in a circle, each turned 30 degrees further and fading one after the other in an endless animation of 1 second. A class that is set while `getEvents` runs makes it visible. The same class lays an empty element over the whole page element, the sidebar too (`position: absolute; z-index: 2; top: 0; right: 0; bottom: 0; left: 0`; it stands in the box of the calendar, which has no `position` of its own, so the `position: relative` of the page counts). It covers the header of the calendar and the "Log out of my account" button, so they can't be clicked while the events load. The switches of the sidebar, the week days and the all-day row stand above it. In the iOS and Windows themes the time grid does too, because the element comes before the calendar in the box.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Layout** Next to the scheduler a separate panel on the left, 350px wide, is displayed for Google authentication, editing settings, and calendar selection. On screens up to 800px wide the panel stands above the scheduler.
- **Signed-out state** No events are loaded by default, and the side panel prompts the user to sign in with the text `Log into your Google account to view and edit your Google Calendar events` followed by a `Sign in with Google` button.
- **Authentication flow** Clicking the Google sign-in button opens a popup window where the user can authenticate with their Google account.
- **Signed-in state** After sign-in, the side panel changes to an authenticated state with the text `Editing events sync back to your calendar when enabled. You'll be asked for confirmation on every action.`
- **Editing toggle** The authenticated panel includes an `Enable editing` switch, which is off by default and controls whether event edits are allowed or not.
- **Update confirmation** When editing is enabled, moving or resizing an event opens a popup with the message `Are you sure you want to update this event? This action will affect your Google Calendar event.` and below that there is a `Cancel` and an `Update` button. By clicking the first one, the popup closes and the event goes back to its original place. Clicking the second button keeps the change on the Mobiscroll scheduler and syncs it back to the Google Calendar as well.
- **Delete confirmation** When editing is enabled, pressing Delete or Backspace on a selected event opens a popup with the message `Are you sure you want to delete this event? This action will remove the event from your Google Calendar as well.` and the buttons `Cancel` and `Delete`.
- **Sync feedback** After a change a toast appears at the bottom center of the page: `Event created in "[calendar name]" calendar`, `Event updated on "[calendar name]" calendar` or `Event deleted from "[calendar name]" calendar`.
- **Calendar list** The `My Calendars` section shows multiple calendar switches, such as the user's personal calendar and country-specific holiday calendars. The primary calendar is the first one, and the only one that is on after the sign-in. A switch shows or hides the events of its calendar.
- **Sign-out** The bottom of the side panel includes a `Log out of my account` button for disconnecting the Google Calendar account.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Loading spinner** A small gray spinner is visible in the header, next to the month and year, while the events are loading.
- **Week view** The fixed strip below the header displays the days of the selected week, with the current date highlighted by a blue circle.
- **All-day events** All-day events appear in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected week.
- **Timed events** Once Google Calendar events are loaded, timed events are displayed in the weekly scheduler grid as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Current time** A blue current-time line appears across the time grid, with a small blue dot marking the current date.
- **Hover behavior** When editing is enabled, hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event interaction** Hovering over events highlights them. When editing is enabled, it also shows resize handles, and events can be dragged to another time. Events of calendars that the user can't write stay fixed.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** When editing is enabled, double-clicking the time grid or clicking and dragging on it creates a new event in the primary calendar, without a confirmation.

## Best for

- **Personal scheduling interfaces** Building scheduler views where users need to browse and manage their own events from an existing Google Calendar.
- **Calendar overlay experiences** Letting users toggle multiple Google calendars, such as personal and holiday calendars, within the same scheduler.
