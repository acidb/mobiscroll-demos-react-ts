To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/sync-events-outlook-calendar#).

## Demo description

The event calendar comes with third party calendar integration support through the integration plugin. This needs to be added to the download package or installed separately from a dedicated NPM package.

It includes everything you need to authenticate your users, get their Outlook calendars and provides functions for CRUD operations. It takes care of loading the events and converts them to the required format so that they can be displayed on the Mobiscroll calendar separately or mixed with other calendars and events.

Customizing the interaction, event workflows, whether the events are read-only is up to you. In this live demo, newly created events will land in the `primary calendar` of the authenticated user.

> **Warning:** This example uses the **integration plugin** to connect to and load events from Outlook Calendars and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }` with `exclusiveEndDates: true`. Start with empty `data` — no resources are used; all calendar events appear in a single view.
- Import `outlookCalendarSync` from `@mobiscroll/calendar-integration` (a separately installed package).
- Call `outlookCalendarSync.init()` once the page or component is ready, with `clientId`, `redirectUri`, `onSignedIn`, and `onSignedOut`.
- **`onSignedIn`**: call `outlookCalendarSync.getCalendars()` and sort so the default calendar appears first (`c.isDefaultCalendar ? -1 : 1`). Store its ID as `primaryCalendarId`. Build a `calendarData` map keyed by `c.id` storing `name` (`c.name`) and `color` (`c.hexColor`). Set `calendarIds` to only the default calendar's ID initially, then call `getEvents(calendarIds, startDate, endDate)`.
- Store the calendars, `calendarData`, `primaryCalendarId` and the events in state, the events passed to `data`. Add `checked` to each entry of `calendarData` (`true` only for the default calendar): the switches of the sidebar read it. Keep `calendarIds`, the dates, the timer and the two numbers (of the last request, and of the sign-in below) in refs: the timer and the answers come later, and would read old values from state.
- **`onSignedOut`**: turn the editing off (the switch and the four options below), clear events, `calendarIds`, `calendarData`, and the calendars list, and show the logged-out state of the sidebar. Turn the loading off too. The answers of requests that still run don't count any more: raise the number of the requests (below) here too. For `getCalendars()`, a create, an update and a delete, give each sign-in a number, raise it at the sign-out too, and compare it with the number at the time of the request: when it has changed, skip the list of calendars, good or refused, and show nothing of a finished save. `isSignedIn()` isn't enough for this: another account can be signed in by then. A save that was refused still shows its error.
- **`onPageLoading`**: store `args.viewStart`/`args.viewEnd` in `startDate`/`endDate`, for use in the toggle handler too. Then debounce by 200ms; if there is an ID in `calendarIds`, call `getEvents(calendarIds, startDate, endDate)` and replace all events. Load the events in one function, also for the sign-in and the switches. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. A skipped answer doesn't turn the loading off either. Call `getEvents()` inside a Promise, `Promise.resolve().then(() => outlookCalendarSync.getEvents(calendarIds, startDate, endDate))`: with more than nine calendars on, it throws an error at once instead of returning a rejected Promise, and the error must reach the same `catch()`, which shows the message and turns the loading off.
- **Toggle calendar** (one switch per calendar in the sidebar): enabling — add the ID to `calendarIds`, call `getEvents(calendarIds, startDate, endDate)`, replace all events; disabling — take the ID out of `calendarIds` and filter its events out by `event.outlookCalendarId`. When an answer comes, keep only the events of the calendars that are still on: one may have been switched off while it was loading.
- Set `extendDefaultEvent` to a function that returns `{ color: calendarData[primaryCalendarId].color }` so newly created events use the default calendar's color. Return `{}` while `calendarData` has no entry for that ID: after the sign-in the map is empty until `getCalendars()` has answered, but the user can already turn the editing on.
- **"Enable editing" switch**: controls all four options (`clickToCreate`, `dragToCreate`, `dragToMove`, `dragToResize`), which are `false` by default.
- Keep one `editable` value in state and pass it to all four options.
- **Create** (`onEventCreate`): call `outlookCalendarSync.addEvent(primaryCalendarId, event)`. On success, set the `color` of the returned event to `event.color`, set the state to a new array of the old events and the returned one (the event drawn by the user is not in your state, so it disappears), and show a toast naming the target calendar. On failure, set the state to a copy of the old events, which removes the drawn event, and show an error toast.
- **Update** (`onEventUpdate`): show a confirm dialog ("Are you sure you want to update this event?" / "This action will affect your Outlook Calendar event." / OK: "Update"). On confirm, call `outlookCalendarSync.updateEvent(event.outlookCalendarId, event)` and show a success toast. On cancel or failure, restore the original: replace the event with `args.oldEvent` in a new array.
- **Delete** (`onEventDelete`): return `false` to suppress the default removal and show a confirm dialog ("Are you sure you want to delete this event?" / "This action will remove the event from your Outlook Calendar as well." / OK: "Delete"). On confirm, call `outlookCalendarSync.deleteEvent(event.outlookCalendarId, event)`, filter the event out of the state on success and show a toast.
- Messages: a `Toast` and two `Confirm` components, opened from state. The result (`true` or `false`) comes in `onClose` of `Confirm`, so keep the event and the old event in state until then.
- **Error toasts** (loading the events, creating, deleting): the message is in `error.message`. After a failed delete the event stays on the calendar.
- After a failed update show the same error toast, besides restoring the original event.
- **Layout**: a persistent sidebar panel alongside the calendar, both in a Mobiscroll page. When not logged in: a line of text (below) and a sign-in button, which calls `outlookCalendarSync.signIn()`. When logged in: the text "Editing events sync back to your calendar when enabled. You'll be asked for confirmation on every action.", the "Enable editing" switch, one switch per calendar (label: `c.name`), and a "Log out of my account" button, which calls `outlookCalendarSync.signOut()`.
- The logged-out text is "Log into your Outlook account to view and edit your Outlook Calendar events".
- The title "My Calendars" (`mbsc-form-group-title`) stands above the calendar switches.
- The sign-in button says "Sync my outlook calendars". The sign-in and the log-out button have `text-transform: capitalize`.
- **Custom header** (`renderHeader`): `CalendarNav` on the left, a loading spinner next to it, then `CalendarPrev`, `CalendarToday`, `CalendarNext` on the right.
- CSS of the layout: the page has `position: relative; display: flex; height: 600px`, the sidebar `flex: 0 0 350px; height: 100%; overflow: auto`, the box of the calendar `flex: 1 1 auto; border-left: 1px solid #ccc`. With `@media (max-width: 800px)` the page gets `display: block; height: auto`.
- While events load, a class on the box of the calendar lays an empty element over the whole page element, the sidebar too (`position: absolute; z-index: 2; top: 0; right: 0; bottom: 0; left: 0`; it stands in that box, which has no `position` of its own, so the `position: relative` of the page counts). It covers the header of the calendar and the "Log out of my account" button, so they can't be clicked while the events load. The switches of the sidebar, the week days and the all-day row stand above it. In the iOS and Windows themes the time grid does too, because the element comes before the calendar in the box.
- CSS of the header: the box of the right-hand buttons has `flex: 1 0 auto; display: flex; justify-content: flex-end`. The spinner is a box of 20px × 20px with `position: relative; visibility: hidden` and 12 gray blade divs (`#8c8c8c`) in a circle, each turned 30 degrees further and fading one after the other in an endless animation of 1 second. The same loading class makes it visible.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Initial state** The scheduler view is visible with no events loaded by default.
- **Side panel** A separate panel on the left, 350px wide, invites the user to sign in with the text `Log into your Outlook account to view and edit your Outlook Calendar events` and a `Sync My Outlook Calendars` button. On screens up to 800px wide the panel stands above the scheduler.
- **Authentication flow** Clicking `Sync My Outlook Calendars` opens a popup window where the user signs in to their Microsoft account.
- **Connected state** After sign-in, the side panel updates to show the text `Editing events sync back to your calendar when enabled. You'll be asked for confirmation on every action.`
- **Editing toggle** The connected panel includes an `Enable editing` switch that is off by default.
- **Update confirmation** When editing is enabled, moving or resizing an event opens a popup with the message `Are you sure you want to update this event? This action will affect your Outlook Calendar event.` and below that there is a `Cancel` and an `Update` button. By clicking the first one, the popup closes and the event goes back to its original place. Clicking the second button keeps the change on the Mobiscroll scheduler and syncs it back to the Outlook Calendar as well.
- **Delete confirmation** When editing is enabled, pressing Delete or Backspace on a selected event opens a popup with the message `Are you sure you want to delete this event? This action will remove the event from your Outlook Calendar as well.` and the buttons `Cancel` and `Delete`.
- **Sync feedback** After a change a toast appears at the bottom center of the page: `Event created in "[calendar name]" calendar`, `Event updated on "[calendar name]" calendar` or `Event deleted from "[calendar name]" calendar`.
- **Calendar selection** The connected panel includes a `My Calendars` section with separate switches for the available Outlook calendars. The default calendar is the first one, and the only one that is on after the sign-in. A switch shows or hides the events of its calendar.
- **Sign-out** The bottom of the side panel includes a `Log Out Of My Account` button for disconnecting the Outlook account.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Loading spinner** A small gray spinner is visible in the header, next to the month and year, while the events are loading.
- **Week view** The fixed strip below the header displays the days of the selected week, with the current date highlighted by a blue circle.
- **All-day events** All-day events appear in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected week.
- **Timed events** Once Outlook events are loaded, timed events are displayed in the weekly scheduler grid as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Current time** A blue current-time line appears across the time grid, with a small blue dot marking the current date.
- **Hover behavior** When editing is enabled, hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event interaction** Hovering over events highlights them. When editing is enabled, it also shows resize handles, and events can be dragged to another time. Events of calendars that the user can't edit stay fixed.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** When editing is enabled, double-clicking the time grid or clicking and dragging on it creates a new event in the default calendar, without a confirmation.

## Best for

- **User-controlled calendar sync** Experiences where users need to connect their own Outlook account, choose which calendars to display, and disconnect when needed.
- **Optional write-back workflows** Scenarios where external calendar events should stay read-only by default, with editing enabled only when the user explicitly turns it on.
- **Multi-calendar visibility** Interfaces that need to surface multiple Outlook calendars, such as personal calendars, shared calendars, or regional holiday calendars, in a single week view.
