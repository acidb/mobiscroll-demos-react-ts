To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/load-resources-on-scroll#).

## Demo description

The timeline view is virtualized which means that the markup is being generated and maintained on the fly. Navigating both vertically and horizontally through scrolling fires the `onVirtualLoading` lifecycle event which can be used to load the data on scroll rather than load everything on initial page rendering.

This dramatically improves performance in case of a large event and resource count since not all data is loaded in memory from start.

- **Looking to load events on scroll?** [Check out this example &#8594;](https://demo.mobiscroll.com/react/timeline/load-events-on-scroll#)

## Related demos

- [Check out this example &#8594;](https://demo.mobiscroll.com/react/timeline/load-events-on-scroll#)

## Implementation instructions

- Use `view: { timeline: { type: 'month', resolutionHorizontal: 'hour' } }` — a month view with hourly columns, the same wide scrollable grid as the `load-events-on-scroll` demo.
- The timeline opens on the current date.
- Start with 25 pre-defined resources (`Resource 1` to `Resource 25`, `id` 1 to 25), plain `{ id, name }` objects with no colors. Pass them to the `resources` option. No initial events — the events array starts empty and is populated by the first call of the handler below.
- Handle `onVirtualLoading`, which fires on the initial load, when the user goes to another month, and whenever scrolling brings a new part of the timeline into view, both horizontally and vertically. It loads the events of the virtual view, and also appends more resources when the user scrolls to the bottom of the currently loaded list:
- Format `args.viewStart` and `args.viewEnd`, the dates where the virtual view starts and ends, with `formatDate('YYYY-MM-DD', date)`.
- **Detect whether more resources are needed**: `isEndLoaded = resources[resources.length - 1].id > args.resourceEnd`. When `isEndLoaded` is `false`, the virtual view has reached the last loaded resource — show a toast with `message: 'Loading Resources...'` and `duration: 1000`.
- Build the API URL: `https://node.mobiscroll.com/trial/load-data-scroll/?start=...&end=...&rstart=...&rend=...&load=...`.
- `start` / `end` — the two formatted dates.
- `rstart` / `rend` — `args.resourceStart` and `args.resourceEnd`, the ids of the resources where the virtual view starts and ends. The virtual view is the part that is rendered: what is visible, and a little around it.
- `load` — tells the server after which resource to continue: `args.resourceEnd` when new resources are needed, `0` otherwise. The server then returns the next 20 resources.
- Fetch it as JSON with `getJson(url, callback)`. If `data.resources` is present, set the resources state to `[...resources, ...data.resources]`. In both cases set the events state to `data.events`. Pass the two states to the `data` and `resources` options. The handler reads the current resources: with `useCallback`, put them into the dependencies.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no rows are added twice and no older events replace the newer ones.
- The toast is the `Toast` component with `message`, `duration` and `isOpen`. Set the state behind `isOpen` to `true` to show it, and back to `false` in `onClose`, or the next load shows no toast.
- The calendar needs a height. Without it the calendar grows to its full height and never scrolls down inside, so scrolling down loads nothing new.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A desktop month timeline with days arranged horizontally and resources listed as rows on the left.
- **Start** The live demo opens on January 5, 2021, so the strip and the timeline show the current date only after a click on the Today button.
- **Loading resources on scroll** A `Loading Resources...` toast appears at the bottom center of the page when vertical scrolling reaches the last loaded resource rows, and more rows are added below them.
- **Virtual loading** Scrolling through the virtualized timeline fires a lifecycle event, which is used to load the resources and the events of the visible range instead of loading all of them during initial rendering.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between months, and the Today button returns to the current date.
- **Month view** The strip below the header shows the days of the selected month, with the current date highlighted, when the current month is shown.
- **Timeline grid** Each day of the month has 24 hourly columns, from 12 AM to 11 PM.
- **Resources** Multiple resources are shown as separate timeline rows.
- **Current time** A vertical blue line with a time label marks the current time, when the current month is shown.
- **Event cards** Events appear as blue cards with a blue stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Large resource lists** Scheduling interfaces where loading every employee, room, vehicle, asset, or service provider up front would slow initial rendering.
- **Workforce planning** Staff scheduling boards where users move through long resource lists but only need the currently visible rows loaded at any given time.
- **Dispatch and field service** Timelines with many technicians, drivers, crews, or vehicles where resource rows can be loaded as the user scrolls.
- **Multi-location scheduling** Planning views that include resources across several branches, departments, sites, or regions.
- **High-volume operational views** Resource timelines that need to stay responsive while handling large data sets over time.
