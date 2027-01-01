To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/sync-events-google-calendar#).

## Demo description

The event calendar comes with third party calendar integration support through the integration plugin. This needs to be added to the download package or installed separately from a dedicated NPM package.

It includes everything you need to authenticate your users, get their Google calendars and provides functions for CRUD operations. It takes care of loading the events and converts them to the required format so that they can be displayed on the Mobiscroll calendar separately or mixed with other calendars and events.

Customizing the interaction, event workflows, whether the events are read-only is up to you. In this live demo, the different calendars are handled as resources and have their own timeline rows. You can manipulate events in the desired calendars, while read-only calendars are greyed out.

> **Warning:** This example uses the **integration plugin** to connect to and load events from Google Calendar and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Use `view: { timeline: { type: 'week', eventDisplay: 'fill' } }` — a weekly view with one cell per day, where events fill the width of their cell.
- No initial resources or events — both are loaded dynamically from the user's Google account after sign-in.
- Set `exclusiveEndDates: true` on the calendar.
- Import `googleCalendarSync` from `@mobiscroll/calendar-integration` (a separately installed package).
- Call `googleCalendarSync.init()` once the page or component is ready, with:
  - `apiKey` — your Google API key
  - `clientId` — your Google OAuth client ID
  - `onSignedIn` callback — triggered when the user completes OAuth
  - `onSignedOut` callback — triggered when the user signs out
- **`onSignedIn`, the calendars**: call `googleCalendarSync.getCalendars()` to retrieve the user's calendar list. Sort it so the primary calendar appears first (`c.primary ? -1 : 1`).
- **`onSignedIn`, the rows**: build the `resources`: `{ id: c.id, name: c.summary, color: c.backgroundColor }` — each calendar becomes a timeline row. Put all the IDs into `calendarIds`, and the name and the color of each calendar into a `calendarData` map keyed by `c.id`, for the toasts and the switches.
- **`onSignedIn`, the readonly rows**: collect the IDs of the calendars where `c.accessRole` is neither `'writer'` nor `'owner'`. Set `invalid` to grey out all days of these rows: `[{ recurring: { repeat: 'daily' }, resource: [the collected IDs] }]`.
- **`onSignedIn`, the events**: call `googleCalendarSync.getEvents(calendarIds, startDate, endDate)`, set `event.resource = event.googleCalendarId` on each result and show them. Do the same mapping each time you load events.
- Keep the events, `resources`, `invalid`, `calendarData` (with `checked: true` for each calendar) and the calendar list in state. Keep `calendarIds`, the dates, the timer and the two numbers (of the last request, and of the sign-in below) in refs: the timer and the answers come later, and would read old values from state.
- **`onSignedOut`**: Clear all events, resources, `calendarIds`, `calendarData`, and the list of the calendars (the switches in the popup read `calendarData`, so the list and the map are emptied together). Show the sign-in button in the header again, in place of the "My Calendars" button. Close the popup if open. Turn the editing off: the "Enable editing" switch and the four options that follow it. Turn the loading off too. The answers of requests that still run don't count any more: raise the number of the requests (below) here too. For `getCalendars()`, a create, an update and a delete, give each sign-in a number, raise it at the sign-out too, and compare it with the number at the time of the request: when it has changed, skip the list of calendars, good or refused, and show nothing of a finished save. `isSignedIn()` isn't enough for this: another account can be signed in by then. A save that was refused still shows its error.
- **`onPageLoading`**: Fires on every page navigation. Store `args.viewStart` / `args.viewEnd` in `startDate` / `endDate` — they are also needed by the toggle-calendar handler. Debounce by 200ms (clear the previous timeout, set a new one). Inside the timeout, if there is an ID in `calendarIds`, call `googleCalendarSync.getEvents(calendarIds, startDate, endDate)` and replace all events. Load the events in one function, also for the sign-in and the switches. Only the last request counts: give each request a number, and skip an answer, good or refused, when a newer request was sent after it. A skipped answer doesn't turn the loading off either.
- **Toggle calendar**: To enable a calendar, add its ID to `calendarIds` and its row to `resources`. To disable it, take both out. Then call `getEvents(calendarIds, startDate, endDate)` with the full updated list and replace all events. Do this also when no calendar is left on: with an empty array `getEvents()` asks nothing of Google and returns a Promise with no events, and the late answer of an earlier request is skipped.
- All four drag/create/move/resize options (`clickToCreate`, `dragToCreate`, `dragToMove`, `dragToResize`) follow the "Enable editing" switch of the popup — `false` by default.
- Set `dragBetweenResources: false`, so that events can be dragged to another day, but not into the row of another calendar: `googleCalendarSync.updateEvent()` saves an event in the calendar it is in, it doesn't move it to another one.
- **`onEventCreate`**: if `event.resource` is one of the readonly calendars, show a "This calendar is readonly" toast and return (the `invalid` range prevents the creation). Otherwise call `googleCalendarSync.addEvent(event.resource, event)`. On success, set the `resource` of the returned event to `event.resource`, set the state to a new array of the old events and the returned one (the event drawn by the user is not in your state, so it disappears), and show a toast. On failure, set the state to a copy of the old events, which removes the drawn event, and show an error toast.
- **`onEventUpdate`**: show a confirm dialog: "Are you sure you want to update this event?" / "This action will affect your Google Calendar event." / OK: "Update". If confirmed, call `googleCalendarSync.updateEvent(event.googleCalendarId, event)` and show a toast. If cancelled or the API call fails, replace the event with `args.oldEvent` in a new array.
- **`onEventDelete`**: return `false` to suppress default delete behavior. Show a confirm dialog: "Are you sure you want to delete this event?" / "This action will remove the event from your Google Calendar as well." / OK: "Delete". If confirmed, call `googleCalendarSync.deleteEvent(event.googleCalendarId, event)`, filter the event out on success and show a toast.
- Messages: a `Toast` and two `Confirm` components, opened from state. The result (`true` or `false`) comes in `onClose` of `Confirm`, so keep the event and the old event in state until then.
- **Custom header** (`renderHeader`): `CalendarNav` (left-aligned), a loading spinner (visible while events load), and a button group (right-aligned): a "Sync my google calendars" button when not signed in, a "My Calendars" button when signed in, a "Today" button, and `CalendarPrev` / `CalendarNext`. "Today" sets the state passed to `selectedDate` to `new Date()`; update that state in `onSelectedDateChange` too.
- **Popup**: a `Popup` opened with `isOpen` from the "My Calendars" button. Pass the native element of that button (`nativeElement` of its ref) as `anchor`.
- **Error toasts** (signing in, loading the events, creating, deleting): when the error is a string, show it. Otherwise the message is in `error.error`, or in `error.result.error.message` when there is no `error.error`. The error can also be `undefined`: without a message show "An error occurred". After a failed delete the event stays on the calendar.
- After a failed update show the same error toast, besides restoring the original event.
- Options of the popup: `display: 'anchored'`, `width: 400`, `touchUi: false`, `showOverlay: false`, `scrollLock: false`, `contentPadding: false`.
- Content of the popup: the text "Editing events sync back to your calendar when enabled. You'll be asked for confirmation on every action.", the "Enable editing" switch, a section with a title (`mbsc-form-group-title`) and one switch per calendar (each toggles its row and events), and a "Log out of my account" button → calls `googleCalendarSync.signOut()`.
- The title over the calendar switches is "My Calendars".
- CSS of the header: the month and year have `justify-content: flex-start`, the button group `flex: 1 0 auto; display: flex; justify-content: flex-end; margin-right: 10px`. The sign-in, "My Calendars" and log-out buttons have `text-transform: capitalize`.
- CSS of the spinner: a box of 20px × 20px with `position: relative; visibility: hidden` and 12 gray blade divs (`#8c8c8c`) in a circle, each turned 30 degrees further and fading one after the other in an endless animation of 1 second. A class that is set while `getEvents` runs makes it visible.

## What this demo shows

- A desktop weekly timeline where days are arranged horizontally and Google calendars are listed as resource rows on the left.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between weeks, and the Today button returns to the current date.
- **Signed-out state** No events are loaded by default. The `Sync My Google Calendars` button in the header prompts the user to sign in to Google Calendar.
- **Authentication flow** Clicking the Google sign-in button opens a popup window where the user can authenticate with their Google account.
- **Signed-in state** After sign-in, the header button changes to `My Calendars`. Clicking it opens an anchored popup with the text `Editing events sync back to your calendar when enabled. You'll be asked for confirmation on every action.`
- **Loading spinner** A small gray spinner is visible in the header, next to the month and year, while the events are loading.
- **Editing toggle** The authenticated popup includes an `Enable editing` switch. It is off by default and controls whether event creation, moving, resizing, and deleting are allowed.
- **Update confirmation** When editing is enabled, updating an event opens a confirmation popup with the message `Are you sure you want to update this event? This action will affect your Google Calendar event.`
- **Update actions** The confirmation popup includes `Cancel` and `Update` buttons. `Cancel` closes the popup and restores the original event, while `Update` applies the change in the Mobiscroll timeline and syncs it back to Google Calendar.
- **Delete confirmation** When editing is enabled, pressing Delete or Backspace on a selected event asks `Are you sure you want to delete this event? This action will remove the event from your Google Calendar as well.`, with the buttons `Cancel` and `Delete`.
- **Sync feedback** Creating, updating, or deleting an event shows a bottom-centered toast with the name of the calendar: `Event created in "[calendar name]" calendar`, `Event updated on "[calendar name]" calendar` or `Event deleted from "[calendar name]" calendar`.
- **Calendar list** The `My Calendars` popup shows multiple calendar switches, such as the user's personal calendar and country-specific holiday calendars. All of them are on after the sign-in. A switch adds or removes the row of its calendar with its events.
- **Sign-out** The bottom of the popup includes a `Log Out Of My Account` button for disconnecting the Google Calendar account.
- **Week view** The strip below the header shows the selected week from Sunday to Saturday, with the current date highlighted. Each day is one cell, without hours.
- **Resources** After sign-in, Google calendars appear as timeline resources, with each calendar shown as a separate row, the primary calendar first.
- **Readonly calendars** Calendars without write access are treated as readonly rows and are greyed out. Trying to create an event there shows a toast: `This calendar is readonly`.
- **Event labels** Events appear as colored labels with the event title shown in bold, without the time.
- **Date positioning** Events are positioned in the row of their calendar and cover the full cells of the days they take place on.
- **Event interaction** Events highlight on hover and show resize handles when editing is enabled. They can then be dragged to another day.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created by double-clicking a day in the row of a calendar or by clicking and dragging across several days when editing is enabled. The event is saved to the calendar of that row, without a confirmation.
- **Scrolling** The timeline scrolls vertically when there are more calendars than fit, and horizontally when the days don't fit.

## Best for

- **Personal calendar scheduling** Building timeline views where users can browse and manage events from their own Google Calendar.
- **Google Calendar sync workflows** Creating scheduling interfaces where event changes need to sync back to Google Calendar.
- **Multi-calendar timelines** Showing several Google calendars, such as personal, shared, and holiday calendars, as separate timeline rows.
- **Calendar visibility controls** Letting users toggle individual Google calendars on or off inside the same timeline view.
- **Readonly calendar handling** Displaying calendars without write access while preventing edits to those calendar rows.
