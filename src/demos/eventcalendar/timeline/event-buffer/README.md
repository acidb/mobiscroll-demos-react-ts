To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/event-buffer#).

## Demo description

Use the `bufferBefore` and `bufferAfter` properties of the events to add buffer times that will be rendered before and after them.

These areas can help you visualize delays or added minutes for tasks. Here are some examples:
- Travel time for meetings, appointments, work orders
- Check in and check out times around flights
- Loading/unloading for bus/truck
- Cleaning, inspection, maintenance work that happen on a recurring basis

- **Looking to customize event buffers?** [Check out the templating capabilities &#8594;](https://demo.mobiscroll.com/react/timeline/timeline-custom-event-rendering#)

## Implementation instructions

- Set `view: { timeline: { type: 'day' } }` for a single-day timeline view showing all resources as rows.
- Enable buffer rendering by setting `showEventBuffer: true` on the calendar. This is also the default: with `showEventBuffer: false`, the buffer zones are not displayed even if events carry buffer data.
- Add `bufferBefore` and/or `bufferAfter` to individual event objects. Both values are in minutes and are independent — an event can have only before, only after, or both. The buffer zone is rendered as a lighter area adjacent to the event block.
- Define 4 resources in the `resources` option with `id` (1 to 4), `name`, and `color`: Resource 1 (`#e20000`), Resource 2 (`#76e083`), Resource 3 (`#4981d6`), Resource 4 (`#f7961e`).
- Define the events in the `data` option, each with the `id` of its resource as `resource`. Use today's date with time offsets for event `start` and `end` so events always appear on the current day.
- Include a variety of buffer combinations to illustrate all cases: `bufferAfter` only (e.g. 30 min after morning routine), `bufferBefore` + `bufferAfter` (e.g. 30 min before and 120 min after a long session), and small symmetric buffers (e.g. 10 min on both sides of a short meeting).
- The events of the demo: on resource 1 "Morning routine" 6:00–8:00 (after 30); on resource 2 "Product team mtg." 8:00–10:00 (before 15, after 10) and "Mastering CSS class" 13:00–21:00 (before 30, after 120); on resource 3 "Quick mtg. with Martin" 8:30–10:00 (before 10, after 10) and "Cinema afternoon" 16:30–19:30 (before 30, after 20); on resource 4 "Product team mtg." 9:30–12:00 (before 45) and "Friends binge marathon" 16:00–20:00 (before 30, after 120).
- The timeline fills the height that it gets, and its rows share it. When the rows don't fit, they scroll inside it, and the header stays in place. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the timeline is only as high as its rows.

## What this demo shows

- A desktop timeline showing a single day with hours arranged horizontally and resources arranged vertically.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between days, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Day view** A fixed date strip below the header shows the selected date in a form such as `30 Wed Dec 2026`, with the current date highlighted.
- **Time grid** The timeline displays 24 hourly columns, from 12 AM to 11 PM. It opens at the current time.
- **Resources** Four resources, Resource 1 to Resource 4, appear as separate rows on the left side of the timeline.
- **Current time** A vertical line marks the current time, and the time stands above it in the header.
- **Event cards** Events appear as colored cards in the color of their resource, with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event buffers** Buffer time renders before and/or after the event block to show added time around the scheduled event, in a lighter shade of the event's color. The times on the card are those of the event, without its buffers.
- **Event overlapping** Overlapping events are placed below each other in the row of their resource, so each event remains visible.
- **Event positioning** Events are positioned by assigned resource, date, start time, and end time.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally through the hours, and vertically when the rows don't fit.

## Best for

- **Travel time** Showing travel time before or after meetings, appointments, and work orders.
- **Check-in and check-out windows** Visualizing time around flights, bookings, or scheduled appointments.
- **Loading and unloading time** Planning additional time around bus, truck, delivery, or transport work.
- **Preparation and cleanup work** Displaying cleaning, inspection, maintenance, or other work that happens before or after the main scheduled event.
- **Delay visibility** Making added minutes or expected delays visible directly in the timeline.
