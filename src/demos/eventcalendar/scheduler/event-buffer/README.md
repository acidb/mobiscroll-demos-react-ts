To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/event-buffer#).

## Demo description

Use the `bufferBefore` and `bufferAfter` properties of the events to add buffer times that will be rendered before and after them.

These areas can help you visualize delays or added minutes for tasks. Here are some examples:
- Travel time for meetings, appointments, work orders
- Check in and check out times around flights
- Loading/unloading for bus/truck
- Cleaning, inspection, maintenance work that happen on a recurring basis

- **Looking to customize event buffers?** [Check out the templating capabilities &#8594;](https://demo.mobiscroll.com/react/scheduler/customizing-events#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }` and set `showEventBuffer: true` on the calendar. This is also the default: with `showEventBuffer: false`, buffer zones are not displayed even if events carry buffer data.
- Add `bufferBefore` and/or `bufferAfter` to individual event objects (values in minutes). Both are independent — an event can have only before, only after, or both. The buffer zone renders as a lighter area adjacent to the event block.
- Define events inline in the `data` option, using today's date with day and time offsets so events always appear around the current day. Include a variety of buffer combinations: `bufferAfter` only, `bufferBefore` + `bufferAfter`, and small symmetric buffers on both sides. Each event has its own `color`, which its buffers take over.
- The events of the demo: "Morning routine", today 6:00–8:00 (after 30); "Product team mtg.", today 9:30–12:00 (before 45); "Friends binge marathon", today 16:00–20:00 (before 30, after 120); "Mastering CSS class", tomorrow 13:00–21:00 (before 30, after 120); "Product team mtg.", yesterday 8:00–10:00 (before 15, after 10); "Cinema afternoon", in 2 days 16:30–19:30 (before 30, after 20); "Quick mtg. with Martin", 2 days ago 8:30–10:00 (before 10, after 10).
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week, Sunday to Saturday. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **All-day row** The dedicated row for all-day events stays fixed above the time grid. The demo has no all-day events, so it is empty.
- **Time grid** The scheduler grid scrolls vertically through the 24 hours of the selected week. It opens at the current time.
- **Timed events** Timed events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event buffers** Buffer time renders before and/or after the event block to show added time around the scheduled event, in a lighter shade of the event's color. The times on the card are those of the event, without its buffers.
- **Buffer examples** The seven events stand between two days before and two days after today. `Morning routine` has a buffer only after it, the `Product team mtg.` of today only before it, and the others on both sides, such as `Friends binge marathon` with 30 minutes before and 2 hours after.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time. The time stands at its left end, and a small blue dot on the line marks the current date.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Travel time** Showing travel time before or after meetings, appointments, and work orders.
- **Check-in and check-out windows** Visualizing time around flights, bookings, or scheduled appointments.
- **Loading and unloading time** Planning additional time around bus, truck, delivery, or transport work.
- **Preparation and cleanup work** Displaying cleaning, inspection, maintenance, or other work that happens before or after the main scheduled event.
- **Delay visibility** Making added minutes or expected delays visible directly in the scheduler grid.
