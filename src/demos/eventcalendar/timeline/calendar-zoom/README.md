To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/calendar-zoom#).

## Demo description

The timeline provides a continuous rendering of events across short and long periods of time.
To simplify working with many different types of events that are rendered through various stretches of time, being able to zoom in and out is essential.

Through the `zoomLevel`
option it is possible to switch between different predefined levels of granularity.
Depending on what you are trying to accomplish, any number of levels can be specified in the
[zoomLevels](https://mobiscroll.com/docs/react/eventcalendar/timeline#view-timeline-zoomLevels)
property, controlling settings ranging from horizontal resolution, page type and size to column widths.

Combined with the flexibility of templating capabilities of the event calendar header , you can add buttons, sliders to the calendar or manage everything from external controls.
Dynamically zooming in and out will always keep a virtual reference point in the middle of the timeline for a smooth visual experience.

## Implementation instructions

- Define a `zoomLevels` map inside the timeline view, `view: { timeline: { zoomLevels: { 1: { ... }, 2: { ... } } } }`: integer keys (1–18) each map to an object with `type`, `size`, `resolutionHorizontal`, `columnWidth`, and optionally `timeCellStep`/`timeLabelStep`. The `zoomLevel` option of the calendar, next to `view`, chooses the active key. The levels go from coarsest (yearly columns, small width) to finest (5-minute columns).
- Levels 1 to 10 keep `type: 'year', size: 25`, and go in pairs, the second one wider: 1 and 2 have `resolutionHorizontal: 'year'` with `columnWidth: 'small'` and `'xlarge'`; 3 and 4 `'quarter'` with `'small'` and `'xlarge'`; 5 and 6 `'month'` with `'medium'` and `'xxxlarge'`; 7 and 8 `'week'` with `'medium'` and `'xxxlarge'`; 9 and 10 `'day'` with `'small'` and `'xlarge'`.
- Levels 11 to 14 switch to `type: 'year', size: 3, resolutionHorizontal: 'hour'`. `timeCellStep` and `timeLabelStep` have the same value, in minutes: 720, 360, 180 and 60. `columnWidth` is `'xlarge'`, at level 14 `'medium'`.
- Levels 15 to 18 use `type: 'month', size: 3, resolutionHorizontal: 'hour'`, with 30, 30, 15 and 5 for both steps, and `columnWidth` `'medium'`, `'xxxlarge'`, `'xxxlarge'` and `'large'`.
- Adjust `refDate` whenever `zoomLevel` changes, because the pages are counted from it: only then can the timeline keep the visible date in the middle. Compute it from the date in view (at the start, today). Levels 1–10: January 1, 12 years back (`new Date(viewDate.getFullYear() - 12, 0, 1)`). Levels 11–14: January 1 of the year before. Levels 15–18: the first day of the month before (`new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1)`).
- Keep the active zoom (default: 9) and the date in view in state, and pass the zoom to `zoomLevel`. The callbacks of the two buttons and of the slider set both: the new level, and the date from `calRef.current.getViewDate()`, where `calRef` is the `ref` of the `Eventcalendar`. Compute `refDate` from the two with `useMemo`.
- The header holds the navigation label on the left, the zoom controls, then the previous button, the Today button and the next button. The zoom controls stand in a `div` with the classes `mbsc-flex mbsc-flex-1-0 mbsc-justify-content-end`, which take the free space and push them to the right. No CSS of your own is needed.
- Return the header from `renderHeader`: `CalendarNav`, the `div`, `CalendarPrev`, `CalendarToday` and `CalendarNext`. In the `div`: a `Button` with `icon="minus"` and `variant="flat"`, disabled at level 1; `<input type="range" min="1" max="18">` with the zoom as its `value`, whose `onChange` turns `ev.target.value` into a number; a `Button` with `icon="plus"` and `variant="flat"`, disabled at level 18.
- Define 6 resources with `id` (1 to 6), `name` (Resource A to Resource F), and `color`: `#e20000`, `#76e083`, `#4981d6`, `#e25dd2`, `#1dab2f` and `#d6d145`.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/timeline-zoom-events/`. Each of the 151 events has a `title`, a `start`, an `end` and the `resource` id of its row. The dates are around the current day.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The rows then stretch to fill it, or scroll inside the timeline when there are more than fit. Without a height, the calendar is as tall as its rows, and the page scrolls.
- With these steps, the events can be hovered and selected, but not changed. If users should move, resize or create events, set `dragToMove: true`, `dragToResize: true`, `dragToCreate: true` and `clickToCreate: true` (a double click on an empty place creates an event).

## What this demo shows

- A desktop timeline that lets users change the visible time span with 18 zoom levels while keeping dates horizontal and resources listed vertically.
- **Start** The demo opens at level 9: 25 years on one page, from 12 years before the current year to 12 years after it, with one column per day, scrolled to the current day.
- **Header navigation** The timeline header includes date navigation, Previous, Today, and Next controls, plus zoom controls for increasing or decreasing the timeline scale: a minus button, a slider and a plus button. The minus button is disabled at level 1, the plus button at level 18.
- **Timeline header** The header labels adjust to the active zoom level: years, quarters such as `Q1 2027`, months, weeks such as `Jan 3 - Jan 9`, days, or hours and minutes. The label in the top left shows the range of the page, such as `2014 - 2038` or `December 2026 - February 2027`.
- **Date labels** At the start, the visible days have labels such as `30 Wed`, below the name of their month, with the current date highlighted.
- **Zoom behavior** The timeline changes its date resolution as the zoom level changes, ranging from one column per year to one column per five minutes.
- **Centered zooming** Zooming keeps the date in the middle of the timeline in the middle, so users can move between overview and detail without losing context.
- **Page size** A page has 25 years at the levels 1 to 10, 3 years at the levels 11 to 14, and 3 months at the levels 15 to 18. Previous and Next move by one page.
- **Resources** Six resources, Resource A to Resource F, are displayed as timeline rows, each with its own color and its own scheduled events.
- **Event scaling** Events are repositioned and resized as the zoom level changes while preserving their start and end dates.
- **Multi-day events** Most of the 151 events span consecutive days or weeks and remain aligned to the timeline scale. The shortest takes one hour, the longest about five months.
- **Event overlapping** Events of a resource that overlap stand below each other, and the row grows with them.
- **Event cards** Events appear as cards in the color of their resource, with the event name and, below it, the start and end time. A card that is narrow at the active level cuts its text.
- **Event positioning** Events are placed by assigned resource, date, start time, and end time.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Horizontal scrolling** The timeline supports horizontal scrolling for navigating the visible date and time range at any zoom level that is wider than the screen.
- **Vertical scrolling** The rows scroll inside the timeline when the calendar has a fixed height that is too small for all of them.

## Best for

- **Planning across different time scales** Switching between detailed scheduling and higher-level planning views without changing the underlying event data.
- **Resource timelines** Showing multiple resources in rows while keeping scheduled work aligned to dates and times.
- **Long-range schedules** Navigating large date ranges where users need both broad overviews and closer inspection of individual events.
- **Multi-day work** Displaying events that span several days or weeks while keeping their duration visible at different zoom levels.
- **Custom timeline headers** Combining standard calendar navigation with custom controls such as zoom buttons and a zoom range input.
