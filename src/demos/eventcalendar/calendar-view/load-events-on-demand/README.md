To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/load-events-on-demand#).

## Demo description

The event calendar supports [remote](https://demo.mobiscroll.com/react/eventcalendar/load-events-from-remote-api#) and [local data sources](https://demo.mobiscroll.com/react/eventcalendar/load-inline-data#). Besides that, events can be populated on initialization or loaded on demand.

Getting the events in real time as the user navigates improves load performance and always serves the most recent data.

Use the `onPageLoading` lifecycle event to load the data at runtime. You can [learn about lifecycle events](https://demo.mobiscroll.com/react/eventcalendar/event-hooks#) and places where to drop logic to customize the experience.

- **Interested in loading events from Google Calendar?** [Show events from Google Calendar &#8594;](https://demo.mobiscroll.com/react/eventcalendar/load-events-from-google-calendar#)

## Related demos

- [Show events from Google Calendar &#8594;](https://demo.mobiscroll.com/react/eventcalendar/load-events-from-google-calendar#)

## Implementation instructions

- Set `view: { calendar: { labels: true } }`.
- Handle the `onPageLoading` event, which fires on the initial load and on each page change. The event argument includes a `month` property (a JS `Date`, the first day of the shown month) — extract `year` and `month` from it with `getFullYear()` and `getMonth()`.
- Build the address from them: `https://node.mobiscroll.com/trial/monthlyevents/?year=YYYY&month=M&vers=5`. The month is zero-based, as `getMonth()` returns it: `11` is December.
- Fetch it as JSON with `getJson(url, callback)`. In the callback, set the events state to the returned array and show a toast with `New events loaded`. Pass the state to the `data` option.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no older events replace the newer ones.
- Replace the entire events array on each page change — do not accumulate.
- The toast is the `Toast` component with `message` and `isOpen`. Set the state behind `isOpen` to `true` when the events are there, and back to `false` in `onClose`, or the next load shows no toast.
- The calendar fills the height that it gets. The height decides how many labels fit into a day cell before the `X more` link appears.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A month view event calendar with event labels in the day cells.
- **Month grid** Day cells display events. The label of a timed event has a colored line on the left, the event title and, when there is room for it, the start time. The label of an all-day event is filled with the color of the event.
- **Loading events on demand** On the initial load and on every month change, a `New events loaded` toast appears at the bottom center of the page. This indicates that the events were loaded in real time.
- **Event interaction** Hovering over or selecting an event label highlights it.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** You can move between months by clicking and dragging the calendar left or right.
- **Calendar header** The header shows the current month and year on the left, and blue month navigation arrows with a `Today` button (for jumping back to the current date) between them on the right.

## Best for

- **On-demand event loading** Explaining how to load calendar events as the user navigates between months.
- **Performance-sensitive calendars** Reducing the initial data load by fetching only the events needed for the currently visible date range.
- **Live data scenarios** Showing the most recent event data by requesting it when the calendar view changes.
- **Month-view event calendars** Demonstrating lazy loading in a month grid where users browse forward and backward through dates.
