To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/desktop-day-view#).

## Demo description

Daily schedules can be displayed on large screens as well as small screens.

All-day events are fixed at the top below the header and calendar, while the schedule view is scrollable.

The dates can be quickly navigated by clicking on the month & year indicator.

- **Interested in weekly schedule?** [Explore this example &#8594;](https://demo.mobiscroll.com/react/scheduler/desktop-week-view#)

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }` — a single-day scheduler with a scrollable time grid. The week strip and the all-day row belong to this view, they need no other option.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Show a toast with the title of an event when it is clicked.
- Keep the text of the toast and whether it is open in state. In `onEventClick`, set the text to `args.event.title` and open the toast. Render a `Toast` next to the calendar with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, so that the next click can open it again.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop daily scheduler layout with a fixed week strip at the top, a fixed all-day event row below it, and a scrollable time grid for the selected day.
- **Responsive layout** The daily scheduler expands horizontally to fill the available width of the parent container as the screen size or browser width changes.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between days, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week view** The fixed week strip below the header shows the days of the week for quick day switching. Dates highlight on hover, and clicking one shows that day. The selected day is marked with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **All-day events** All-day events are displayed in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler below the all-day row shows the 24 hours of the selected day and scrolls vertically. It opens at the current time.
- **Timed events** Timed events are displayed in the time grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it, and displays a toast message with the event title at the bottom center of the screen.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.

## Best for

- **Daily team scheduling** Managing meetings, check-ins, and work blocks in a day-based scheduler with quick access to nearby dates.
- **Daily schedules on large screens** Viewing the all-day and the timed events of one day together, with the all-day events always in view while the hours scroll.
- **Event-dense planning interfaces** Helping users spot categories, overlaps, and gaps quickly through color-coded event blocks.
