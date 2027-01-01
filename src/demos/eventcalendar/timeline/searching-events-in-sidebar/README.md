To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/searching-events-in-sidebar#).

## Demo description

Inline search can be easily implemented with the help of a separate [agenda](https://demo.mobiscroll.com/react/agenda/#) instance.
This example is relying on a single API endpoint for getting the data onto the primary timeline view and also for getting the filtered data based on the search terms.

[Events can be filtered in real time](https://demo.mobiscroll.com/react/scheduler/resource-filtering-in-header#) so using an agenda view for the search results is an easy choice.
It provides all the necessary styling and advanced features that you might need to customize the experience.

Alternatively, search can be implemented in the header using a similar search box with an
[agenda listed in a popup](https://demo.mobiscroll.com/react/eventcalendar/searching-events-in-popup#) instead of rendered inline.

## Implementation instructions

- Use a two-panel layout in a Mobiscroll page, which gives the sidebar the background of the theme: a sidebar on the left with the search input and the results, and a panel on the right with the main timeline, which fills the remaining width.
- The page is the `Page` component.
- CSS: the page and the `mbsc-flex` element in it have `height: 100%`. The sidebar (`mbsc-flex-col mbsc-flex-none`) has `width: 350px`. The panel (`mbsc-flex-1-1`) has `border-left: 1px solid #ccc` and `overflow: hidden`. Margins above and below the input align it with the header of the calendar: 27px and 26px in the iOS theme, 26px in Material, 35px in Windows (40px from a page width of 1135px).
- Use two calendars. The **main timeline** has `view: { timeline: { type: 'month', eventDisplay: 'fill' } }` and `selectMultipleEvents: true`, and `clickToCreate`, `dragToCreate`, `dragToMove` and `dragToResize` set to `false`. The **search results** have `view: { agenda: { type: 'year', size: 5 } }` and `showControls: false`, which renders a flat event list for five years, starting with the current one, without a header.
- Define 6 generic resources (Resource 1–6) with `id`, `name`, and `color`, and pass the same array as `resources` to both calendars.
- **Page-level data loading**: handle `onPageLoading` on the main timeline. Format `args.viewStart` and `args.viewEnd` as `'YYYY-MM-DD'` with `formatDate`, then load the events of this range as JSON from `https://node.mobiscroll.com/trial/searchevents-timeline/?start=<start>&end=<end>`.
- Call `getJson(url, callback)` in a `setTimeout` without a delay, so that the request starts after the calendar has rendered. Set the state that is passed as `data` in the callback.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no older events replace the newer ones.
- The search input at the top of the sidebar has the `material-search` icon, the outline style, the placeholder "Search events", and `autocomplete` turned off.
- It is an `Input` with `startIcon="material-search"`, `inputStyle="outline"` and `autoComplete="off"`.
- **Debounced search**: on each input change, clear the pending timeout and start a new one of 200ms. When it fires and the text is not empty, load the matching events as JSON from `https://node.mobiscroll.com/trial/searchevents-timeline/?text=<searchText>`, pass them to the results, and show the results. When the text is empty, hide the results without a request.
- Handle `onChange` of the input, and keep the timer in a ref. Load with `getJson(url, callback)`. In the callback, set the `data` of the results and a flag in state. Render the results only while the flag is `true`.
- Skip the answer to a search when the text was changed since that search was started: count the changes of the text. Otherwise older results can replace the newer ones, or show again after the text was emptied.
- **Navigating on result click**: handle `onEventClick` on the results. Call `navigateToEvent(args.event)` on the instance of the main timeline to jump to the date of the event, and set the event as the selection to highlight it.
- Get the instance with a ref: `calInst.current.navigateToEvent(args.event)`. Set the state that is passed as `selectedEvents` to `[args.event]`.

## What this demo shows

- A desktop monthly timeline where days are arranged horizontally and resources are listed as rows on the left.
- **Search sidebar** The left sidebar is 350px wide. It contains a search field with a search icon and the `Search events` placeholder text.
- **Search results** Typing in the search field displays matching events in an agenda-style list below the input.
- **Agenda results** Search results are grouped by date, and each event row shows a colored marker, the event title, and the start and end time, or `All-day`.
- **Result selection** Clicking an event in the agenda list navigates the timeline to the date that contains the event, and selects the event there.
- **Empty state** When the search returns no matches, a `No events` message is shown below the search box. When the search field is emptied, the results disappear.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between months, and the Today button between them jumps back to the current date.
- **Month view** The strip below the header shows the days of the selected month, with the current date highlighted.
- **Resources** Six resources, Resource 1 to Resource 6, are shown as separate timeline rows.
- **Event labels** Events are shown as colored labels with a bold title, at the top of their row. A label covers its days completely, also when the event takes only a few hours.
- **Date positioning** Events are positioned by their assigned resource and their days. The hours make no difference.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it. Several events can be selected with `CTRL`/`SHIFT`/`CMD` + click, or with the mouse: dragging the mouse from an empty cell draws an area and selects every event it touches.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Searchable timeline interfaces** Timelines where users need to find specific events without leaving the main timeline view.
- **Employee scheduling** Workforce and shift planning tools where users search for people, absences, or schedule entries across a larger calendar.
- **Project and team planning** Planning tools where users search by keyword, event type, or participant while keeping the broader timeline visible.
