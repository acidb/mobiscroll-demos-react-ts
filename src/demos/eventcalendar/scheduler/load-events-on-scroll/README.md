To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/load-events-on-scroll#).

## Demo description

The scheduler view is virtualized which means that the markup is being generated and maintained on the fly. Navigating both vertically and horizontally through scrolling fires the `onVirtualLoading` lifecycle event which can be used to load the data on scroll rather than load everything on initial page rendering.

This dramatically improves performance in case of a large event count since not all data is loaded in memory from start.

## Implementation instructions

- Use `view: { scheduler: { type: 'month', timeCellStep: 15, timeLabelStep: 15 } }` with `groupBy: 'date'` — a month view with 15-minute grid cells and labels. The columns are grouped by day: each day has one column for each resource.
- Define 20 resources (`Resource 1` to `Resource 20`, `id` 1 to 20) with varied colors: `#FF5733`, `#33FF57`, `#3357FF`, `#FF33A6`, `#FFC300` and so on. The events have the color of their resource. Pass them to the `resources` option.
- **Scroll-triggered loading** is driven by `onVirtualLoading`, which fires on the initial load, when the user goes to another month, and whenever scrolling brings a new part of the grid into view. Inside the handler, format the dates where the virtual view starts and ends, using `formatDate('YYYY-MM-DDTHH:mm:ss', args.viewStart)` and `formatDate('YYYY-MM-DDTHH:mm:ss', args.viewEnd)`.
- Pass the resource range via `args.resourceStart` and `args.resourceEnd`, the ids of the resources where the virtual view starts and ends. The virtual view is the part that is rendered: what is visible, and a little around it. Build the URL: `https://node.mobiscroll.com/trial/load-data-scroll/?start=...&end=...&rstart=...&rend=...`.
- Fetch it as JSON with `getJson(url, callback)`. The endpoint returns an object, not a plain array: set the events state to `data.events` in the callback, which replaces the events of the previous view, and show the toast. Pass the state to the `data` option.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no older events replace the newer ones.
- The toast has `message: 'Loading events...'` and `duration: 1000`.
- The toast is the `Toast` component with `message`, `duration` and `isOpen`. Set the state behind `isOpen` to `true` to show it, and back to `false` in `onClose`, or the next load shows no toast.
- The calendar needs a height. Without it the calendar grows to its full height and never scrolls down inside, so scrolling down loads nothing new.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A desktop monthly scheduler layout with a fixed month strip at the top, repeated resources for each day, a fixed all-day row below it, and a scrollable scheduler time grid for the selected month.
- **Loading events on demand** On the initial load, on month change, and when vertical or horizontal scrolling brings a new part of the grid into view, a `Loading events...` toast appears at the bottom center of the page. This indicates that the events were loaded in real time.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between months and jump back to the current day.
- **Month view** The fixed strip below the header displays the days of the selected month, with the current date highlighted by a blue circle, when the current month is shown.
- **Resources**: Each day repeats the same 20 resources.
- **All-day events** A dedicated row for all-day events stays fixed above the time grid.
- **Time grid** The scheduler grid scrolls vertically through the hours of the day, in steps of 15 minutes, and horizontally through the days of the month and their resources.
- **Timed events** Timed events are displayed in the monthly scheduler grid as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title. An event that goes over midnight shows only its start time on the first day, and only its end time on the second day.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue current-time line appears across the time grid, when the current month is shown.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **On-scroll event loading** Explaining how to load calendar events as the user navigates both vertically and horizontally through scrolling.
- **Performance-sensitive calendars** Reducing the initial data load by fetching only the events needed for the currently visible date range.
- **Live data scenarios** Showing the most recent event data by requesting it when the calendar view changes.
