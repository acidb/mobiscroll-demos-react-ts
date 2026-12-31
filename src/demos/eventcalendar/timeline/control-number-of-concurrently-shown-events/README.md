To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/control-number-of-concurrently-shown-events#).

## Demo description

The timeline renders all concurrent (overlapping) events by default, and the height of the resource row will increase to fit those events.
If equal row height is used, the available vertical space will be divided between them.
When there are a lot of concurrent events, displaying all of them isn't always helpful.

A maximum number of concurrent events can be set by passing a number to the `maxEventStack`
property of the `view.timeline` option.

## Implementation instructions

- Set `view: { timeline: { type: 'week', resolutionHorizontal: 'day', eventDisplay: 'fill', maxEventStack: 2 } }`. With `resolutionHorizontal: 'day'` each day is one column, and with `eventDisplay: 'fill'` each event fills it.
- `maxEventStack: 2` caps the number of concurrent events shown per resource row to 2; any additional overlapping events are hidden, and an "N more" button opens a popover with them. The calendar does both by itself. Increase the value to allow more stacked events, or leave it out to show all of them (`'all'` is the default).
- Define 4 people resources in the `resources` option, with `id` (1 to 4) and `name`, without a `color` property — event colors are set per-event instead.
- Build the event dataset so that concurrent overlaps are visible: assign multiple overlapping timed events to the same resource on the same day (e.g. tomorrow 08:00–16:00 and 08:00–18:00 on resource 1, next to the conference; five overlapping events on resource 4 on today's date). This makes the `maxEventStack` cap immediately visible.
- Use recurring events (RRULE string in the `recurring` field, e.g. `'FREQ=WEEKLY;BYDAY=MO'`, with times such as `start: '10:00'` and `end: '14:00'`) without a `resource` field to create events that appear on all resource rows.
- Assign an event to multiple resources simultaneously by setting `resource` to an array of IDs (e.g. `resource: [1, 2]`). The event appears as a separate block in each listed resource row.
- Use JavaScript `Date` offsets relative to today (`new Date(year, month, day - 1, ...)`) so overlapping events always fall around the current date and remain visible on load.
- The timeline fills the height that it gets, and its rows share it. When the rows don't fit, they scroll inside it, and the header stays in place. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the timeline is only as high as its rows.

## What this demo shows

- A desktop weekly timeline layout with days arranged horizontally and resources listed vertically on the left. Each day is one column, without hours.
- **Limited events** At most two overlapping events are shown in a row. The rest are collapsed behind a button.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Week view** A fixed strip below the header shows the selected week, Sunday to Saturday, with dates such as `30 Wed Dec 2026`. The current date is highlighted.
- **Resources** The left side of the timeline shows four resources: Jude Chester, Natalie Racquel, Jon Drake and Meredith Chantelle.
- **Events** Events appear as colored labels with the job name, without a time. Each label fills the width of its day.
- **Event positioning** Events are placed by assigned resource and by day.
- **Shared events** The three weekly events, such as `Pizza Night` on Friday, stand in the row of every resource. The conferences stand in the rows of two.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **More events indicator** The events above the limit are collapsed behind an `X more` label, where `X` is the number of hidden events. Meredith Chantelle has at least five overlapping events on the current day, so two are shown, and `3 more` or `4 more` stands below them.
- **More events popover** Clicking the `X more` label opens a popover that lists the hidden events, with their start and end times.
- **Scrolling** The timeline scrolls horizontally and vertically when the days or the rows don't fit.

## Best for

- **Healthcare** Managing doctor appointments, consultations, and overlapping patient visits across multiple practitioners or rooms.
- **Field service planning** Coordinating technician schedules, service calls, and on-site appointments when multiple jobs can overlap.
- **Education scheduling** Organizing classes, office hours, tutoring sessions, and resource bookings across a weekly timeline.
