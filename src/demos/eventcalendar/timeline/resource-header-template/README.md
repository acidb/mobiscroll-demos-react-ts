To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/resource-header-template#).

## Demo description

The empty space above the resource list can be customized through the `renderResourceHeader` function. This is a perfect place for filtering or headers in case of a resource grid and everything that helps the users in the context of the timeline.

## Implementation instructions

- Use `view: { timeline: { type: 'week', startDay: 1, endDay: 5 } }` — a Mon–Fri week view.
- Define 6 venue resources (Flatiron Room, The Capital City, Heroes Square, Thunderdome, King’s Landing, Gathering Field), each with `id` (1 to 6), `name`, `color`, and a custom `seats` property (capacity count: 90, 250, 400, 1200, 550, 900).
- Load events as JSON from `https://node.mobiscroll.com/trial/daily-weekly-events/`. The `resource` of each is the `id` of a room.
- Call `getJson(url, callback)` in `useEffect`, and set the state that is passed as `data` in the callback.
- Use `renderResource` to render each resource row label. The renderer receives the resource object — render `resource.name` and `resource.seats` with " seats" as two separate elements side by side.
- Use `renderResourceHeader` to replace the empty top-left corner above the resource column. This renderer renders static column labels ("Room" and "Capacity") that visually align with the two elements rendered by `renderResource` below.
- **CSS for the calendar**, with a class of your own on it in front: `.mbsc-timeline-resource-col { width: 230px }`, `padding: 0` for `.mbsc-timeline-resource-header` and `.mbsc-timeline-resource-title`, and `height: 100%` for `.mbsc-timeline-resource-title`, so that the line between the two columns goes through without a gap.
- **CSS for the two columns**, the same in the rows and in the header: the capacity has `float: right`, `width: 90px`, `height: 100%`, `border-left: 1px solid #ccc` and `padding: 0 5px`; the name has `display: inline-block` and `padding: 0 5px`. The element around them has `height: 100%` and `line-height: 50px` in the rows, and `line-height: 56px` and `font-weight: 600` in the header.
- Put the class on the calendar with `cssClass`.

## What this demo shows

- A desktop weekly timeline with days arranged horizontally and resources listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between weeks, and the Today button returns to the current date.
- **Week view** The strip below the header shows the selected work week from Monday to Friday, with the current date highlighted.
- **Time grid** The timeline displays hourly columns for the whole day, from 12 AM to 11 PM.
- **Resources** Six meeting rooms are shown as separate timeline rows, with events scheduled against each room.
- **Resource columns** Each room is displayed with its seating capacity in a dedicated column, such as "Flatiron Room" and "90 seats". The space above the rows has a header for each of the two columns: "Room" and "Capacity".
- **Resource alignment** The custom resource columns stay aligned with the timeline during horizontal and vertical scrolling.
- **Current time** A vertical line with a time label marks the current time.
- **Event cards** Events appear as colored cards with a left color stripe, a bold title, and the exact start and end time.
- **Date positioning** Events are positioned by assigned resource, date, and time range.
- **Event interaction** Events highlight on hover. Creating, moving, resizing and deleting events is not turned on.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Room booking** Helps users compare meeting room attributes without opening additional dialogs or detail views.
- **Resource scheduling** Useful for applications where resource metadata affects scheduling decisions, such as facility management, equipment scheduling, healthcare, education, and workforce planning.
- **Resource grids** Provides a pattern for showing custom resource columns next to a timeline while keeping the columns aligned with scheduled events.
