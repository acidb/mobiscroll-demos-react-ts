To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/load-events-from-remote-api#).

## Demo description

The scheduler can be populated by passing an array to the `data` option, that you can construct either inline or by getting it from a remote API. The important thing to remember is that events need to be [in a format that the scheduler understands](https://demo.mobiscroll.com/react/scheduler/event-data-structure#).

- **Interested in load on demand?** [Dynamically load events on day change &#8594;](https://demo.mobiscroll.com/react/scheduler/load-events-on-demand#)

## Related demos

- [Dynamically load events on day change &#8594;](https://demo.mobiscroll.com/react/scheduler/load-events-on-demand#)

## Implementation instructions

- Use a combined view: `view: { calendar: { type: 'week' }, scheduler: { type: 'day' } }` — a week calendar strip above and a day scheduler below.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A mobile daily scheduler view with a fixed week strip at the top, a fixed all-day row below it, and a scrollable time grid for the selected day.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between dates and jump back to the current day.
- **Week view** The fixed week strip below the header shows the surrounding dates for quick day switching. Dates highlight on hover, and the selected day is marked with a blue circle.
- **All-day events** All-day events are displayed in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler below the all-day row scrolls vertically through the hours of the selected day.
- **Event rendering** Timed events appear as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title. A timed event over two days shows only its start time on the first day, and only its end time on the second day. The events in the all-day row show only their title.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Current time** A blue line across the scheduler indicates the current time.

## Best for

- **Remote event loading examples** Showing how to fetch events from an API and pass them to the scheduler view.
