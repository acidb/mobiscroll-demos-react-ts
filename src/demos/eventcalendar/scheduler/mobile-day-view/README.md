To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/mobile-day-view#).

## Demo description

View daily schedules with a fixed week view at the top and a scrollable schedule for the day. The week view is optional and can be turned off.

All-day events are fixed at the top below the header and calendar.

The dates can be quickly navigated by clicking on the month & year indicator.

With the [swipe](https://mobiscroll.com/docs/react/eventcalendar/scheduler#view-scheduler-swipe) property of the scheduler view set to `true`, the schedule can be swiped left or right on touch devices to go to the previous or next day. Together with the week calendar on top, the swipe selects the previous or next day, and the calendar goes to the previous or next week when needed.

- **Interested in weekly schedule?** [Explore this example &#8594;](https://demo.mobiscroll.com/react/scheduler/desktop-week-view#)

## Implementation instructions

- Use `view: { calendar: { type: 'week' }, scheduler: { type: 'day', swipe: true } }` — a week calendar above a single-day scheduler with a scrollable time grid. Selecting a day in the week calendar shows that day in the scheduler.
- `swipe: true` on the scheduler view (new in 6.3.0, `false` by default) enables swiping between days on touch devices. With the calendar view it has effect only when the scheduler shows one day or the same page as the calendar. Without the calendar view, a swipeable day view shows the day of the page in its header instead of the days of the week, which is why the week calendar is added here.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Show a toast with the title of an event when it is clicked.
- Keep the text of the toast and whether it is open in state. In `onEventClick`, set the text to `args.event.title` and open the toast. Render a `Toast` next to the calendar with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, so that the next click can open it again.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A mobile daily scheduler view with a fixed week calendar at the top, a fixed all-day row below it, and a scrollable time grid for the selected day.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week view** The fixed week calendar below the header shows the days of the week for quick day switching, with a small dot under the days that have events. Dates highlight on hover, tapping or clicking one shows that day, and the selected day is marked with a blue circle.
- **Day title** The date of the selected day, such as `30 Wed Dec 2026`, stands between the week calendar and the all-day row.
- **Swipe navigation** On touch devices, swiping the schedule left or right moves to the next or previous day; the adjacent days are rendered with their events during the swipe, and the week calendar follows to the next or previous week when needed.
- **All-day events** All-day events are displayed in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler below the all-day row shows the 24 hours of the selected day and scrolls vertically. It opens at the current time.
- **Timed events** Timed events are displayed in the time grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it, and displays a toast message with the event title at the bottom center of the screen.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.

## Best for

- **Business schedules** Daily meeting-heavy calendars for product teams, leadership groups, internal planning, and other busy workdays.
- **Dense mobile scheduling** Apps that need to fit a large number of events into a compact phone layout while keeping the schedule readable.
- **Operational scheduling** Use cases such as field service, medical scheduling, conference planning, or shift coordination where users need a fast day-by-day view on mobile.
