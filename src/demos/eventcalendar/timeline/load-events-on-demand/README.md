To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/load-events-on-demand#).

## Demo description

The timeline supports [remote](https://demo.mobiscroll.com/react/timeline/load-events-from-remote-api#) and [local data sources](https://demo.mobiscroll.com/react/timeline/load-inline-data#). Besides that, events can be populated on initialization or loaded on demand.

Getting the events in real time as the user navigates improves load performance and always serves the most recent data.

Use the `onPageLoading` lifecycle event to load the data at runtime. You can [learn about lifecycle events](https://demo.mobiscroll.com/react/timeline/event-hooks#) and places where to drop logic to customize the experience.

- **Interested in loading events from Google Calendar?** [Show events from Google Calendar &#8594;](https://demo.mobiscroll.com/react/timeline/load-events-from-google-calendar#)

## Related demos

- [Show events from Google Calendar &#8594;](https://demo.mobiscroll.com/react/timeline/load-events-from-google-calendar#)

## Implementation instructions

- Use `view: { timeline: { type: 'day' } }` — a single-day view.
- Define 5 resources with the ids 1 to 5: Resource A (yellow `#fdf500`), Resource B (red `#ff0101`), Resource C (blue `#01adff`), Resource D (green `#239a21`), Resource E (orange `#ff4600`). Pass them to the `resources` option.
- **On-demand loading** is driven by `onPageLoading`, which fires on the initial load and on every page navigation. Inside the handler, read the year, the month and the day from `args.firstDay`, the shown day: `args.firstDay.getFullYear()`, `args.firstDay.getMonth()`, `args.firstDay.getDate()`.
- Build the address from them: `https://node.mobiscroll.com/trial/weeklyevents/?year=YYYY&month=M&day=D`. The month is zero-based, as `getMonth()` returns it: `11` is December. The answer is a JSON array.
- Fetch it as JSON with `getJson(url, callback)`. In the callback, map each returned item to `{ start, end, allDay, title, color, resource }`, set the events state to the new array and show a toast with `New events loaded`. Pass the state to the `data` option. The events keep the `color` and the `allDay` that the server sends: an all-day event shows `All-day` in place of the times.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no older events replace the newer ones.
- The toast is the `Toast` component with `message` and `isOpen`. Set the state behind `isOpen` to `true` when the events are there, and back to `false` in `onClose`, or the next load shows no toast.
- The calendar fills the height that it gets and scrolls inside it.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A desktop daily timeline where hours are arranged horizontally and resources arranged vertically on the left.
- **Loading events on demand** On the initial load and on every day change, a `New events loaded` toast appears at the bottom center of the page. This indicates that the events were loaded in real time.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between days and the Today button returns to the current date.
- **Day view** The strip below the header shows one day, highlighted when it is the current date. The timeline displays 24 hourly columns, from 12 AM to 11 PM.
- **Resources** Multiple resources are shown as separate timeline rows.
- **Current time** A vertical blue line with a time label marks the current time.
- **Event cards** Events appear as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time, or "All-day", displayed below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **On-demand event loading** Explaining how to load timeline events as the user navigates between days.
- **Performance-sensitive calendars** Reducing the initial data load by fetching only the events needed for the currently visible date range.
- **Live data scenarios** Showing the most recent event data by requesting it when the timeline view changes.
