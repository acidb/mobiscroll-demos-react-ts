To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/group-by-resource-by-day#).

## Demo description

Resources show up in the header of the calendar as the primary group and below them are the `days`. This can be switched up through the `groupBy` option that expects `'resource'` or `'date'`.

Combined with the day and week-view you can help people quickly find what they are looking for. [Learn how to add an integrated segmented control to the header.](https://demo.mobiscroll.com/react/scheduler/switching-calendar-scheduler-agenda#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startDay: 1, endDay: 5, startTime: '08:00', endTime: '17:00' } }` — Mon–Fri, 8am–5pm, no all-day row.
- Define 3 resources in the `resources` option, each with `id`, `name`, and `color`: 1 is Ryan (`#f7c4b4`), 2 is Kate (`#c6f1c9`), and 3 is John (`#e8d0ef`). An event without a color of its own gets the color of its resource.
- No explicit `groupBy` is set, so the default, `'resource'`, applies: the resources are the primary group in the header, and each of them has the days of the week as its columns.
- To switch this up, set `groupBy: 'date'`: the days are then the primary group, and each day has the three resources as its columns. Both work with `type: 'day'` as well.
- Load the events once, from `https://node.mobiscroll.com/trial/resource-events/` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Each event has a `resource` property with the `id` of its resource. The answer also has events of the resources 4 and 5. They aren't shown, because these resources aren't in the list.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 9 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler from Monday to Friday, with a fixed resource and week strip, and a time grid running from 8 AM to 5 PM.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Resource grouping** The header has two levels: the resources `Ryan`, `Kate` and `John`, and below each of them the five days of the week. Each resource gets its own week view in the scheduler grid.
- **Horizontal scrolling** Where the 15 day columns don't fit, the scheduler scrolls horizontally. It opens at the current day of the first resource.
- **Time grid** The scheduler displays a 9-hour range from 8 AM to 5 PM. It fills the height that it gets, and scrolls vertically when that is too small for the hours.
- **All-day events** The scheduler has no all-day row.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event colors** Each event has the color of its resource.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Employee scheduling** Displaying the schedules of multiple people side by side in a weekly calendar view.
- **Workweek planning** Organizing the assignments of each person in the hours of a workday, from Monday to Friday.
- **Team operations and project coordination** Following the meetings and commitments of each team member.
