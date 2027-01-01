To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/load-events-on-scroll#).

## Demo description

The timeline view is virtualized which means that the markup is being generated and maintained on the fly. Navigating both vertically and horizontally through scrolling fires the `onVirtualLoading` lifecycle event which can be used to load the data on scroll rather than load everything on initial page rendering.

This dramatically improves performance in case of a large event count since not all data is loaded in memory from start.

- **Looking to load resources on scroll?** [Check out this example &#8594;](https://demo.mobiscroll.com/react/timeline/load-resources-on-scroll#)

## Related demos

- [Check out this example &#8594;](https://demo.mobiscroll.com/react/timeline/load-resources-on-scroll#)

## Implementation instructions

- Use `view: { timeline: { type: 'month', resolutionHorizontal: 'hour' } }` — a month view with hourly columns, creating a wide horizontally scrollable grid.
- Define 25 resources (`Resource 1` to `Resource 25`, `id` 1 to 25) with varied colors: `#FF5733`, `#33FF57`, `#3357FF`, `#FF33A6`, `#FFC300` and so on. The events have the color of their resource. Pass them to the `resources` option.
- **Scroll-triggered loading** is driven by `onVirtualLoading`, which fires on the initial load, when the user goes to another month, and whenever horizontal or vertical scrolling brings a new part of the virtualized timeline into view. Inside the handler, read `args.viewStart` and `args.viewEnd`, the dates where the virtual view starts and ends, and format both dates with `formatDate('YYYY-MM-DD', date)`.
- The virtual view is the part that is rendered: what is visible, and a little around it. Build the API URL from its two dates: `https://node.mobiscroll.com/trial/load-data-scroll/?start=YYYY-MM-DD&end=YYYY-MM-DD`.
- Fetch it as JSON with `getJson(url, callback)`. The endpoint returns an object, not a plain array: set the events state to `data.events` in the callback, which replaces the events of the previous view, and show the toast. Pass the state to the `data` option.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no older events replace the newer ones.
- The toast has `message: 'Loading events...'` and `duration: 1000`.
- The toast is the `Toast` component with `message`, `duration` and `isOpen`. Set the state behind `isOpen` to `true` to show it, and back to `false` in `onClose`, or the next load shows no toast.
- The calendar needs a height. Without it the calendar grows to its full height and never scrolls down inside, so scrolling down loads nothing new.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A desktop month timeline with days arranged horizontally and resources listed as rows on the left.
- **Loading events on scroll** A `Loading events...` toast appears at the bottom center of the page on initial load, on month change, and when vertical or horizontal scrolling brings a new part of the timeline into view.
- **Virtual loading** Scrolling through the virtualized timeline fires a lifecycle event, which is used to load the events of the visible date range instead of loading all events during initial rendering.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between months, and the Today button returns to the current date.
- **Month view** The strip below the header shows the days of the selected month, with the current date highlighted, when the current month is shown.
- **Timeline grid** Each day of the month has 24 hourly columns, from 12 AM to 11 PM.
- **Resources** Multiple resources are shown as separate timeline rows.
- **Current time** A vertical blue line with a time label marks the current time, when the current month is shown.
- **Event cards** Events appear as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Large event datasets** Loading events only for the visible timeline range instead of loading every event up front.
- **Resource scheduling** Showing many resources in a timeline where users need to scroll vertically through rows and horizontally through dates.
- **Long-range planning views** Keeping month-based timeline navigation responsive while users move across a wider date range.
- **Performance-sensitive scheduling apps** Reducing initial page load work when the full event set is too large to keep in memory from the start.
