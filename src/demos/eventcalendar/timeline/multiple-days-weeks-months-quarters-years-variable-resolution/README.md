To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/multiple-days-weeks-months-quarters-years-variable-resolution#).

## Demo description

There are four types of timeline views: `day`, `week`, `month` and `year`. Use the `size` property of the configuration object to set the length of the view or page size.

Use the `resolutionHorizontal` property of the configuration object to set the horizontal unit of a timeline column, it can be
`'hour'`, `'day'`, `'week'`, `'month'`, `'quarter'` and `'year'`.
In case of hourly resolution, the columns can be split to minutes (1, 5, 15, 20, 30) or merged into multiple hours (2, 3, 4, 6, 8, 12) using the
`timeCellStep` and `timeLabelStep` properties.

Use the `resolutionVertical` property of the configuration object to set the vertical unit of the timeline rows. It can be
`'day'`, by default it is not set.
If set to `'day'`, the days will be rendered on the vertical axis, while the hours of the day will be displayed on the horizontal axis.

Use the `hideEmptyRows` property to control the visibility of empty rows. If `hideEmptyRows` is set to `true`,
rows without any events will not be displayed. A parent resource is hidden only when it and all of its children are empty. When
`resolutionVertical` is set to `'day'`, an entire day will be hidden if all resources are empty.

Use the `hideInvalidRows` property to control the visibility of invalid rows. If `hideInvalidRows` is set to `true`,
rows that are fully invalid - consists of periods defined as `allDay: true`, date (`MbscDateType`), or time ranges that span a full day or multiple days - will be hidden.
A parent resource is hidden only when it and all of its children are hidden. When `resolutionVertical` is set to `'day'`, an entire day will be hidden if all resources are fully invalid.

The reference date, controlled through the `refDate` option,
is today by default, but it can be set to any date, like the first day of the month, or the first day of the year.
The `refDate` serves as the start of the reference range. From that point on you can navigate forward and backward.

A couple of examples:

- **Rolling two weeks** - use `type: 'day'` and `size: 14`
- **Two weeks (starting with Sun/Mon)** - use `type: 'week'` and `size: 2`
- **Quarter view, starting from January** - use `type: 'year'` and `resolutionHorizontal: "quarter"`
- **Rolling three months** - use `type: 'month'` and `size: 3`
- **Year view** - use `type: 'year'`

## Implementation instructions

- Set `view: { timeline: { type: 'week', size: 2 } }` to display two calendar weeks, the configuration shown in the demo. The `size` property multiplies the span of the chosen `type`: `size: 2` with `type: 'week'` shows 14 days; `size: 3` with `type: 'month'` shows three months. All options of the view below belong into the same `timeline` object.
- `type` determines the page unit and the navigation steps: `'day'` (single days), `'week'` (calendar weeks), `'month'` (calendar months), or `'year'` (calendar years). Common presets: rolling 14 days, starting today → `type: 'day', size: 14`; quarter view from January → `type: 'year', resolutionHorizontal: 'quarter'`; three months, starting with the current one → `type: 'month', size: 3`.
- `resolutionHorizontal` sets the unit of the columns: `'hour'`, `'day'`, `'week'`, `'month'`, `'quarter'`, or `'year'`. Without it, the types `'day'` and `'week'` have hourly columns, `'month'` and `'year'` daily ones. For hourly resolution, use `timeCellStep` and `timeLabelStep` (in minutes) to split columns into finer intervals (e.g. 15 or 30 min) or merge them into multi-hour blocks (e.g. 120 for 2 hours).
- `resolutionVertical: 'day'` renders the days on the vertical axis, with the resources repeated in each day, and the hours on the horizontal axis, as in a timetable. Without it (the default), only the resources are on the vertical axis.
- Set `hideEmptyRows: true` to suppress resource rows that have no events in the current view. Set `hideInvalidRows: true` to suppress rows that are entirely covered by `allDay` or full-day invalid ranges. A parent resource is hidden only when it and all of its children are hidden. With `resolutionVertical: 'day'`, a day without any row left is hidden as well.
- Use the `refDate` option of the calendar, next to `view`, to set the date from which the pages are counted, for example January 1 with three-day pages. With `type: 'day'`, a page starts exactly at this date; with the other types, at the start of its week, month or year. Without it, today is used as the reference point. It doesn't move the calendar to another date: for that, set `selectedDate`.
- Define six rooms as resources with `id` (1 to 6), `name`, and `color`: Flatiron Room `#fdf500`, The Capital City `#ff0101`, Heroes Square `#01adff`, Gathering Field (the last one) `#8f1ed6`.
- The fourth and the fifth room: Thunderdome `#ff4600`, King’s Landing `#239a21`.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/daily-weekly-events/`. Each event has a `title`, a `start`, an `end` and the `resource` id of its row. The dates are around the current day.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The rows then stretch to fill it, or scroll inside the timeline when there are more than fit. Without a height, the calendar is as tall as its rows, and the page scrolls.
- With these steps, the events can be hovered and selected, but not changed. If users should move, resize or create events, set `dragToMove: true`, `dragToResize: true`, `dragToCreate: true` and `clickToCreate: true` (a double click on an empty place creates an event).

## What this demo shows

- A desktop timeline layout with a range of two weeks arranged horizontally and resources listed vertically on the left. The range is set through the options of the view, in the code.
- **Page size** The page shows two calendar weeks: the current one and the next one, 14 days in all.
- **Horizontal resolution** Each day has 24 hourly columns. The timeline opens scrolled to the current time.
- **Header navigation** The label with the date range, such as `Dec 27, 2026 - Jan 9, 2027`, opens date navigation, while the previous and next arrows and the Today button on the right move by two weeks or return to the current day.
- **Month and day names** A fixed strip below the header shows the name of the month, the days with labels such as `30 Wed`, and the hours, with the current date highlighted.
- **Resources** The left resource column shows six resources: Flatiron Room, The Capital City, Heroes Square, Thunderdome, King’s Landing and Gathering Field.
- **Current time** A vertical line with a time label marks the current time.
- **Event cards** Events appear as cards in the color of their resource, with the event title and the start and end time below it.
- **Event positioning** Events are placed by assigned resource, date, start time and end time.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The two weeks scroll horizontally. The rows scroll vertically inside the timeline when the calendar has a fixed height that is too small for all of them.

## Best for

- **Event planning** Planning work that spans more than one week.
- **Team management** Managing team schedules that need visibility beyond a single week.
- **Resource allocation** Assigning resources and reviewing capacity across extended date ranges.
- **Workload distribution** Comparing availability and workload across resources over larger timeline ranges.
