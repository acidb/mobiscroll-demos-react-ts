To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/sync-events-outlook-calendar#).

## Demo description

The event calendar comes with third party calendar integration support through the integration plugin. This needs to be added to the download package or installed separately from a dedicated NPM package.

It includes everything you need to authenticate your users, get their Outlook calendars and provides functions for CRUD operations. It takes care of loading the events and converts them to the required format so that they can be displayed on the Mobiscroll calendar separately or mixed with other calendars and events.

Customizing the interaction, event workflows, whether the events are read-only is up to you. In this live demo, newly created events will land in the `primary calendar` of the authenticated user.

> **Warning:** This example uses the **integration plugin** to connect to and load events from Outlook Calendars and it is not available in the trial. Give the live demo a try and see how it can be configured.

## Implementation instructions

- Use `view: { calendar: { labels: true } }` with `exclusiveEndDates: true`. Start with empty `data` — no resources are used; all calendar events appear in a single view.
- Import `outlookCalendarSync` from `@mobiscroll/calendar-integration` (a separately installed package).
- Call `outlookCalendarSync.init({ clientId: '<YOUR_OUTLOOK_CLIENT_ID>', redirectUri: '<YOUR_OUTLOOK_REDIRECT_URI>', onSignedIn, onSignedOut })` in a `useEffect`.
- **`onSignedIn`**: call `outlookCalendarSync.getCalendars()` and sort so the default calendar appears first (`c.isDefaultCalendar ? -1 : 1`). Build a `calendarData` map keyed by `c.id` storing the name (`c.name`) and the color (`c.hexColor`). Keep the ID of the first calendar as `primaryCalendarId`, set `calendarIds` to `[primaryCalendarId]` initially, then call `outlookCalendarSync.getEvents([primaryCalendarId], startDate, endDate)`. It returns a Promise with the events.
- **`onSignedOut`**: clear events, `calendarIds`, `calendarData`, and the list of calendars, and turn the editing off (the switch and the four options below), because without an account there is no calendar for a new event.
- **Page loading**: when a page is loading, store `viewStart` and `viewEnd` of the event argument as `startDate` and `endDate`, also for use in the toggle handlers, and debounce by 200ms. Then, if `outlookCalendarSync.isSignedIn()` is true, call `getEvents(calendarIds, startDate, endDate)` and replace the events.
- Do this in `onPageLoading`, with the dates and the timer in refs. Turn the loading on in the timer, not in the handler itself: the handler runs while the calendar renders, and React logs an error when a state is set then. Keep the events in state and pass them as `data`.
- **Toggle calendar** (per-calendar switch in the side panel): enabling — add its ID to `calendarIds`, call `getEvents([calendarId], startDate, endDate)`, append the returned events; disabling — remove its ID, and filter its events out by `event.outlookCalendarId`.
- Set `extendDefaultEvent` to a function that returns `{ color: calendarData[primaryCalendarId].color }` so newly created events use the primary calendar's color.
- **Editing**: all four options (`clickToCreate`, `dragToCreate`, `dragToMove`, `dragToResize`) are controlled by an "Enable editing" switch (off by default).
- Keep the value of the switch in state, and pass it to the four options.
- **Create**: if `outlookCalendarSync.isSignedIn()` is true, call `outlookCalendarSync.addEvent(primaryCalendarId, event)` with the `event` of the event argument. The Promise returns the saved event with its Outlook ID: give it the `color` of the new event, and show it in place of the new event. On failure, remove the new event and show an error toast.
- Do this in `onEventCreate`. Append the saved event to the events in state. The new event isn't in the state, so it is gone when `data` changes. After a failure, set a copy of the array for the same reason.
- **Update**: ask first, with the title "Are you sure you want to update this event?", the message "This action will affect your Outlook Calendar event." and `okText: 'Update'`. On confirm, call `outlookCalendarSync.updateEvent(event.outlookCalendarId, event)`. On cancel or failure, restore the `oldEvent` of the event argument.
- Do this in `onEventUpdate`: keep `args.event` and `args.oldEvent` in state and open a `Confirm`. Its `onClose` gets the answer, `true` or `false`. To restore the old event, replace the event with the same `id` in state.
- **Delete**: return `false` from the handler, so that the event stays until the user has confirmed. Ask with the title "Are you sure you want to delete this event?", the message "This action will remove the event from your Outlook Calendar as well." and `okText: 'Delete'`. On confirm, call `outlookCalendarSync.deleteEvent(event.outlookCalendarId, event)`, and filter the event out on success.
- Do this in `onEventDelete`, with a second `Confirm`, and remove the event from the state.
- Show a toast on each success, with the name of the calendar from `calendarData`: `Event created in "..." calendar`, `Event updated on "..." calendar`, `Event deleted from "..." calendar`. Show one on each error too, with the message from `resp.message`.
- Use a `Toast` with `isOpen`, `message` and `onClose`.
- **Layout**: a page wrapper with the class `mbsc-page`, with a persistent side panel alongside the calendar. In CSS, the wrapper has `position: relative; display: flex; height: 600px`, the panel `flex: 0 0 350px; height: 100%; overflow: auto`, and the calendar area `flex: 1 1 auto; border-left: 1px solid #ccc`. With `@media (max-width: 800px)` the wrapper gets `display: block; height: auto`.
- When not logged in, the panel has an explanatory text and a sign-in button, which calls `outlookCalendarSync.signIn()`. When logged in: editing note, "Enable editing" switch, per-calendar switches (label: the `name` of the calendar), and a "Log out of my account" button, which calls `outlookCalendarSync.signOut()`. Each part is in a group with the class `mbsc-form-group-inset`.
- The wrapper is a `Page`, the switches are `Switch` components with `checked` and `onChange`. The sign-in button is "Sync my Outlook calendars", and the calendars have the title "My Calendars". `text-transform: capitalize` in CSS turns the texts of the two buttons into "Sync My Outlook Calendars" and "Log Out Of My Account".
- Keep `calendarData` in state, with a `checked` value for each calendar next to the name and the color: `true` for the default calendar, `false` for the others. Pass `calendarData[cal.id].checked` as `checked` to its switch. In `onChange`, which needs the ID of the calendar too, take the new value from `event.target.checked`, and set a changed copy of `calendarData`.
- **Custom header**: `renderHeader` returns `CalendarNav` (left), the loading spinner next to it (visible while events load), and `CalendarPrev`, `CalendarToday`, `CalendarNext` in a block on the right.
- In CSS, the block on the right of the header has `flex: 1 0 auto; display: flex; justify-content: flex-end`.
- The spinner is a 20 x 20 px element with `position: relative`. It holds twelve gray blades (`#8c8c8c`), each with `position: absolute; left: 44.5%; top: 37%; width: 10%; height: 25%; border-radius: 50%/20%`. The first blade has `transform: rotate(30deg) translate(0, -150%)`, and each next one is rotated by 30 degrees more: this puts them in a ring. All have the same `animation` of 1s, linear and infinite: the `opacity` goes from 0.85 to 0.25 in the first half, and stays at 0.25 in the second. The `animation-delay` is -1.66667s on the first blade, and a twelfth of a second more on each next one, up to -0.75s. The spinner has `visibility: hidden`.
- While events are loading, the calendar area gets the class `md-loading-events`, which makes the spinner visible, and stretches an empty element in the calendar area (`position: absolute; z-index: 2`, all four sides 0) over the calendar, so that the calendar can't be clicked. The calendar area itself has no `position` in the demo, so the element covers the whole page wrapper with its `position: relative`, the side panel too. Remove the class after an error too.

## What this demo shows

- Shows how Mobiscroll event calendar can load and display events from a signed-in Outlook Calendar account in a desktop month view.
- **Initial state** The month grid is visible with no events loaded by default.
- **Side panel** A separate panel on the left invites the user to sign in with the text `Log into your Outlook account to view and edit your Outlook Calendar events` and a `Sync My Outlook Calendars` button. When the page is 800 pixels wide or narrower, the panel stands above the calendar.
- **Authentication flow** Clicking `Sync My Outlook Calendars` opens a popup window of the browser where the user signs in to their Microsoft account.
- **Connected state** After sign-in, the side panel updates to show the text `Editing events sync back to your calendar when enabled. You'll be asked for confirmation before an event is updated or deleted.` The events of the user's default calendar are loaded.
- **Editing toggle** The connected panel includes an `Enable editing` switch that is off by default.
- **Event update** With editing enabled, moving or resizing an event opens a popup with the title `Are you sure you want to update this event?`, the message `This action will affect your Outlook Calendar event.`, and a `Cancel` and an `Update` button. `Cancel` closes the popup and puts the event back. `Update` keeps the change on the Mobiscroll calendar and syncs it back to the Outlook Calendar as well.
- **Event creation** With editing enabled, double-clicking a day or dragging across days creates an event with the title `New event` in the default calendar. There is no confirmation.
- **Event deletion** With editing enabled, pressing Delete or Backspace on a selected event opens a popup with the title `Are you sure you want to delete this event?`, the message `This action will remove the event from your Outlook Calendar as well.`, and a `Cancel` and a `Delete` button.
- **Feedback** After each change, a toast appears at the bottom center of the page: `Event created in "[calendar name]" calendar`, `Event updated on "[calendar name]" calendar` or `Event deleted from "[calendar name]" calendar`.
- **Calendar selection** The connected panel includes a `My Calendars` section with separate switches for the available Outlook calendars. Only the default calendar is on after the sign-in.
- **Sign-out** The bottom of the side panel includes a `Log Out Of My Account` button for disconnecting the Outlook account.
- **Event rendering** Once Outlook events are loaded, day cells display event labels. They have the color of their calendar, or of the category that was given to the event in Outlook. All-day events are filled bars, timed events have a small colored strip on the left.
- **Event selection** Hovering over or clicking an event label highlights the selected event.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Header navigation** The calendar header shows the current month and year on the left, and blue month navigation arrows with a `Today` button between them on the right. A loading spinner turns next to the month and year while events are loading.
- **Swipe navigation** When event editing is disabled, the displayed month can also be changed by dragging the calendar left or right.

## Best for

- **User-controlled calendar sync** Experiences where users need to connect their own Outlook account, choose which calendars to display, and disconnect when needed.
- **Optional write-back workflows** Scenarios where external calendar events should stay read-only by default, with editing enabled only when the user explicitly turns it on.
- **Multi-calendar visibility** Interfaces that need to surface multiple Outlook calendars, such as personal calendars, shared calendars, or regional holiday calendars, in a single month view.
