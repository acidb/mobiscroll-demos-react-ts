To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/load-events-on-demand#).

## Demo description

The agenda supports [remote](https://demo.mobiscroll.com/react/agenda/load-events-from-remote-api#) and [local data sources](https://demo.mobiscroll.com/react/agenda/load-inline-data#). Besides that, events can be populated on initialization or loaded on demand.

Getting the events in real time as the user navigates improves load performance and always serves the most recent data.

Use the `onPageLoading` lifecycle event to load the data at runtime. You can [learn about lifecycle events](https://demo.mobiscroll.com/react/agenda/event-hooks#) and places where to drop logic to customize the experience.

- **Interested in loading events from Google Calendar?** [Show events from Google Calendar →](https://demo.mobiscroll.com/react/agenda/load-events-from-google-calendar#)

## Related demos

- [Show events from Google Calendar →](https://demo.mobiscroll.com/react/agenda/load-events-from-google-calendar#)

## Implementation instructions

- Use `view: { agenda: { type: 'month' } }`.
- Wire the `onPageLoading` event to fetch the events of the newly visible page. It fires on the initial load and on every page change. In the handler, extract the year and month from `args.firstDay`, the first day of the shown month, with `getFullYear()` and `getMonth()`.
- Build the address from them: `https://node.mobiscroll.com/trial/monthlyevents/?year=YYYY&month=M&vers=5`. The month is zero-based, as `getMonth()` returns it: `11` is December.
- Fetch it as JSON with `getJson(url, callback)`. In the callback, set the events state to the returned array and show a toast with `New events loaded`. Pass the state to the `data` option.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no older events replace the newer ones.
- Replace the entire events array on each page change — do not accumulate.
- The toast is the `Toast` component with `message` and `isOpen`. Set the state behind `isOpen` to `true` when the events are there, and back to `false` in `onClose`, or the next load shows no toast.
- The calendar fills the height that it gets and scrolls inside it.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- Shows a monthly agenda view with events listed and grouped by date.
- **Loading events on demand** On the initial load and on every month change, a `New events loaded` toast appears at the bottom center of the page. This indicates that the events were loaded in real time.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between months and jump back to the current date.
- **Agenda list** The area below the header lists events for the selected month. Events in the agenda are grouped by date.
- **Sticky day headers** As the agenda scrolls vertically, each day stays visible with a sticky date header while its events appear underneath.
- **Events** Events appear as agenda cards with a colored strip on the left and the event title next to it. Start and end times are stacked on the right side of timed events. All-day events show the all-day label on the right.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **On-demand event loading** Explaining how to load agenda events as the user navigates between months.
- **Performance-sensitive calendars** Reducing the initial data load by fetching only the events needed for the currently visible date range.
- **Live data scenarios** Showing the most recent event data by requesting it when the agenda view changes.
