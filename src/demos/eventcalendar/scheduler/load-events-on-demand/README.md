To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/load-events-on-demand#).

## Demo description

The scheduler supports [remote](https://demo.mobiscroll.com/react/scheduler/load-events-from-remote-api#) and [local data sources](https://demo.mobiscroll.com/react/scheduler/load-inline-data#). Besides that, events can be populated on initialization or loaded on demand.

Getting the events in real time as the user navigates improves load performance and always serves the most recent data.

Use the `onPageLoading` lifecycle event to load the data at runtime. You can [learn about lifecycle events](https://demo.mobiscroll.com/react/scheduler/event-hooks#) and places where to drop logic to customize the experience.

- **Interested in loading events from Google Calendar?** [Show events from Google Calendar &#8594;](https://demo.mobiscroll.com/react/scheduler/load-events-from-google-calendar#)

## Related demos

- [Show events from Google Calendar &#8594;](https://demo.mobiscroll.com/react/scheduler/load-events-from-google-calendar#)

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }`. The week strip above the day is part of this view.
- **On-demand loading** is driven by `onPageLoading`, which fires on the initial load and on every page navigation. Inside the handler, read the year, the month and the day from `args.firstDay`, the shown day: `args.firstDay.getFullYear()`, `args.firstDay.getMonth()`, `args.firstDay.getDate()`.
- Build the address from them: `https://node.mobiscroll.com/trial/weeklyevents/?year=YYYY&month=M&day=D`. The month is zero-based, as `getMonth()` returns it: `11` is December. The answer is a JSON array.
- Fetch it as JSON with `getJson(url, callback)`. In the callback, map each returned item to `{ start, end: item.end || '', allDay, title, color }`, set the events state to the new array and show a toast with `New events loaded`. Pass the state to the `data` option.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no older events replace the newer ones.
- The toast is the `Toast` component with `message` and `isOpen`. Set the state behind `isOpen` to `true` when the events are there, and back to `false` in `onClose`, or the next load shows no toast.
- The calendar fills the height that it gets and scrolls inside it.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A desktop daily scheduler view with a fixed week strip at the top, a fixed all-day row below it, and a scrollable time grid for the selected day.
- **Loading events on demand** On the initial load and each time another day is opened, a `New events loaded` toast appears at the bottom center of the page. This indicates that the events were loaded in real time.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between dates and jump back to the current day.
- **Week view** The fixed week strip below the header shows the surrounding dates for quick day switching. Dates highlight on hover, and the selected day is marked with a blue circle.
- **All-day events** All-day events are displayed in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler below the all-day row scrolls vertically through the hours of the selected day.
- **Event rendering** Timed events appear as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title. The events in the all-day row show only their title.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Current time** A blue line across the scheduler indicates the current time.

## Best for

- **On-demand event loading** Explaining how to load scheduler events as the user navigates between days.
- **Performance-sensitive calendars** Reducing the initial data load by fetching only the events needed for the currently visible date range.
- **Live data scenarios** Showing the most recent event data by requesting it when the scheduler view changes.
