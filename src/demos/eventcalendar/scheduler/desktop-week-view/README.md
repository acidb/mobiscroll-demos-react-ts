To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/desktop-week-view#).

## Demo description

Render a full week's worth of schedule on the screen. The header with days of the week remains planted at the top while the grid with the hours of the week and scheduled events is scrollable.

The current hour is displayed so that upcoming events can be spotted easily.

- **Interested in daily schedule?** [Explore this example &#8594;](https://demo.mobiscroll.com/react/scheduler/desktop-day-view#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }` — a full-week scheduler. The day-of-week header stays fixed at the top while the time grid scrolls vertically.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Show a toast with the title of an event when it is clicked.
- Keep the text of the toast and whether it is open in state. In `onEventClick`, set the text to `args.event.title` and open the toast. Render a `Toast` next to the calendar with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, so that the next click can open it again.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **All-day events** All-day events appear in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler grid shows the 24 hours of the days of the selected week and scrolls vertically. It opens at the current time.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Events over several days** A timed event over several days shows only its start time on the first day, `All-day` on the days between, and only its end time on the last day.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current date.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it, and displays a toast message with the event title at the bottom center of the screen.

## Best for

- **Team calendars** Displaying the meetings, vacations, and days off of a team in a single weekly calendar view.
- **Weekly planning** Organizing the meetings and tasks of a week while keeping absences and other all-day events visible.
- **Team operations and project coordination** Following recurring meetings, deadlines, and field activities alongside personal time-off information.
