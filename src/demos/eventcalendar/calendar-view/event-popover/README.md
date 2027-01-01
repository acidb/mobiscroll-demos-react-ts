To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/event-popover#).

## Demo description

Besides displaying events as labels, you can have them show up in a pop-over. Set it up through the `calendar: {popover: true, labels: false}` object inside the `view` option.
Using the popover setting saves vertical space and provides a subtle cue to the user that there are events. A small dot appears in day cells with events. If `calendar: {count: true}` is set, an event count is displayed instead.

The same popover is rendered when events are displayed as labels and not all fit vertically in the calendar day cells.

- **Interested in customizing how the events look?** [Take a look at how you can do it &#8594;](https://demo.mobiscroll.com/react/eventcalendar/customize-event-popover#)

## Related demos

- [Take a look at how you can do it &#8594;](https://demo.mobiscroll.com/react/eventcalendar/customize-event-popover#)

## Implementation instructions

- Set `count: true` in `view: { calendar: { ... } }` to show a count label in each day cell that has events. Clicking the label opens a popover listing all events for that day.
- Use `view: { calendar: { popover: true, count: true } }`, as the TypeScript version of the demo. With `popover: true`, a click on the empty part of a day with events opens the popover too. The version without TypeScript has `labels: true` in place of `popover: true`: there, only the count label opens it.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass them as `data`.
- In `onEventClick`, keep `args.event.title` in state, and open a `Toast` with it as the `message`. Its `isOpen` is a state too, which `onClose` sets back to `false`.

## What this demo shows

- A full month event calendar that keeps the month grid clean by showing daily summary indicators and opening a popover with the events for the selected day.
- **Day cells** Days that have events display a light blue horizontal summary label with `X event` or `X events` text, where `X` represents the number of events, inside the day cell instead of listing every event directly in the month grid.
- **Popover trigger** Clicking or hovering over the summary label highlights it; clicking the label opens a popover next to the day cell while the rest of the calendar remains visible in the background.
- **Event list** The popover lists the events for the selected day with their title and times, and each event has a small colored vertical marker on the left to help distinguish categories. A long list scrolls inside the popover.
- **Event click** Clicking an event in the popover shows a toast with its title at the bottom center of the page, and closes the popover.
- **Hover state** Hovering over a day cell highlights the day number in the top-right corner with a gray background.
- **Selection** Clicking an empty part of a day cell selects the day and highlights the day number in blue. With `popover: true`, it also opens the popover when the day has events.
- **Navigation** Users can move between months with the previous and next arrow buttons, the `Today` button in the header, or by clicking and dragging the calendar left or right.

## Best for

- **Booking systems** Reservation and appointment scenarios where each day may contain multiple entries that are easier to inspect in a popover.
- **Event-heavy calendars** Schedules with many events where showing every label directly in the grid would make the month view hard to scan.
