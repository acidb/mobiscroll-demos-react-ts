To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/mobile-week-view#).

## Demo description

A full week can be rendered on small screens if needed. The header with the days of the week is fixed at the top while the schedule is scrollable.

With the [swipe](https://mobiscroll.com/docs/react/eventcalendar/scheduler#view-scheduler-swipe) property of the scheduler view set to `true`, the schedule can be swiped left or right on touch devices to go to the previous or next week. The adjacent weeks are displayed with their events during the swipe.

The screen can easily become crowded so it might be a good idea to think in a responsive implementation - [daily schedule on small screens and weekly schedule on bigger screens](https://demo.mobiscroll.com/react/scheduler/responsive-day-week-schedule#).

- **Interested in daily schedule?** [Explore this example &#8594;](https://demo.mobiscroll.com/react/scheduler/mobile-day-view#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week', swipe: true } }` — a full-week scheduler. The day-of-week header stays fixed at the top while the time grid scrolls vertically.
- `swipe: true` (new in 6.3.0, `false` by default) enables swiping between weeks on touch devices. The swipe does not start where the scheduler can be scrolled horizontally (e.g. many days or resources); it scrolls instead.
- With the swipe, the range passed to `onPageLoading` includes the previous and next weeks as well.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Show a toast with the title of an event when it is clicked.
- Keep the text of the toast and whether it is open in state. In `onEventClick`, set the text to `args.event.title` and open the toast. Render a `Toast` next to the calendar with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, so that the next click can open it again.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A mobile weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week view** The fixed weekly strip below the header shows the days of the week. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **All-day events** All-day events are displayed in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler grid shows the 24 hours of the days of the selected week and scrolls vertically. It opens at the current time.
- **Swipe navigation** On touch devices, swiping the schedule left or right moves to the next or previous week, with the adjacent weeks rendered with their events during the swipe.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Events over several days** A timed event over several days shows only its start time on the first day, `All-day` on the days between, and only its end time on the last day.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current date.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it, and displays a toast message with the event title at the bottom center of the screen.

## Best for

- **Mobile weekly scheduling** Showing a full weekly scheduler experience on small screens with both all-day and timed events in a compact layout.
- **Event scheduling apps** Managing meetings, appointments, and longer events in a single weekly time grid.
- **Team calendars** Visualizing work schedules, standups, and client calls with clear time-based placement.
- **Busy weekly schedules** Helping users scan dense schedules quickly when the week includes long-running and all-day events.
